"""Ecological Indicators and Marine Stress Endpoints."""
from typing import List
from fastapi import APIRouter, Query
from app.services.analytics_service import analytics_service
from app.schemas.indicator import EcologicalPoint

router = APIRouter()


@router.get(
    "/indicators",
    response_model=List[EcologicalPoint],
    summary="Ecological Indicator Observations (Frontend direct contract)",
)
def get_ecological_indicators(
    region: str = Query("nio", description="Region ID (nio, as, bob, etc.)"),
    days: int = Query(90, ge=1, le=1000, description="Number of days to retrieve"),
) -> List[EcologicalPoint]:
    """Returns paired ecological stress metrics: chlorophyll-a, DHW, bleaching alerts, and salinity."""
    return analytics_service.get_ecological_indicators(region, days)

