"""Historical Analytics and Multi-Decadal Analysis Endpoints."""
from typing import Dict, Any
from fastapi import APIRouter, Query
from app.services.analytics_service import analytics_service

router = APIRouter()


@router.get(
    "/analysis/historical",
    summary="Historical Research Statistics (Frontend direct contract)",
)
def get_historical_analysis_frontend(
    region: str = Query("nio", description="Region ID (nio, as, bob, etc.)"),
) -> Dict[str, Any]:
    """Returns annual stats, duration distribution, seasonal cycles, and regional comparisons.

    Directly matches the return shape expected by frontend marineService.getHistoricalStats.
    """
    return analytics_service.get_historical_analysis(region)


@router.get(
    "/analytics/historical",
    summary="Historical Research Statistics (Alias)",
)
def get_historical_analytics(
    region: str = Query("nio", description="Region ID"),
) -> Dict[str, Any]:
    """Alias for /analysis/historical."""
    return analytics_service.get_historical_analysis(region)

