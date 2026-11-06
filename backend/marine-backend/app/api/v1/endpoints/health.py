"""Health and System Monitoring Endpoints."""
from fastapi import APIRouter
from app.core.config import settings
from app.core.database import check_db_connection
from app.services.dataset_service import dataset_service
from app.schemas.common import (
    HealthResponse,
    DatabaseHealthResponse,
    SystemHealthResponse,
)

router = APIRouter()


@router.get("/health", response_model=HealthResponse, summary="Service Health Check")
def get_health() -> HealthResponse:
    """Returns basic API service health status."""
    return HealthResponse(
        status="healthy",
        version=settings.VERSION,
        environment=settings.ENVIRONMENT,
        service=settings.PROJECT_NAME,
    )


@router.get("/health/database", response_model=DatabaseHealthResponse, summary="Database Connectivity Check")
def get_database_health() -> DatabaseHealthResponse:
    """Checks persistent database connectivity without exposing connection secrets."""
    db_status = check_db_connection()
    return DatabaseHealthResponse(
        status=db_status.get("status", "unknown"),
        database_type=db_status.get("database_type", "unknown"),
        error=db_status.get("error"),
    )


@router.get("/health/system", response_model=SystemHealthResponse, summary="Comprehensive System Health Check")
def get_system_health() -> SystemHealthResponse:
    """Returns comprehensive health for API, database, and local dataset storage."""
    api_health = get_health()
    db_health = get_database_health()

    netcdf_files = dataset_service.discover_netcdf_files()
    storage_info = {
        "status": "ready" if len(netcdf_files) > 0 else "synthetic_ready",
        "netcdf_files_found": len(netcdf_files),
        "data_raw_dir_exists": settings.DATA_RAW_DIR.exists(),
        "data_processed_dir_exists": settings.DATA_PROCESSED_DIR.exists(),
    }

    overall_status = "operational" if db_health.status == "connected" else "degraded"

    return SystemHealthResponse(
        status=overall_status,
        api=api_health,
        database=db_health,
        dataset_storage=storage_info,
    )

