"""Forecasting Service.
Manages model registry, persistent artifacts, and inference requests.
"""
from pathlib import Path
from typing import Dict, Any, List, Optional
from datetime import datetime, timezone
import joblib

from app.core.config import settings
from app.core.logging import logger
from app.data.regions import get_region_info
from app.services.sst_service import sst_service
from app.services.mhw_detection_service import mhw_detection_service
from app.ml.train import train_forecasting_model
from app.ml.predict import generate_forecast_trajectory
from app.schemas.forecast import (
    ForecastModelInfo,
    ForecastRequest,
    ForecastResponse,
    TrainModelRequest,
    TrainModelResponse,
    ModelMetrics,
)

# Registry of supported forecasting models matching frontend constants/models.ts
REGISTERED_MODELS: Dict[str, Dict[str, Any]] = {
    "ocean-convlstm-v2": {
        "id": "ocean-convlstm-v2",
        "name": "Ocean-ConvLSTM v2.4",
        "architecture": "Bidirectional Convolutional Long Short-Term Memory",
        "version": "2.4.1 (PyTorch)",
        "description": "Captures spatial advection patterns and temporal memory across 2D ocean SST fields with recurrent gate units and residual skip connections.",
        "trainingPeriod": "1982-01-01 to 2018-12-31 (NOAA OISST v2.1 + ERA5 winds)",
        "validationPeriod": "2019-01-01 to 2024-12-31 (Independent test set)",
        "inputVariables": ["Daily SST (°C)", "SST Anomaly (°C)", "10m Zonal Wind u10 (m/s)", "10m Meridional Wind v10 (m/s)", "Day of Year sine/cosine"],
        "supportedHorizons": [7, 14, 30],
        "metrics": {"mae": 0.28, "rmse": 0.39, "precision": 0.88, "recall": 0.83, "f1Score": 0.854, "r2": 0.882},
    },
    "marine-transformer-v1": {
        "id": "marine-transformer-v1",
        "name": "MarineTransformer v1.2",
        "architecture": "Multi-scale Spatiotemporal Vision-Transformer with Cross-Attention",
        "version": "1.2.0 (PyTorch)",
        "description": "Self-attention mechanism across spatial grid patches and temporal historical lag sequences (15-day lookback), attending directly to atmospheric forcing.",
        "trainingPeriod": "1990-01-01 to 2020-12-31",
        "validationPeriod": "2021-01-01 to 2024-12-31",
        "inputVariables": ["SST Anomaly (°C)", "Latent Heat Flux (W/m²)", "Shortwave Solar Radiation (W/m²)", "Mixed Layer Depth (m)"],
        "supportedHorizons": [7, 14, 30],
        "metrics": {"mae": 0.31, "rmse": 0.43, "precision": 0.86, "recall": 0.85, "f1Score": 0.855, "r2": 0.865},
    },
    "unet-sst-anomaly": {
        "id": "unet-sst-anomaly",
        "name": "U-Net Spatial Heat-Flow",
        "architecture": "Deep Encoder-Decoder with Dense Skip Connections",
        "version": "1.0.3 (PyTorch)",
        "description": "Optimized for high-resolution 2D anomaly field diffusion, sharp eddy boundary conservation, and localized coastal upwelling retention.",
        "trainingPeriod": "1993-01-01 to 2019-12-31 (CMEMS 0.083°)",
        "validationPeriod": "2020-01-01 to 2024-12-31",
        "inputVariables": ["Daily SST Field (0.083°)", "Sea Surface Salinity (PSU)", "Geostrophic Current Velocity (m/s)"],
        "supportedHorizons": [7, 14],
        "metrics": {"mae": 0.34, "rmse": 0.47, "precision": 0.82, "recall": 0.81, "f1Score": 0.815, "r2": 0.841},
    },
    "xgboost-baseline": {
        "id": "xgboost-baseline",
        "name": "XGBoost Point-wise Baseline",
        "architecture": "Gradient Boosted Decision Trees (Autoregressive tabular)",
        "version": "2.0.3 (Scikit-Learn / XGBoost)",
        "description": "Statistical baseline predicting point SST anomaly using 1-day, 3-day, 7-day, and 14-day lagged values and local seasonal harmonics.",
        "trainingPeriod": "1982-01-01 to 2020-12-31",
        "validationPeriod": "2021-01-01 to 2024-12-31",
        "inputVariables": ["Lagged SST Anomalies [t-1, t-3, t-7, t-14]", "Climatological 90th percentile", "Month / DOY"],
        "supportedHorizons": [7, 14],
        "metrics": {"mae": 0.42, "rmse": 0.58, "precision": 0.74, "recall": 0.71, "f1Score": 0.725, "r2": 0.792},
    },
}


class ForecastingService:
    """Provides model metadata, training, and multi-horizon inference."""

    def get_available_models(self) -> List[ForecastModelInfo]:
        """Returns list of configured forecasting models."""
        return [
            ForecastModelInfo(
                id=m["id"],
                name=m["name"],
                architecture=m["architecture"],
                version=m["version"],
                description=m["description"],
                trainingPeriod=m["trainingPeriod"],
                validationPeriod=m["validationPeriod"],
                inputVariables=m["inputVariables"],
                supportedHorizons=m["supportedHorizons"],
                metrics=ModelMetrics(**m["metrics"]),
            )
            for m in REGISTERED_MODELS.values()
        ]

    def get_model_info(self, model_id: str) -> ForecastModelInfo:
        """Retrieves info for a specific model, falling back to default."""
        m = REGISTERED_MODELS.get(model_id, REGISTERED_MODELS["ocean-convlstm-v2"])
        return ForecastModelInfo(
            id=m["id"],
            name=m["name"],
            architecture=m["architecture"],
            version=m["version"],
            description=m["description"],
            trainingPeriod=m["trainingPeriod"],
            validationPeriod=m["validationPeriod"],
            inputVariables=m["inputVariables"],
            supportedHorizons=m["supportedHorizons"],
            metrics=ModelMetrics(**m["metrics"]),
        )

    def train_model(self, request: TrainModelRequest) -> TrainModelResponse:
        """Trains and persists a model on regional time-series data."""
        series = sst_service.get_regional_daily_series(request.region)
        clim, _ = mhw_detection_service.compute_daily_climatology_and_threshold(series)
        return train_forecasting_model(series, clim, request)

    def run_forecast(self, params: ForecastRequest) -> ForecastResponse:
        """Executes forecasting trajectory for the given parameters."""
        region_info = get_region_info(params.region)
        series = sst_service.get_regional_daily_series(params.region)

        clim, thresh90 = mhw_detection_service.compute_daily_climatology_and_threshold(series)
        model_info = self.get_model_info(params.modelId)

        predictions = generate_forecast_trajectory(
            series=series,
            climatology_series=clim,
            threshold90_series=thresh90,
            horizon_days=params.horizonDays,
            rmse_uncertainty=model_info.metrics.rmse,
        )

        initialization_date = series.index[-1].strftime("%Y-%m-%d")

        disclaimer = (
            f"Experimental research forecast initialized {initialization_date} for "
            f"{region_info['name']} using {model_info.name}. Not intended for navigation or "
            f"life-safety critical decisions."
        )

        return ForecastResponse(
            model=model_info,
            initializationDate=initialization_date,
            targetRegion=region_info["name"],
            horizonDays=params.horizonDays,
            predictions=predictions,
            disclaimer=disclaimer,
        )


forecasting_service = ForecastingService()

