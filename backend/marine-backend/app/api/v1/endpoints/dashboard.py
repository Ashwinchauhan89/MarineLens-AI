"""Dashboard and Overview KPI endpoints."""
from fastapi import APIRouter, Query
from app.services.analytics_service import analytics_service
from app.schemas.dashboard import (
    DashboardSummaryResponse,
    KpiMetrics,
)

router = APIRouter()


@router.get(
    "/dashboard/summary",
    response_model=DashboardSummaryResponse,
    summary="Dashboard Aggregated Summary",
)
def get_dashboard_summary(
    region: str = Query("nio", description="Target region ID (nio, as, bob, etc.)"),
) -> DashboardSummaryResponse:
    """Returns aggregated summary data for dashboard cards, charts, and maps."""
    return analytics_service.get_dashboard_summary(region)


@router.get(
    "/overview",
    response_model=KpiMetrics,
    summary="Overview KPI Metrics (Frontend direct contract)",
)
def get_overview_kpis(
    region: str = Query("nio", description="Target region ID (nio, as, bob, etc.)"),
) -> KpiMetrics:
    """Returns overview KPI metrics directly compatible with frontend marineService.getOverviewMetrics."""
    return analytics_service.get_overview_kpis(region)

