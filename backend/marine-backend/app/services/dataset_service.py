"""Dataset management, NetCDF discovery, loading, and spatial filtering.
Primary dataset: NOAA Optimum Interpolation Sea Surface Temperature (OISST) v2.1.
"""
from pathlib import Path
from typing import Dict, Any, List, Optional, Tuple
from datetime import datetime, timezone
import numpy as np
import pandas as pd
import xarray as xr

from app.core.config import settings
from app.core.logging import logger
from app.data.regions import OCEAN_REGIONS, get_region_info
from app.schemas.dataset import DataSourceItem, DatasetValidationResponse


# Official data sources catalog matching frontend src/constants/sources.ts
OFFICIAL_DATA_SOURCES: List[Dict[str, Any]] = [
    {
        "id": "noaa-oisst-v21",
        "name": "NOAA Daily Optimum Interpolation SST (OISST) v2.1",
        "provider": "NOAA / NCEI",
        "variable": "Sea Surface Temperature (SST)",
        "spatialResolution": "0.25° × 0.25° grid (~27 km)",
        "temporalResolution": "Daily",
        "dateCoverage": "1981-09-01 to Present",
        "lastUpdate": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "status": "Operational",
        "latencyHours": 24,
        "accessMethod": "HTTPS / NetCDF-4 / OPeNDAP",
        "url": "https://www.ncei.noaa.gov/products/optimum-interpolation-sst",
        "citation": "Huang et al. (2021) Journal of Climate, 34(8), 2923-2939",
        "license": "Open Data (U.S. Public Domain)",
    },
    {
        "id": "copernicus-cmems",
        "name": "Copernicus Marine Global Ocean Physics Analysis (GLORYS12V1)",
        "provider": "E.U. Copernicus Marine Service (CMEMS)",
        "variable": "3D Sea Water Potential Temperature & Salinity",
        "spatialResolution": "0.083° × 0.083° (~9 km), 50 depth levels",
        "temporalResolution": "Daily",
        "dateCoverage": "1993-01-01 to 2024-12-31",
        "lastUpdate": "2025-01-15",
        "status": "Operational",
        "latencyHours": 48,
        "accessMethod": "Copernicus Marine Toolbox / NetCDF",
        "url": "https://marine.copernicus.eu",
        "citation": "Fernandez et al. (2019) Copernicus Marine Service Quality Information Document",
        "license": "Copernicus Open Access Licence",
    },
    {
        "id": "noaa-crw-dhw",
        "name": "NOAA Coral Reef Watch 5km Daily Bleaching Heat Stress",
        "provider": "NOAA / Coral Reef Watch (CRW)",
        "variable": "Degree Heating Weeks (DHW) & Bleaching Alert Area",
        "spatialResolution": "0.05° × 0.05° (~5 km)",
        "temporalResolution": "Daily",
        "dateCoverage": "1985-01-01 to Present",
        "lastUpdate": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "status": "Operational",
        "latencyHours": 12,
        "accessMethod": "ERDDAP / NetCDF",
        "url": "https://coralreefwatch.noaa.gov",
        "citation": "Skirving et al. (2019) Remote Sensing, 11(11), 1362",
        "license": "U.S. Government Public Access",
    },
    {
        "id": "era5-surface",
        "name": "ERA5 Atmospheric Reanalysis Single Levels",
        "provider": "ECMWF / Copernicus Climate Change Service",
        "variable": "10m Wind Velocity, Latent/Sensible Heat Fluxes, Solar Radiation",
        "spatialResolution": "0.25° × 0.25° (~31 km)",
        "temporalResolution": "Hourly / Daily Aggregated",
        "dateCoverage": "1940-01-01 to Present",
        "lastUpdate": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "status": "Operational",
        "latencyHours": 120,
        "accessMethod": "CDS API / GRIB / NetCDF",
        "url": "https://cds.climate.copernicus.eu",
        "citation": "Hersbach et al. (2020) Quarterly Journal of the Royal Meteorological Society",
        "license": "Creative Commons Attribution 4.0",
    },
]


