"""Schemas for Dataset and Data Sources."""
from typing import Optional, Dict, Any, List
from pydantic import BaseModel, Field


class DataSourceItem(BaseModel):
    id: str
    name: str
    provider: str
    variable: str
    spatialResolution: str
    temporalResolution: str
    dateCoverage: str
    lastUpdate: str
    status: str = Field(..., json_schema_extra={"example": "Operational"})
    latencyHours: int
    accessMethod: str
    url: str
    citation: str
    license: str


class DatasetMetadata(BaseModel):
    id: int
    name: str
    provider: str
    version: str
    spatial_resolution_deg: float
    temporal_resolution: str
    lat_min: Optional[float] = None
    lat_max: Optional[float] = None
    lon_min: Optional[float] = None
    lon_max: Optional[float] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    status: str
    file_path: Optional[str] = None
    metadata_json: Optional[Dict[str, Any]] = None


class DatasetValidationResponse(BaseModel):
    is_valid: bool
    file_path: str
    dimensions: Dict[str, int]
    coordinates: List[str]
    variables: List[str]
    calendar: Optional[str] = None
    time_coverage: Optional[Dict[str, str]] = None
    errors: List[str] = []
