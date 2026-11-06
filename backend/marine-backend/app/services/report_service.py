"""Report generation and export service.
Supports diagnostic summary narratives, metric snapshots, CSV and JSON exports.
"""
from typing import Dict, Any, List, Optional
from datetime import datetime, timezone
import io
import csv
import json

from app.core.config import settings
from app.core.logging import logger
from app.data.regions import get_region_info
from app.services.analytics_service import analytics_service
from app.services.sst_service import sst_service
from app.services.mhw_detection_service import mhw_detection_service
from app.schemas.report import ReportConfig, ReportResponse
from app.schemas.heatwave import DetectionParams


class ReportService:
    """Manages creation, narrative compilation, and export of oceanographic MHW reports."""

    def generate_report(self, config: ReportConfig) -> ReportResponse:
        """Generates a structured research report based on user configuration."""
        region = get_region_info(config.region)
        report_id = f"REP-{region['code']}-{datetime.now().strftime('%Y%m%d%H%M%S')}"

        # Fetch KPIs
        metrics = analytics_service.get_overview_kpis(config.region)

        # Detect events in requested date window
        series = sst_service.get_regional_daily_series(config.region)
        det_params = DetectionParams(
            region=config.region,
            startDate=config.dateRange.start,
            endDate=config.dateRange.end,
            minDurationDays=5,
            maxGapDays=2,
        )
        det_result = mhw_detection_service.detect_events_from_series(series, det_params)
        events = det_result.events

        summary = (
            f"Marine Heatwave Diagnostic Report for {region['name']} ({region['code']}) "
            f"covering period {config.dateRange.start} to {config.dateRange.end}. "
            f"During this interval, {len(events)} discrete marine heatwave events were detected "
            f"under the Hobday et al. (2016) framework, accounting for {det_result.totalMhwDays} total "
            f"cumulative heatwave days with a peak intensity of +{det_result.maxIntensityCelsius}°C "
            f"above the 1991-2020 climatological baseline. Prepared by {config.author} ({config.institution})."
        )

        return ReportResponse(
            reportId=report_id,
            generatedAt=datetime.now(timezone.utc).isoformat(),
            summary=summary,
            metrics=metrics,
            events=events,
            downloadUrl=f"{settings.API_V1_STR}/reports/export?report_id={report_id}&format=csv",
        )

    def export_events_csv(self, events: List[Dict[str, Any]]) -> str:
        """Converts MHW events into standard CSV format."""
        output = io.StringIO()
        fieldnames = [
            "id", "name", "region", "regionCode", "startDate", "endDate",
            "isOngoing", "durationDays", "meanIntensity", "maxIntensity",
            "cumulativeIntensity", "category", "categoryMultiplier",
            "centerLat", "centerLon", "affectedAreaKm2",
        ]
        writer = csv.DictWriter(output, fieldnames=fieldnames, extrasaction="ignore")
        writer.writeheader()
        for ev in events:
            writer.writerow(ev)
        return output.getvalue()

    def export_observations_csv(self, observations: List[Dict[str, Any]]) -> str:
        """Converts daily SST observations into standard CSV format."""
        output = io.StringIO()
        fieldnames = ["date", "sst", "climatology", "threshold90", "threshold95", "anomaly", "isMhw", "category"]
        writer = csv.DictWriter(output, fieldnames=fieldnames, extrasaction="ignore")
        writer.writeheader()
        for obs in observations:
            writer.writerow(obs)
        return output.getvalue()


report_service = ReportService()

