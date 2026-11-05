# Dataset Documentation

## Purpose
Record datasets used or considered by MarineLens AI. Do not describe a dataset as integrated until it has been downloaded, inspected, and used in a reproducible workflow.

## Primary dataset: NOAA OISST v2.1
- **Provider:** NOAA National Centers for Environmental Information
- **Product:** Optimum Interpolation Sea Surface Temperature v2.1
- **Typical temporal resolution:** Daily
- **Typical spatial resolution:** 0.25 degrees
- **Historical coverage:** Begins in 1981; confirm current endpoint with provider
- **Format:** NetCDF
- **Product page:** https://www.ncei.noaa.gov/products/optimum-interpolation-sst
- **Daily AVHRR directory:** https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/

### Initial local sample
`oisst-avhrr-v02r01.19810901.nc`

A single daily file is useful for testing file access and plotting. It is not sufficient by itself for climatology, long-term analysis, or MHW event detection.

## Supplementary datasets under consideration

| Dataset | Potential role | Official source |
|---|---|---|
| Copernicus Marine | Ocean temperature and physical variables | https://data.marine.copernicus.eu/products |
| ERA5 | Atmospheric and surface climate variables | https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels |
| NOAA Coral Reef Watch | Marine heat-stress products | https://coralreefwatch.noaa.gov/ |

Check product-specific access conditions, licensing, temporal coverage, spatial resolution, and variable definitions before combining datasets.

## Dataset inventory template

| Field | Value |
|---|---|
| Dataset / provider / version | TODO |
| Source URL / download date | TODO |
| File format / variables / units | TODO |
| Temporal and spatial coverage | TODO |
| Spatial resolution | TODO |
| Missing-value convention | TODO |
| License / terms | TODO |
| Local path / checksum | TODO |

## NetCDF inspection

```bash
pip install xarray netCDF4 h5netcdf numpy pandas
```

```python
import xarray as xr

ds = xr.open_dataset("data/raw/example.nc")
print(ds)
print(ds.data_vars)
print(ds.coords)

for name in ds.data_vars:
    print(name, ds[name].attrs)
```

Confirm the actual SST variable name, dimensions, coordinates, units, and fill-value handling from file metadata.

## Data management

```text
data/
├── raw/
├── processed/
└── external/
```

Keep raw files unchanged. Store large datasets outside ordinary Git history or use an appropriate data-versioning/storage solution.
