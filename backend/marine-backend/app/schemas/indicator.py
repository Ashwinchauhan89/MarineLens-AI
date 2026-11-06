"""Schemas for Ecological Indicators and Coral Stress."""
from typing import Literal
from pydantic import BaseModel, Field


class EcologicalPoint(BaseModel):
    date: str
    sstAnomaly: float
    chlorophyllA: float = Field(..., description="mg/m³")
    degreeHeatingWeeks: float = Field(..., description="°C-weeks (DHW)")
    bleachingAlertLevel: Literal[0, 1, 2] = Field(..., description="0=No Stress, 1=Bleaching Likely, 2=Mortality Likely")
    salinityPsu: float = Field(..., description="Practical Salinity Units")

