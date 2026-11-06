"""Schemas for Dashboard and Overview KPI metrics."""
from typing import List, Literal, Tuple, Optional
from pydantic import BaseModel, Field
from app.schemas.sst import MhwCategory, DailyObservation
from app.schemas.heatwave import MhwEvent


class CurrentSstKpi(BaseModel):
    value: float
    unit: str = "°C"
    diffClimatology: float
    date: str
    source: str
    anomalyPercentile: float


class SstAnomalyKpi(BaseModel):
    value: float
    unit: str = "°C"
    status: Literal["Normal", "Elevated", "Heatwave"]
    percentile: float
    referencePeriod: str


class ActiveMhwCountKpi(BaseModel):
    count: int
    severeCount: int
    affectedAreaKm2: float
    trend: Literal["increasing", "stable", "decreasing"]


class MaxIntensityKpi(BaseModel):
    value: float
    unit: str = "°C"
    category: MhwCategory
    locationName: str
    coordinates: Tuple[float, float]


class ForecastHorizonKpi(BaseModel):
    days: int
    peakDate: str
    expectedAnomaly: float
    modelName: str
    confidence: float


class KpiMetrics(BaseModel):
    currentSst: CurrentSstKpi
    sstAnomaly: SstAnomalyKpi
    activeMhwCount: ActiveMhwCountKpi
    maxIntensity: MaxIntensityKpi
    forecastHorizon: ForecastHorizonKpi


class DashboardSummaryResponse(BaseModel):
    region: str
    regionName: str
    kpi: KpiMetrics
    activeEvents: List[MhwEvent]
    recentObservations: List[DailyObservation]
    datasetStatus: str

