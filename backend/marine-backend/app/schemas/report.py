"""Schemas for Research Report configuration and export."""
from typing import Optional, List, Dict
from pydantic import BaseModel, Field
from app.schemas.dashboard import KpiMetrics
from app.schemas.heatwave import MhwEvent


class ReportSectionsConfig(BaseModel):
    executiveSummary: bool = True
    kpiOverview: bool = True
    activeEvents: bool = True
    climatologyAnalysis: bool = True
    forecastOutlook: bool = True
    ecologicalStress: bool = True
    dataSourcesAndMethodology: bool = True


class DateRange(BaseModel):
    start: str
    end: str


class ReportConfig(BaseModel):
    title: str = Field("Marine Heatwave Diagnostic Report", json_schema_extra={"example": "Marine Heatwave Diagnostic Report"})
    region: str = Field("nio", json_schema_extra={"example": "nio"})
    dateRange: DateRange
    sections: ReportSectionsConfig
    author: str = Field("MarineLens Researcher", json_schema_extra={"example": "MarineLens Researcher"})
    institution: str = Field("Oceanographic AI Research Initiative", json_schema_extra={"example": "Oceanographic AI Research Initiative"})


class ReportResponse(BaseModel):
    reportId: str
    generatedAt: str
    summary: str
    metrics: KpiMetrics
    events: List[MhwEvent]
    downloadUrl: Optional[str] = None
