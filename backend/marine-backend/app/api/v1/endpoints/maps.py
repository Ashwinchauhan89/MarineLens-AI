"""Geographic and Map Services Endpoints."""
from typing import Dict, Any, Optional
from fastapi import APIRouter, Query
from app.data.regions import OCEAN_REGIONS, get_region_info
from app.services.sst_service import sst_service
from app.services.mhw_detection_service import mhw_detection_service
from app.utils.geojson import create_polygon_feature, create_point_feature, create_feature_collection
from app.schemas.heatwave import DetectionParams
import pandas as pd

router = APIRouter()


@router.get(
    "/maps/regions",
    summary="GeoJSON FeatureCollection of Study Regions",
)
def get_map_regions() -> Dict[str, Any]:
    """Returns all canonical North Indian Ocean regions as GeoJSON polygons."""
    features = []
    for reg in OCEAN_REGIONS:
        feat = create_polygon_feature(
            bounds=reg["bounds"],
            properties={
                "id": reg["id"],
                "name": reg["name"],
                "code": reg["code"],
                "description": reg["description"],
                "center": reg["center"],
                "zoom": reg["zoom"],
            },
        )
        features.append(feat)

    return create_feature_collection(features)


@router.get(
    "/maps/sst",
    summary="GeoJSON Spatial SST Field Points",
)
def get_map_sst(
    region: str = Query("nio", description="Region ID"),
) -> Dict[str, Any]:
    """Returns grid sampling points with SST and anomalies as GeoJSON points."""
    reg = get_region_info(region)
    series = sst_service.get_regional_daily_series(region)
    clim, _ = mhw_detection_service.compute_daily_climatology_and_threshold(series)

    base_sst = float(series.iloc[-1])
    base_clim = float(clim.iloc[-1])

    features = []
    # Sample a 3x3 or 4x4 spatial grid within region bounds
    lats = [reg["lat_min"] + (reg["lat_max"] - reg["lat_min"]) * frac for frac in [0.2, 0.5, 0.8]]
    lons = [reg["lon_min"] + (reg["lon_max"] - reg["lon_min"]) * frac for frac in [0.2, 0.5, 0.8]]

    for lat in lats:
        for lon in lons:
            # Spatial variance
            lat_var = -0.05 * (lat - reg["center"][0])
            pt_sst = round(base_sst + lat_var, 2)
            pt_clim = round(base_clim + lat_var, 2)
            pt_anom = round(pt_sst - pt_clim, 2)

            feat = create_point_feature(
                lat=lat,
                lon=lon,
                properties={
                    "sst": pt_sst,
                    "climatology": pt_clim,
                    "anomaly": pt_anom,
                    "region": reg["name"],
                    "observationDate": series.index[-1].strftime("%Y-%m-%d"),
                },
            )
            features.append(feat)

    return create_feature_collection(features)


@router.get(
    "/maps/heatwaves",
    summary="GeoJSON Spatial MHW Event Footprints",
)
def get_map_heatwaves(
    region: Optional[str] = Query(None, description="Optional region filter"),
) -> Dict[str, Any]:
    """Returns detected active MHW locations and footprints as GeoJSON points."""
    target_reg = region or "nio"
    series = sst_service.get_regional_daily_series(target_reg)
    region_info = get_region_info(target_reg)

    det_params = DetectionParams(
        region=target_reg,
        startDate=(series.index[-1] - pd.Timedelta(days=120)).strftime("%Y-%m-%d"),
        endDate=series.index[-1].strftime("%Y-%m-%d"),
        minDurationDays=5,
        maxGapDays=2,
    )
    det_result = mhw_detection_service.detect_events_from_series(
        time_series=series,
        params=det_params,
        region_name=region_info["name"],
        center_coords=(region_info["center"][0], region_info["center"][1]),
    )

    features = []
    for ev in det_result.events:
        feat = create_point_feature(
            lat=ev.centerLat,
            lon=ev.centerLon,
            properties={
                "id": ev.id,
                "name": ev.name,
                "region": ev.region,
                "category": ev.category,
                "meanIntensity": ev.meanIntensity,
                "maxIntensity": ev.maxIntensity,
                "cumulativeIntensity": ev.cumulativeIntensity,
                "durationDays": ev.durationDays,
                "radiusKm": ev.footprintRadiusKm,
                "affectedAreaKm2": ev.affectedAreaKm2,
                "isOngoing": ev.isOngoing,
            },
        )
        features.append(feat)

    return create_feature_collection(features)

