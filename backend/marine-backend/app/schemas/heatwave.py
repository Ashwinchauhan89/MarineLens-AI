"""Schemas for Marine Heatwave (MHW) detection, events, and historical statistics."""
from typing import Optional, List, Literal, Dict
from pydantic import BaseModel, Field
from app.schemas.sst import MhwCategory


class MhwEvent(BaseModel):
    id: str
    name: str
    region: str
    regionCode: str
    startDate: str
    endDate: Optional[str] = None
    isOngoing: bool
    durationDays: float
    meanIntensity: float
    maxIntensity: float
    cumulativeIntensity: float
    category: MhwCategory
    categoryMultiplier: float
    centerLat: float
    centerLon: float
    footprintRadiusKm: float
    affectedAreaKm2: float
    impactedReefs: Optional[List[str]] = None
    description: Optional[str] = None


class DetectionParams(BaseModel):
    region: str = Field("nio", description="Target region ID (nio, as, bob, eio, lak, and)")
    startDate: str = Field("2023-01-01", description="Start date YYYY-MM-DD")
    endDate: str = Field("2024-12-31", description="End date YYYY-MM-DD")
    climatologyPeriod: Literal["1991-2020", "1982-2011"] = "1991-2020"
    percentileThreshold: float = Field(90.0, description="Percentile threshold (e.g. 90, 95, 98)")
    minDurationDays: int = Field(5, ge=1, description="Minimum consecutive days above threshold")
    maxGapDays: int = Field(2, ge=0, description="Maximum gap days to join consecutive events")


class CategoryBreakdown(BaseModel):
    moderate: int
    strong: int
    severe: int
    extreme: int


class DetectionRunResult(BaseModel):
    params: DetectionParams
    runTimestamp: str
    executionTimeMs: float
    totalEventsDetected: int
    totalMhwDays: int
    meanDurationDays: float
    maxIntensityCelsius: float
    cumulativeIntensitySum: float
    categoryBreakdown: CategoryBreakdown
    events: List[MhwEvent]


class HistoricalYearStats(BaseModel):
    year: int
    eventCount: int
    totalMhwDays: int
    meanIntensity: float
    maxIntensity: float
    cumulativeIntensity: float
    annualMeanSstAnomaly: float
    strongOrHigherPercent: float


class DurationDistributionBin(BaseModel):
    range: str
    count: int
    percentage: float


class SeasonalMonthlyStat(BaseModel):
    month: str
    monthNum: int
    meanAnomaly: float
    historicalMhwDays: int
    peakIntensity: float


class RegionalComparisonStat(BaseModel):
    regionName: str
    annualEvents: float
    meanDuration: float
    meanIntensity: float
    warmingRatePerDecade: float

