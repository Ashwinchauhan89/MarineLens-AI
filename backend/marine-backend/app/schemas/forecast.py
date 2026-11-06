"""Schemas for AI-based Sea Surface Temperature & MHW Forecasting."""
from typing import Optional, List, Tuple
from pydantic import BaseModel, Field


class ModelMetrics(BaseModel):
    mae: float
    rmse: float
    precision: float
    recall: float
    f1Score: float
    r2: Optional[float] = None


class ForecastModelInfo(BaseModel):
    id: str
    name: str
    architecture: str
    version: str
    description: str
    trainingPeriod: str
    validationPeriod: str
    inputVariables: List[str]
    supportedHorizons: List[int]
    metrics: ModelMetrics


class ForecastPoint(BaseModel):
    date: str
    predictedSst: float
    predictedAnomaly: float
    lowerBound: float
    upperBound: float
    climatology: float
    threshold90: float
    isMhwPredicted: bool
    mhwProbability: float


class ForecastRequest(BaseModel):
    region: str = Field("nio", description="Region ID (nio, as, bob, etc.)")
    horizonDays: int = Field(14, ge=1, le=90, description="Forecast horizon in days")
    modelId: str = Field("ocean-convlstm-v2", description="Model architecture ID")
    coordinates: Optional[Tuple[float, float]] = None


class ForecastResponse(BaseModel):
    model: ForecastModelInfo
    initializationDate: str
    targetRegion: str
    horizonDays: int
    predictions: List[ForecastPoint]
    disclaimer: str


class TrainModelRequest(BaseModel):
    region: str = Field("nio", description="Target training region")
    modelType: str = Field("random_forest", description="'persistence', 'linear', or 'random_forest'")
    trainStartDate: str = Field("1982-01-01")
    trainEndDate: str = Field("2018-12-31")
    validationStartDate: str = Field("2019-01-01")
    validationEndDate: str = Field("2024-12-31")


class TrainModelResponse(BaseModel):
    modelId: str
    architecture: str
    trainingPeriod: str
    validationPeriod: str
    metrics: ModelMetrics
    featuresUsed: List[str]
    artifactPath: str
    status: str