class DatasetService:
    """Handles discovery, NetCDF extraction, spatial slicing, and data source catalog."""

    def __init__(self):
        self.raw_dir = settings.DATA_RAW_DIR
        self.processed_dir = settings.DATA_PROCESSED_DIR

    def get_data_sources(self) -> List[DataSourceItem]:
        """Returns the catalog of configured oceanographic data sources."""
        return [DataSourceItem(**source) for source in OFFICIAL_DATA_SOURCES]

    def discover_netcdf_files(self) -> List[Path]:
        """Scans raw and processed data directories for NetCDF (.nc) files."""
        files = []
        for directory in [self.raw_dir, self.processed_dir]:
            if directory.exists():
                files.extend(list(directory.glob("*.nc")))
        return files

    def validate_netcdf_file(self, file_path: Path) -> DatasetValidationResponse:
        """Validates NetCDF file dimensions, coordinates, calendar, and variables using Xarray."""
        if not file_path.exists():
            return DatasetValidationResponse(
                is_valid=False,
                file_path=str(file_path),
                dimensions={},
                coordinates=[],
                variables=[],
                errors=[f"File not found: {file_path}"],
            )

        try:
            with xr.open_dataset(file_path) as ds:
                dimensions = {dim: int(size) for dim, size in ds.sizes.items()}
                coordinates = list(ds.coords.keys())
                variables = list(ds.data_vars.keys())

                time_coverage = None
                if "time" in ds.coords and len(ds["time"]) > 0:
                    start_val = str(ds["time"].values[0])
                    end_val = str(ds["time"].values[-1])
                    time_coverage = {"start": start_val, "end": end_val}

                calendar = None
                if "time" in ds.coords and hasattr(ds["time"], "dt"):
                    calendar = getattr(ds["time"].dt, "calendar", "standard")

                errors = []
                if "sst" not in variables and "anom" not in variables:
                    errors.append("Dataset does not contain 'sst' or 'anom' data variable.")

                return DatasetValidationResponse(
                    is_valid=len(errors) == 0,
                    file_path=str(file_path),
                    dimensions=dimensions,
                    coordinates=coordinates,
                    variables=variables,
                    calendar=calendar,
                    time_coverage=time_coverage,
                    errors=errors,
                )
        except Exception as exc:
            logger.error(f"Failed to inspect NetCDF file {file_path}: {exc}")
            return DatasetValidationResponse(
                is_valid=False,
                file_path=str(file_path),
                dimensions={},
                coordinates=[],
                variables=[],
                errors=[str(exc)],
            )

    def generate_synthetic_benchmark_dataset(
        self,
        target_path: Optional[Path] = None,
        start_year: int = 1982,
        end_year: int = 2024,
    ) -> Path:
        """Generates a deterministic, reproducible synthetic NetCDF dataset for the North Indian Ocean basin.

        Used for automated testing, offline demonstration, and algorithmic benchmarking when
        massive multi-gigabyte raw NOAA files are not stored locally in git.
        """
        output_file = target_path or (self.processed_dir / "nio_oisst_benchmark.nc")
        if output_file.exists():
            return output_file

        logger.info(f"Generating synthetic benchmark NetCDF dataset at {output_file}...")

        # Temporal grid: Daily resolution
        dates = pd.date_range(f"{start_year}-01-01", f"{end_year}-12-31", freq="D")
        n_days = len(dates)

        # Spatial grid: 2.0 degree coarse resolution for compact benchmark storage (~5MB)
        # Lat: 0°N to 26°N; Lon: 45°E to 98°E
        lats = np.arange(0.0, 27.0, 2.0)
        lons = np.arange(46.0, 99.0, 2.0)

        # Base tropical ocean seasonal cycle: ~28.5°C mean, 2.5°C seasonal amplitude
        # Day of year harmonic: peak in May/June, dip in January
        day_of_year = dates.dayofyear.values[:, None, None]
        seasonal_cycle = 28.5 + 2.2 * np.sin(2 * np.pi * (day_of_year - 80) / 365.25)

        # Spatial gradient: slightly cooler near northern Arabian Sea winter upwelling
        lat_grid, lon_grid = np.meshgrid(lats, lons, indexing="ij")
        lat_effect = -0.05 * (lat_grid[None, :, :] - 14.0)

        # Deterministic pseudo-random variability (AR-1 style red noise)
        np.random.seed(42)
        white_noise = np.random.normal(0, 0.35, size=(n_days, len(lats), len(lons)))
        red_noise = np.zeros_like(white_noise)
        red_noise[0] = white_noise[0]
        for t in range(1, n_days):
            red_noise[t] = 0.82 * red_noise[t - 1] + 0.57 * white_noise[t]

        # Inject known historical Marine Heatwave anomalies (e.g. 1998, 2010, 2015, 2016, 2020, 2023, 2024)
        mhw_injection = np.zeros((n_days, len(lats), len(lons)))
        for year in [1998, 2010, 2016, 2020, 2024]:
            mask = (dates.year == year) & (dates.month >= 4) & (dates.month <= 6)
            mhw_injection[mask, :, :] += 1.8

        sst_values = seasonal_cycle + lat_effect + red_noise + mhw_injection
        sst_values = np.round(sst_values, 2)

        ds = xr.Dataset(
            data_vars={
                "sst": (["time", "lat", "lon"], sst_values, {
                    "long_name": "Daily Sea Surface Temperature",
                    "units": "degC",
                    "valid_min": -2.0,
                    "valid_max": 40.0,
                }),
            },
            coords={
                "time": dates,
                "lat": (["lat"], lats, {"units": "degrees_north", "standard_name": "latitude"}),
                "lon": (["lon"], lons, {"units": "degrees_east", "standard_name": "longitude"}),
            },
            attrs={
                "title": "MarineLens AI Synthetic Benchmark OISST v2.1",
                "institution": "Oceanographic AI Research Initiative",
                "source": "NOAA OISST v2.1 Benchmark Simulation",
                "references": "https://www.ncei.noaa.gov/products/optimum-interpolation-sst",
                "comment": "Reproducible benchmark dataset for unit testing and local development",
            },
        )

        output_file.parent.mkdir(parents=True, exist_ok=True)
        ds.to_netcdf(output_file, engine="netcdf4")
        logger.info(f"Synthetic benchmark dataset created successfully at {output_file}.")
        return output_file

    def slice_region_from_dataset(
        self,
        file_path: Path,
        region_id: str,
        start_date: Optional[str] = None,
        end_date: Optional[str] = None,
    ) -> xr.Dataset:
        """Loads and spatially/temporally slices an Xarray NetCDF dataset for a target region."""
        region = get_region_info(region_id)
        lat_min, lat_max = region["lat_min"], region["lat_max"]
        lon_min, lon_max = region["lon_min"], region["lon_max"]

        ds = xr.open_dataset(file_path)

        # Slice latitude (confirm ascending vs descending order)
        if ds.lat[0] > ds.lat[-1]:
            ds_sub = ds.sel(lat=slice(lat_max, lat_min), lon=slice(lon_min, lon_max))
        else:
            ds_sub = ds.sel(lat=slice(lat_min, lat_max), lon=slice(lon_min, lon_max))

        if start_date or end_date:
            ds_sub = ds_sub.sel(time=slice(start_date, end_date))

        return ds_sub


dataset_service = DatasetService()

