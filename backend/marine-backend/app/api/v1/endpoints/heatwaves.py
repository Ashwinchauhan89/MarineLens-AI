"""Marine Heatwave (MHW) Detection and Event Endpoints."""
from typing import List, Optional
from fastapi import APIRouter, Query, Body, HTTPException
from app.services.sst_service import sst_service
from app.services.mhw_detection_service import mhw_detection_service
from app.services.analytics_service import analytics_service
from app.data.regions import get_region_info
from app.schemas.heatwave import (
    DetectionParams,
    DetectionRunResult,
    MhwEvent,
)

router = APIRouter()


@router.post(
    "/events/detect",
    response_model=DetectionRunResult,
    summary="Run MHW Event Detection (Frontend direct contract)",
)
def run_mhw_detection(
    params: DetectionParams = Body(...),
) -> DetectionRunResult:
    """Executes the Hobday et al. (2016) detection algorithm on daily SST data."""
    region = get_region_info(params.region)
    series = sst_service.get_regional_daily_series(params.region)
    return mhw_detection_service.detect_events_from_series(
        time_series=series,
        params=params,
        region_name=region["name"],
        center_coords=(region["center"][0], region["center"][1]),
    )


@router.post(
    "/heatwaves/detect",
    response_model=DetectionRunResult,
    summary="Run MHW Event Detection (Alias)",
)
def detect_heatwaves(params: DetectionParams = Body(...)) -> DetectionRunResult:
    """Alias for /events/detect."""
    return run_mhw_detection(params)


@router.get(
    "/events",
    response_model=List[MhwEvent],
    summary="List Detected MHW Events (Frontend direct contract)",
)
def get_events(
    region: Optional[str] = Query(None, description="Optional region filter (nio, as, bob, etc.)"),
) -> List[MhwEvent]:
    """Retrieves detected MHW events directly compatible with frontend marineService.getEvents."""
    target_reg = region or "nio"
    series = sst_service.get_regional_daily_series(target_reg)
    region_info = get_region_info(target_reg)

    det_params = DetectionParams(
        region=target_reg,
        startDate=(series.index[-1] - pd.Timedelta(days=365)).strftime("%Y-%m-%d"),
        endDate=series.index[-1].strftime("%Y-%m-%d"),
        minDurationDays=5,
        maxGapDays=2,
    )
    import pandas as pd
    det_result = mhw_detection_service.detect_events_from_series(
        time_series=series,
        params=det_params,
        region_name=region_info["name"],
        center_coords=(region_info["center"][0], region_info["center"][1]),
    )
    return det_result.events


@router.get(
    "/heatwaves/events",
    response_model=List[MhwEvent],
    summary="List Detected MHW Events (Alias)",
)
def list_heatwave_events(
    region: Optional[str] = Query(None, description="Optional region filter"),
) -> List[MhwEvent]:
    """Alias for /events."""
    return get_events(region)


@router.get(
    "/heatwaves/statistics",
    summary="Multi-Decadal MHW Statistics",
)
def get_heatwave_statistics(
    region: str = Query("nio", description="Region ID"),
):
    """Returns annual stats, duration distribution, and seasonal breakdown."""
    return analytics_service.get_historical_analysis(region)


@router.get(
    "/heatwaves/trends",
    summary="MHW Decadal Trends & Warming Rates",
)
def get_heatwave_trends(
    region: str = Query("nio", description="Region ID"),
):
    """Returns regional warming rates and long-term MHW frequency trends."""
    hist = analytics_service.get_historical_analysis(region)
    return {
        "region": region.upper(),
        "annualStats": hist["annualStats"],
        "regionalComparison": hist["regionalComparison"],
    }

