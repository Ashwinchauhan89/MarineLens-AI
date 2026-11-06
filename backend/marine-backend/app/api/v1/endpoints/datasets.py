"""Dataset and Data Sources Endpoints."""
from typing import List, Dict, Any
from pathlib import Path
from fastapi import APIRouter, Query, HTTPException
from app.services.dataset_service import dataset_service
from app.schemas.dataset import DataSourceItem, DatasetValidationResponse

router = APIRouter()


@router.get(
    "/data-sources",
    response_model=List[DataSourceItem],
    summary="List Data Sources (Frontend direct contract)",
)
def get_data_sources() -> List[DataSourceItem]:
    """Returns official data sources catalog directly compatible with frontend marineService.getDataSources."""
    return dataset_service.get_data_sources()


@router.get(
    "/datasets",
    response_model=List[DataSourceItem],
    summary="List Registered Datasets",
)
def list_datasets() -> List[DataSourceItem]:
    """Alias for listing registered oceanographic datasets."""
    return dataset_service.get_data_sources()


@router.get(
    "/datasets/status",
    summary="Dataset Processing and Storage Status",
)
def get_dataset_status() -> Dict[str, Any]:
    """Returns the discovery and processing status of local NetCDF datasets."""
    files = dataset_service.discover_netcdf_files()
    return {
        "status": "ready" if len(files) > 0 else "synthetic_ready",
        "netcdf_files": [str(f) for f in files],
        "primary_dataset": "NOAA OISST v2.1",
        "regions_supported": ["Northern Indian Ocean (NIO)", "Arabian Sea (AS)", "Bay of Bengal (BoB)"],
    }


@router.post(
    "/datasets/validate",
    response_model=DatasetValidationResponse,
    summary="Validate NetCDF Dataset File",
)
def validate_dataset(file_path: str = Query(..., description="Path to NetCDF file")) -> DatasetValidationResponse:
    """Inspects a NetCDF file coordinates, variables, and dimensions."""
    path = Path(file_path)
    return dataset_service.validate_netcdf_file(path)

