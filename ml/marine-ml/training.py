"""
MarineLens AI — SST Forecast Model Training

Train a regional or single-location daily SST forecasting model from a CSV
exported from the NOAA OISST preprocessing pipeline.

Expected input columns:
    date,sst
Optional columns such as latitude, longitude, region, and anomaly may exist;
this baseline uses date and sst only.

Example:
    python training.py --data datasets/processed/arabian_sea_daily_sst.csv \
        --region arabian_sea --horizon 7

The script:
    1. Validates and sorts the daily SST time series.
    2. Builds leakage-aware lag, rolling, and calendar features.
    3. Creates a chronological train/validation/test split with a horizon gap.
    4. Compares a persistence baseline with Random Forest.
    5. Selects the model using validation RMSE.
    6. Evaluates the selected model on the held-out test period.
    7. Saves the model, metadata, metrics, and test predictions.

This is a baseline for one regional-mean or one grid-cell time series.
It does not train a spatially gridded ocean forecasting model.
"""

from __future__ import annotations

import argparse
import json
import logging
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.impute import SimpleImputer
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.pipeline import Pipeline


LOGGER = logging.getLogger("marinelens.training")

DEFAULT_LAGS = (1, 2, 3, 7, 14)
DEFAULT_ROLLING_WINDOWS = (7, 14, 30)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Train a MarineLens AI daily SST forecasting baseline."
    )
    parser.add_argument("--data", required=True, help="Input CSV with date and SST columns.")
    parser.add_argument("--date-col", default="date", help="Date column name (default: date).")
    parser.add_argument("--target-col", default="sst", help="SST column name (default: sst).")
    parser.add_argument("--region", default="unspecified", help="Region label for metadata.")
    parser.add_argument(
        "--horizon",
        type=int,
        choices=(1, 3, 7),
        default=7,
        help="Forecast horizon in days (1, 3, or 7; default: 7).",
    )
    parser.add_argument(
        "--output-dir",
        default="backend/app/ml/artifacts",
        help="Directory for model artifacts and reports.",
    )
    parser.add_argument("--random-state", type=int, default=42)
    parser.add_argument("--n-estimators", type=int, default=300)
    parser.add_argument("--max-depth", type=int, default=18)
    parser.add_argument("--min-samples-leaf", type=int, default=2)
    parser.add_argument("--train-ratio", type=float, default=0.70)
    parser.add_argument("--validation-ratio", type=float, default=0.15)
    return parser.parse_args()


def load_daily_sst(
    csv_path: Path,
    date_col: str,
    target_col: str,
) -> pd.DataFrame:
    """Load, validate, sort, and normalize the input daily SST series."""
    if not csv_path.exists():
        raise FileNotFoundError(f"Input CSV not found: {csv_path}")

    frame = pd.read_csv(csv_path)

    missing = [col for col in (date_col, target_col) if col not in frame.columns]
    if missing:
        raise ValueError(
            f"Missing required CSV column(s): {missing}. "
            f"Available columns: {list(frame.columns)}"
        )

    data = frame[[date_col, target_col]].copy()
    data[date_col] = pd.to_datetime(data[date_col], errors="coerce", utc=True)
    data[target_col] = pd.to_numeric(data[target_col], errors="coerce")

    data = data.dropna(subset=[date_col])
    data = data.sort_values(date_col).drop_duplicates(subset=[date_col], keep="last")
    data = data.rename(columns={date_col: "date", target_col: "sst"})
    data = data.set_index("date")

    if data.empty:
        raise ValueError("No valid date/SST rows remain after parsing the CSV.")

    # Reindex to a daily timeline so missing dates are explicit rather than
    # silently treated as consecutive observations.
    full_index = pd.date_range(
        start=data.index.min().normalize(),
        end=data.index.max().normalize(),
        freq="D",
        tz="UTC",
    )
    data = data.reindex(full_index)
    data.index.name = "date"

    valid_count = int(data["sst"].notna().sum())
    if valid_count < 180:
        raise ValueError(
            f"Only {valid_count} valid daily SST observations found. "
            "At least 180 are required for this baseline; more history is recommended."
        )

    LOGGER.info(
        "Loaded %s valid daily observations from %s to %s",
        valid_count,
        data.index.min().date(),
        data.index.max().date(),
    )
    return data


