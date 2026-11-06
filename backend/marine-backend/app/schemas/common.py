"""Common schemas for health, pagination, and error responses."""
from typing import Optional, Any, Dict
from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: str = Field(..., json_schema_extra={"example": "healthy"})
    version: str = Field(..., json_schema_extra={"example": "1.0.0"})
    environment: str = Field(..., json_schema_extra={"example": "development"})
    service: str = Field("MarineLens AI", json_schema_extra={"example": "MarineLens AI"})


class DatabaseHealthResponse(BaseModel):
    status: str = Field(..., json_schema_extra={"example": "connected"})
    database_type: str = Field(..., json_schema_extra={"example": "postgresql"})
    error: Optional[str] = None


class SystemHealthResponse(BaseModel):
    status: str = Field(..., json_schema_extra={"example": "operational"})
    api: HealthResponse
    database: DatabaseHealthResponse
    dataset_storage: Dict[str, Any]


class ErrorDetail(BaseModel):
    code: str
    message: str
    details: Optional[Any] = None
