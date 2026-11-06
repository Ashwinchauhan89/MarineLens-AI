"""Preprocessing and feature engineering for time-series SST forecasting.
Strictly prevents temporal data leakage by using chronological splits.
"""
from typing import Tuple, List
import numpy as np
import pandas as pd


def create_time_series_features(
    series: pd.Series,
    climatology: pd.Series,
    target_lead: int = 1,
) -> Tuple[pd.DataFrame, pd.Series, List[str]]:
    """Generates autoregressive lags, rolling statistics, seasonal harmonics, and target.

    Features:
    - sst_lag_1, sst_lag_3, sst_lag_7, sst_lag_14
    - anom_lag_1, anom_lag_7
    - rolling_mean_7, rolling_std_7
    - doy_sin, doy_cos (cyclical seasonal encoding)
    - climatology
    Target:
    - target_sst (SST at t + target_lead)
    """
    df = pd.DataFrame({"sst": series, "climatology": climatology})
    df["anomaly"] = df["sst"] - df["climatology"]

    # Autoregressive lags
    df["sst_lag_1"] = df["sst"].shift(1)
    df["sst_lag_3"] = df["sst"].shift(3)
    df["sst_lag_7"] = df["sst"].shift(7)
    df["sst_lag_14"] = df["sst"].shift(14)

    df["anom_lag_1"] = df["anomaly"].shift(1)
    df["anom_lag_7"] = df["anomaly"].shift(7)

    # Rolling statistics
    df["rolling_mean_7"] = df["sst"].shift(1).rolling(window=7).mean()
    df["rolling_std_7"] = df["sst"].shift(1).rolling(window=7).std()

    # Cyclical day-of-year harmonics
    doy = df.index.dayofyear.values
    df["doy_sin"] = np.sin(2 * np.pi * doy / 365.25)
    df["doy_cos"] = np.cos(2 * np.pi * doy / 365.25)

    # Future target
    df["target_sst"] = df["sst"].shift(-target_lead)

    # Drop NA rows resulting from lagging and leading
    df_clean = df.dropna()

    feature_cols = [
        "sst_lag_1", "sst_lag_3", "sst_lag_7", "sst_lag_14",
        "anom_lag_1", "anom_lag_7",
        "rolling_mean_7", "rolling_std_7",
        "doy_sin", "doy_cos", "climatology",
    ]

    X = df_clean[feature_cols]
    y = df_clean["target_sst"]

    return X, y, feature_cols


def chronological_train_test_split(
    X: pd.DataFrame,
    y: pd.Series,
    train_ratio: float = 0.8,
) -> Tuple[pd.DataFrame, pd.DataFrame, pd.Series, pd.Series]:
    """Splits time-series data chronologically without shuffling."""
    split_idx = int(len(X) * train_ratio)
    X_train, X_test = X.iloc[:split_idx], X.iloc[split_idx:]
    y_train, y_test = y.iloc[:split_idx], y.iloc[split_idx:]
    return X_train, X_test, y_train, y_test

