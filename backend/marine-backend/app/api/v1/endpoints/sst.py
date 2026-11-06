"""Sea Surface Temperature (SST) Endpoints."""
from typing import List, Optional
from fastapi import APIRouter, Query, HTTPException
from app.services.sst_service import sst_service
from app.schemas.sst import (
    DailyObservation,
    PointInspectionData,
    SSTStatistics,
)

router = APIRouter()


@router.get(
    "/observations/sst",
    response_model=List[DailyObservation],
    summary="Daily SST Observations (Frontend direct contract)",
)
def get_daily_observations(
    region: str = Query("nio", description="Region ID (nio, as, bob, eio, lak, and)"),
    days: int = Query(90, ge=1, le=3650, description="Number of historical days to retrieve"),
) -> List[DailyObservation]:
    """Returns daily SST observations with climatology, threshold, anomaly, and MHW flag."""
    return sst_service.get_daily_observations(region, days)


@router.get(
    "/sst/timeseries",
    response_model=List[DailyObservation],
    summary="SST Time Series Extraction",
)
def get_sst_timeseries(
    region: str = Query("nio", description="Region ID"),
    days: int = Query(90, ge=1, le=3650),
) -> List[DailyObservation]:
    """Alias for /observations/sst."""
    return sst_service.get_daily_observations(region, days)


@router.get(
    "/observations/point",
    response_model=PointInspectionData,
    summary="Point Inspection (Frontend direct contract)",
)
def inspect_point(
    lat: float = Query(..., ge=-90.0, le=90.0, description="Latitude in decimal degrees"),
    lon: float = Query(..., ge=-180.0, le=180.0, description="Longitude in decimal degrees"),
) -> PointInspectionData:
    """Returns detailed point inspection metrics, bathymetry, coast distance, and 14-day sparkline."""
    return sst_service.inspect_point(lat, lon)


@router.get(
    "/sst",
    response_model=DailyObservation,
    summary="Latest SST Observation for Region",
)
def get_current_sst(
    region: str = Query("nio", description="Region ID"),
) -> DailyObservation:
    """Returns the single latest daily SST observation for a region."""
    obs = sst_service.get_daily_observations(region, days=1)
    if not obs:
        raise HTTPException(status_code=404, detail="No SST observations found for region.")
    return obs[-1]


@router.get(
    "/sst/anomalies",
    summary="SST Anomalies Relative to Climatology",
)
def get_sst_anomalies(
    region: str = Query("nio", description="Region ID"),
    days: int = Query(90, ge=1, le=3650),
):
    """Returns daily SST anomaly list."""
    obs = sst_service.get_daily_observations(region, days)
    return [
        {"date": o.date, "anomaly": o.anomaly, "climatology": o.climatology, "sst": o.sst, "isMhw": o.isMhw}
        for o in obs
    ]


@router.get(
    "/sst/statistics",
    response_model=SSTStatistics,
    summary="Regional SST Summary Statistics",
)
def get_sst_statistics(
    region: str = Query("nio", description="Region ID"),
    start_date: Optional[str] = Query(None, description="Start date YYYY-MM-DD"),
    end_date: Optional[str] = Query(None, description="End date YYYY-MM-DD"),
) -> SSTStatistics:
    """Calculates summary statistics for region and date range."""
    return sst_service.get_sst_statistics(region, start_date, end_date)

