"""Schemas for Sea Surface Temperature (SST) and Point Inspections."""
from typing import Optional, List, Literal
from pydantic import BaseModel, Field

MhwCategory = Literal["Moderate", "Strong", "Severe", "Extreme"]


class DailyObservation(BaseModel):
    date: str
    sst: float
    climatology: float
    threshold90: float
    threshold95: Optional[float] = None
    anomaly: float
    isMhw: bool
    category: Optional[MhwCategory] = None


class PointSparklineItem(BaseModel):
    date: str
    sst: float
    anomaly: float


class PointInspectionData(BaseModel):
    lat: float
    lon: float
    sst: float
    climatology: float
    threshold90: float
    anomaly: float
    mhwStatus: Literal["Normal", "Above Threshold", "Active Heatwave"]
    category: Optional[MhwCategory] = None
    depthMeters: float
    distanceToCoastKm: float
    nearestReefDistanceKm: float
    observationDate: str
    sparkline: List[PointSparklineItem]


class SSTStatistics(BaseModel):
    region: str
    period: str
    mean_sst: float
    min_sst: float
    max_sst: float
    mean_anomaly: float
    standard_deviation: float
    observation_count: int

