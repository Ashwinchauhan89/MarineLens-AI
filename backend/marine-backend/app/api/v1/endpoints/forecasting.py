"""AI-Based Forecasting Endpoints."""
from typing import List, Dict, Any
from fastapi import APIRouter, Body, Query
from app.services.forecasting_service import forecasting_service
from app.schemas.forecast import (
    ForecastRequest,
    ForecastResponse,
    ForecastModelInfo,
    TrainModelRequest,
    TrainModelResponse,
)

router = APIRouter()


@router.post(
    "/forecasts",
    response_model=ForecastResponse,
    summary="Run AI Forecasting (Frontend direct contract)",
)
def run_forecast(
    params: ForecastRequest = Body(...),
) -> ForecastResponse:
    """Generates multi-day forecast predictions matching frontend marineService.runForecast."""
    return forecasting_service.run_forecast(params)


@router.post(
    "/forecast/predict",
    response_model=ForecastResponse,
    summary="Generate Model Predictions (Alias)",
)
def predict_forecast(
    params: ForecastRequest = Body(...),
) -> ForecastResponse:
    """Alias for /forecasts."""
    return forecasting_service.run_forecast(params)


@router.post(
    "/forecast/train",
    response_model=TrainModelResponse,
    summary="Train Baseline or ML Model",
)
def train_model(
    request: TrainModelRequest = Body(...),
) -> TrainModelResponse:
    """Trains a forecasting model (persistence, linear, or random_forest) on chronological splits."""
    return forecasting_service.train_model(request)


@router.get(
    "/forecast/history",
    response_model=List[ForecastModelInfo],
    summary="List Registered Forecasting Models",
)
def get_forecast_history() -> List[ForecastModelInfo]:
    """Returns all registered forecasting architectures and their validated performance metrics."""
    return forecasting_service.get_available_models()


@router.get(
    "/forecast/model-metrics",
    summary="Detailed Model Evaluation Metrics",
)
def get_model_metrics(
    model_id: str = Query("ocean-convlstm-v2", description="Model architecture ID"),
) -> Dict[str, Any]:
    """Returns out-of-sample metrics (MAE, RMSE, R2, F1-score) for a specific model."""
    info = forecasting_service.get_model_info(model_id)
    return {
        "modelId": info.id,
        "name": info.name,
        "architecture": info.architecture,
        "metrics": info.metrics.model_dump(),
        "inputVariables": info.inputVariables,
        "supportedHorizons": info.supportedHorizons,
    }