def build_supervised_frame(
    data: pd.DataFrame,
    horizon: int,
) -> tuple[pd.DataFrame, pd.Series, pd.Series, list[str]]:
    """
    Build features available at forecast issue date t and target SST at t+h.

    Rolling features are shifted by one day so they use observations only
    through t-1. The current SST is separately included as a feature and
    is also the persistence forecast.
    """
    sst = data["sst"]
    features = pd.DataFrame(index=data.index)

    features["sst_current"] = sst

    for lag in DEFAULT_LAGS:
        features[f"sst_lag_{lag}"] = sst.shift(lag)

    for window in DEFAULT_ROLLING_WINDOWS:
        prior = sst.shift(1)
        features[f"sst_rolling_mean_{window}"] = (
            prior.rolling(window=window, min_periods=window).mean()
        )
        features[f"sst_rolling_std_{window}"] = (
            prior.rolling(window=window, min_periods=window).std()
        )

    day_of_year = features.index.dayofyear
    features["day_of_year_sin"] = np.sin(2 * np.pi * day_of_year / 365.25)
    features["day_of_year_cos"] = np.cos(2 * np.pi * day_of_year / 365.25)

    target = sst.shift(-horizon).rename("target_sst")
    target_date = pd.Series(
        features.index + pd.Timedelta(days=horizon),
        index=features.index,
        name="target_date",
    )

    valid = features.notna().all(axis=1) & target.notna()
    # Keep the persistence baseline well-defined at issue time.
    valid &= features["sst_current"].notna()

    X = features.loc[valid].copy()
    y = target.loc[valid].copy()
    target_dates = target_date.loc[valid].copy()

    if len(X) < 120:
        raise ValueError(
            f"Only {len(X)} supervised samples are available. "
            "Use a longer date range or inspect missing data."
        )

    return X, y, target_dates, list(features.columns)


def chronological_split(
    X: pd.DataFrame,
    y: pd.Series,
    target_dates: pd.Series,
    horizon: int,
    train_ratio: float,
    validation_ratio: float,
) -> dict[str, Any]:
    """
    Split chronologically and purge `horizon` issue dates at split boundaries.

    Purging prevents training labels near a boundary from reaching into the
    next split's target period.
    """
    if not (0.5 <= train_ratio < 1.0):
        raise ValueError("train_ratio must be between 0.5 and 1.0.")
    if not (0.05 <= validation_ratio < 0.5):
        raise ValueError("validation_ratio must be between 0.05 and 0.5.")
    if train_ratio + validation_ratio >= 1.0:
        raise ValueError("train_ratio + validation_ratio must be less than 1.")

    n = len(X)
    train_end = int(n * train_ratio)
    validation_end = int(n * (train_ratio + validation_ratio))
    gap = horizon

    train_stop = train_end - gap
    validation_start = train_end
    validation_stop = validation_end - gap
    test_start = validation_end

    if train_stop <= 0 or validation_stop <= validation_start or test_start >= n:
        raise ValueError(
            "Not enough samples for the requested chronological split and horizon. "
            "Use more data or adjust split ratios."
        )

    train_idx = np.arange(0, train_stop)
    validation_idx = np.arange(validation_start, validation_stop)
    test_idx = np.arange(test_start, n)

    return {
        "X_train": X.iloc[train_idx],
        "y_train": y.iloc[train_idx],
        "dates_train": target_dates.iloc[train_idx],
        "X_validation": X.iloc[validation_idx],
        "y_validation": y.iloc[validation_idx],
        "dates_validation": target_dates.iloc[validation_idx],
        "X_test": X.iloc[test_idx],
        "y_test": y.iloc[test_idx],
        "dates_test": target_dates.iloc[test_idx],
        "split_counts": {
            "train": int(len(train_idx)),
            "validation": int(len(validation_idx)),
            "test": int(len(test_idx)),
            "purge_gap_days": int(gap),
        },
    }


