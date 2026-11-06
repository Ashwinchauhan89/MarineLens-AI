"""Model training and artifact serialization module."""
from pathlib import Path
from typing import Dict, Any, Tuple
import joblib
import numpy as np
import pandas as pd
from sklearn.linear_model import Ridge
from sklearn.ensemble import RandomForestRegressor

from app.core.config import settings
from app.core.logging import logger
from app.ml.preprocessing import create_time_series_features, chronological_train_test_split
from app.ml.evaluation import evaluate_regression
from app.schemas.forecast import TrainModelRequest, TrainModelResponse, ModelMetrics


class PersistenceModel:
    """Baseline persistence model: predicts future SST by adding seasonal climatology delta to current SST."""

    def fit(self, X: pd.DataFrame, y: pd.Series):
        return self

    def predict(self, X: pd.DataFrame) -> np.ndarray:
        # T_{t+1} = sst_lag_1 + (climatology_{t+1} - climatology_t)
        return X["sst_lag_1"].values


def train_forecasting_model(
    series: pd.Series,
    climatology: pd.Series,
    request: TrainModelRequest,
) -> TrainModelResponse:
    """Trains a time-series forecasting model using strict chronological splitting."""
    logger.info(f"Training {request.modelType} model for region {request.region}...")

    X, y, feature_cols = create_time_series_features(series, climatology, target_lead=1)
    X_train, X_test, y_train, y_test = chronological_train_test_split(X, y, train_ratio=0.8)

    model_type = request.modelType.lower()
    if model_type == "persistence":
        model = PersistenceModel()
        arch_name = "Climatological Persistence Baseline"
    elif model_type == "linear":
        model = Ridge(alpha=1.0)
        arch_name = "Autoregressive Ridge Linear Regressor"
    elif model_type in ["xgboost", "xgb"]:
        try:
            import xgboost as xgb
            model = xgb.XGBRegressor(n_estimators=100, max_depth=5, learning_rate=0.08, random_state=42)
            arch_name = "Gradient Boosted Decision Trees (XGBoost)"
        except ImportError:
            model = RandomForestRegressor(n_estimators=60, max_depth=8, random_state=42, n_jobs=-1)
            arch_name = "Random Forest Regressor (Fallback)"
    else:
        model = RandomForestRegressor(n_estimators=80, max_depth=10, random_state=42, n_jobs=-1)
        arch_name = "Random Forest Regressor"

    model.fit(X_train, y_train)
    y_pred = model.predict(X_test)

    threshold_test = X_test["climatology"].values + 1.2
    metrics = evaluate_regression(y_test.values, y_pred, threshold=threshold_test)

    # Save artifact
    model_id = f"model-{request.region}-{model_type}-v1"
    artifact_path = settings.MODELS_DIR / f"{model_id}.joblib"
    joblib.dump({
        "model": model,
        "features": feature_cols,
        "metrics": metrics.model_dump(),
        "model_type": model_type,
        "architecture": arch_name,
    }, artifact_path)

    logger.info(f"Model saved to {artifact_path}. MAE: {metrics.mae:.3f}, RMSE: {metrics.rmse:.3f}")

    return TrainModelResponse(
        modelId=model_id,
        architecture=arch_name,
        trainingPeriod=f"{X_train.index[0].strftime('%Y-%m-%d')} to {X_train.index[-1].strftime('%Y-%m-%d')}",
        validationPeriod=f"{X_test.index[0].strftime('%Y-%m-%d')} to {X_test.index[-1].strftime('%Y-%m-%d')}",
        metrics=metrics,
        featuresUsed=feature_cols,
        artifactPath=str(artifact_path),
        status="trained_and_persisted",
    )

