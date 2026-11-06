"""Report Generation and Export Endpoints."""
from typing import Optional
from fastapi import APIRouter, Body, Query, Response, HTTPException
from app.services.report_service import report_service
from app.services.sst_service import sst_service
from app.schemas.report import ReportConfig, ReportResponse

router = APIRouter()


@router.post(
    "/reports",
    response_model=ReportResponse,
    summary="Generate Research Report (Frontend direct contract)",
)
def generate_report(
    config: ReportConfig = Body(...),
) -> ReportResponse:
    """Generates a comprehensive scientific MHW diagnostic report matching frontend marineService.generateReport."""
    return report_service.generate_report(config)


@router.get(
    "/reports/export",
    summary="Export Data or Reports as CSV / JSON",
)
def export_data(
    report_id: Optional[str] = Query(None, description="Optional report ID"),
    format: str = Query("csv", pattern="^(csv|json)$", description="Export format: 'csv' or 'json'"),
    region: str = Query("nio", description="Region ID"),
):
    """Exports events or observations to downloadable CSV or JSON."""
    obs = sst_service.get_daily_observations(region, days=90)
    obs_dicts = [o.model_dump() for o in obs]

    if format == "csv":
        csv_content = report_service.export_observations_csv(obs_dicts)
        return Response(
            content=csv_content,
            media_type="text/csv",
            headers={
                "Content-Disposition": f"attachment; filename=marinelens_{region}_{report_id or 'export'}.csv"
            },
        )
    else:
        return {"region": region, "report_id": report_id, "data": obs_dicts}