def regression_metrics(y_true: pd.Series, y_pred: np.ndarray) -> dict[str, float | None]:
    """Calculate regression metrics with safe handling of undefined R²."""
    rmse = float(np.sqrt(mean_squared_error(y_true, y_pred)))
    r2: float | None
    try:
        r2 = float(r2_score(y_true, y_pred)) if len(y_true) >= 2 else None
    except ValueError:
        r2 = None

    return {
        "mae": float(mean_absolute_error(y_true, y_pred)),
        "rmse": rmse,
        "r2": r2,
    }


def build_model(args: argparse.Namespace) -> Pipeline:
    """Create a reproducible Random Forest pipeline."""
    return Pipeline(
        steps=[
            ("imputer", SimpleImputer(strategy="median")),
            (
                "regressor",
                RandomForestRegressor(
                    n_estimators=args.n_estimators,
                    max_depth=args.max_depth,
                    min_samples_leaf=args.min_samples_leaf,
                    random_state=args.random_state,
                    n_jobs=-1,
                ),
            ),
        ]
    )


def json_safe(value: Any) -> Any:
    """Convert NumPy/Pandas values into JSON-serializable values."""
    if isinstance(value, dict):
        return {str(k): json_safe(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [json_safe(v) for v in value]
    if isinstance(value, (np.integer,)):
        return int(value)
    if isinstance(value, (np.floating,)):
        return float(value)
    if isinstance(value, (np.bool_,)):
        return bool(value)
    if pd.isna(value):
        return None
    return value


def main() -> None:
    args = parse_args()
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s | %(levelname)s | %(message)s",
    )

    if args.n_estimators < 1:
        raise ValueError("--n-estimators must be at least 1.")
    if args.max_depth < 1:
        raise ValueError("--max-depth must be at least 1.")
    if args.min_samples_leaf < 1:
        raise ValueError("--min-samples-leaf must be at least 1.")

    input_path = Path(args.data)
    output_dir = Path(args.output_dir)
    model_dir = output_dir / "models"
    metadata_dir = output_dir / "metadata"
    reports_dir = output_dir / "reports"

    for directory in (model_dir, metadata_dir, reports_dir):
        directory.mkdir(parents=True, exist_ok=True)

    data = load_daily_sst(input_path, args.date_col, args.target_col)
    X, y, target_dates, feature_names = build_supervised_frame(data, args.horizon)

    splits = chronological_split(
        X=X,
        y=y,
        target_dates=target_dates,
        horizon=args.horizon,
        train_ratio=args.train_ratio,
        validation_ratio=args.validation_ratio,
    )

    LOGGER.info("Split counts: %s", splits["split_counts"])

    # Baseline: predict future SST as the latest SST available at issue time.
    baseline_validation = splits["X_validation"]["sst_current"].to_numpy()
    baseline_validation_metrics = regression_metrics(
        splits["y_validation"], baseline_validation
    )

    model = build_model(args)
    model.fit(splits["X_train"], splits["y_train"])

    validation_predictions = model.predict(splits["X_validation"])
    rf_validation_metrics = regression_metrics(
        splits["y_validation"], validation_predictions
    )

    LOGGER.info("Validation persistence metrics: %s", baseline_validation_metrics)
    LOGGER.info("Validation Random Forest metrics: %s", rf_validation_metrics)

    # Select using validation RMSE only. The test set remains untouched until now.
    if rf_validation_metrics["rmse"] <= baseline_validation_metrics["rmse"]:
        selected_name = "random_forest"
        selected_model = model
    else:
        selected_name = "persistence"
        selected_model = None

    # Evaluate selected approach on held-out test data.
    test_baseline = splits["X_test"]["sst_current"].to_numpy()
    baseline_test_metrics = regression_metrics(splits["y_test"], test_baseline)

    if selected_name == "random_forest":
        test_predictions = selected_model.predict(splits["X_test"])
        test_metrics = regression_metrics(splits["y_test"], test_predictions)
        model_path = model_dir / f"sst_random_forest_{args.region}_{args.horizon}d.joblib"
        joblib.dump(selected_model, model_path)
        artifact_path: str | None = str(model_path)
    else:
        test_predictions = test_baseline
        test_metrics = baseline_test_metrics
        artifact_path = None
        LOGGER.warning(
            "Persistence performed better on validation. No Random Forest artifact "
            "was selected for deployment. Improve features/data before deployment."
        )

    run_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    predictions_path = reports_dir / f"test_predictions_{args.region}_{args.horizon}d_{run_id}.csv"
    predictions = pd.DataFrame(
        {
            "issue_date": splits["X_test"].index,
            "target_date": splits["dates_test"].to_numpy(),
            "actual_sst": splits["y_test"].to_numpy(),
            "predicted_sst": test_predictions,
            "persistence_sst": test_baseline,
        }
    )
    predictions.to_csv(predictions_path, index=False)

    metrics_payload = {
        "run_id": run_id,
        "region": args.region,
        "forecast_horizon_days": args.horizon,
        "selected_model": selected_name,
        "validation": {
            "persistence": baseline_validation_metrics,
            "random_forest": rf_validation_metrics,
        },
        "test": {
            "selected_model": test_metrics,
            "persistence": baseline_test_metrics,
        },
        "sample_counts": splits["split_counts"],
        "test_period": {
            "issue_start": str(splits["X_test"].index.min()),
            "issue_end": str(splits["X_test"].index.max()),
            "target_start": str(splits["dates_test"].min()),
            "target_end": str(splits["dates_test"].max()),
        },
    }

    metrics_path = reports_dir / f"metrics_{args.region}_{args.horizon}d_{run_id}.json"
    metrics_path.write_text(
        json.dumps(json_safe(metrics_payload), indent=2),
        encoding="utf-8",
    )

    metadata = {
        "project": "MarineLens AI",
        "model_name": selected_name,
        "model_version": run_id,
        "created_at_utc": datetime.now(timezone.utc).isoformat(),
        "region": args.region,
        "forecast_horizon_days": args.horizon,
        "target_variable": "sst",
        "target_unit": "degrees Celsius (verify input CSV units)",
        "input_file": str(input_path),
        "input_observation_start": str(data.index.min()),
        "input_observation_end": str(data.index.max()),
        "feature_names": feature_names,
        "training_configuration": {
            "random_state": args.random_state,
            "n_estimators": args.n_estimators,
            "max_depth": args.max_depth,
            "min_samples_leaf": args.min_samples_leaf,
            "train_ratio": args.train_ratio,
            "validation_ratio": args.validation_ratio,
        },
        "selected_model_artifact": artifact_path,
        "metrics_file": str(metrics_path),
        "test_predictions_file": str(predictions_path),
        "scientific_scope": (
            "Regional or single-grid-cell univariate SST baseline; "
            "not a validated gridded ocean forecast."
        ),
    }

    metadata_path = metadata_dir / f"metadata_{args.region}_{args.horizon}d_{run_id}.json"
    metadata_path.write_text(
        json.dumps(json_safe(metadata), indent=2),
        encoding="utf-8",
    )

    LOGGER.info("Selected model: %s", selected_name)
    LOGGER.info("Test metrics: %s", test_metrics)
    LOGGER.info("Predictions saved: %s", predictions_path)
    LOGGER.info("Metrics saved: %s", metrics_path)
    LOGGER.info("Metadata saved: %s", metadata_path)
    if artifact_path:
        LOGGER.info("Model artifact saved: %s", artifact_path)


if __name__ == "__main__":
    main()
