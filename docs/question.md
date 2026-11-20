# Understanding NetCDF (.nc) Data Format

## 1. Introduction

**NetCDF (Network Common Data Form)** is a scientific file format designed to store, manage, and exchange multidimensional data. It is widely used in climate science, meteorology, oceanography, and environmental research.

In **MarineLens AI**, NetCDF is an important data format because NOAA provides Sea Surface Temperature (SST) observations in NetCDF files.

These files allow us to work with geographical coordinates, time-based observations, and ocean temperature measurements in a structured format.

## 2. Why Does MarineLens AI Use NetCDF?

MarineLens AI uses NOAA's Optimum Interpolation Sea Surface Temperature (OISST) dataset.

NetCDF efficiently stores scientific information such as:

| Data Variable | Description |
|---|---|
| `time` | Date and time of observation |
| `lat` | Latitude (North–South geographical coordinates) |
| `lon` | Longitude (East–West geographical coordinates) |
| `sst` | Sea Surface Temperature |
| `anom` | Sea Surface Temperature anomaly |
| `err` | Estimated SST error |
| `ice` | Sea ice concentration |

*Note: The exact variables and metadata depend on the dataset and product version. Always inspect the downloaded file before processing.*

### Primary Data Source

- **Dataset:** NOAA OISST v2.1
- **Provider:** National Centers for Environmental Information (NCEI)
- **Spatial Resolution:** 0.25°
- **Temporal Resolution:** Daily
- **Historical Coverage:** 1981 onwards

Useful links:

- [NOAA OISST Official Dataset](https://www.ncei.noaa.gov/products/optimum-interpolation-sst)
- [NOAA Daily AVHRR NetCDF Files](https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/)

## 3. How Does the NetCDF Data Format Look?

A NetCDF (`.nc`) file looks different from a regular CSV or Excel file. Instead of storing information only in rows and columns, it organizes scientific observations into multidimensional arrays.

A NetCDF file generally contains:

- **Dimensions:** Define the size of each data axis.
- **Coordinates:** Identify geographical positions and observation times.
- **Variables:** Store actual scientific measurements.
- **Attributes:** Provide metadata such as units, descriptions, and missing-value information.
- **Data Arrays:** Store numerical observations.

### Example NOAA NetCDF File

Filename:

```text
oisst-avhrr-v02r01.19810901.nc
```

An illustrative dataset structure:

```text
Dimensions:
    time = 1
    lat  = 720
    lon  = 1440

Coordinates:
    time
    lat
    lon

Data variables:
    sst
    anom
    err
    ice
```

*This is an illustrative example. Actual dimensions, variables, and metadata should be verified by inspecting the downloaded file.*

## 4. How Is SST Data Stored?

NOAA SST data is organized geographically using latitude and longitude coordinates.

Each grid cell represents a geographical location with an associated sea surface temperature measurement.

### Example: Simplified SST Grid

| Latitude / Longitude | 60.00°E | 60.25°E | 60.50°E |
|---|---:|---:|---:|
| 20.00°N | 28.1°C | 28.3°C | 28.5°C |
| 19.75°N | 28.0°C | 28.2°C | 28.4°C |
| 19.50°N | 27.8°C | 28.1°C | 28.3°C |

*Note: These are illustrative SST values, not actual NOAA observations.*

Each temperature value corresponds to a specific latitude and longitude.

### Understanding the Multidimensional Structure

A NetCDF SST dataset can be understood as a three-dimensional data cube:

| Dimension | Represents |
|---|---|
| X-axis | Longitude |
| Y-axis | Latitude |
| Z-axis | Time |
| Grid values | Sea Surface Temperature |

This structure makes NetCDF particularly useful for studying geographical and temporal changes in ocean temperature.

## 5. NetCDF vs CSV vs Excel

| Feature | NetCDF | CSV | Excel |
|---|---|---|---|
| Multidimensional data | Excellent | Limited | Limited |
| Metadata support | Yes | Minimal | Limited |
| Scientific datasets | Excellent | Good for exports | Suitable for small tables |
| Large climate datasets | Excellent | Less efficient | Not ideal |
| Geographical coordinates | Native support | Requires columns | Requires columns |
| Python integration | Excellent | Excellent | Good |

**Why NetCDF?**

For MarineLens AI, NetCDF is the preferred raw data format because it preserves multidimensional scientific observations and their associated metadata.

CSV can be generated later when preparing simplified time-series data for machine learning.

## 6. Reading NetCDF Files Using Python

We use **Xarray**, a Python library designed for working with labelled multidimensional scientific datasets.

### Step 1: Install Dependencies

```bash
pip install xarray netCDF4 numpy pandas matplotlib
```

### Step 2: Open a NetCDF File

```python
import xarray as xr

file_path = (
    "datasets/raw/noaa/"
    "oisst-avhrr-v02r01.19810901.nc"
)

ds = xr.open_dataset(file_path)

print(ds)
```

### Step 3: Inspect Dataset Information

```python
# Display dataset structure
print(ds)

# Display available variables
print(ds.data_vars)

# Display dimensions
print(ds.dims)

# Display coordinates
print(ds.coords)

# Display metadata
print(ds.attrs)
```

### Step 4: Extract SST Data

```python
sst = ds["sst"]

print("Dimensions:", sst.dims)
print("Shape:", sst.shape)
print("Units:", sst.attrs.get("units"))

print(sst.values)
```

### Step 5: Inspect Geographical Coordinates

```python
latitude = ds["lat"]
longitude = ds["lon"]

print("Latitude:", latitude.values)
print("Longitude:", longitude.values)
```

### Step 6: Visualize SST Data

```python
import matplotlib.pyplot as plt

sst.isel(time=0).plot(
    cmap="coolwarm",
    figsize=(12, 5)
)

plt.title("NOAA Sea Surface Temperature")
plt.xlabel("Longitude")
plt.ylabel("Latitude")
plt.show()
```

This generates a geographical SST visualization using the temperature values stored in the NetCDF file.

## 7. Recommended Tools for Viewing NetCDF Files

### 7.1 Panoply

**Panoply** is a graphical application developed by NASA for visualizing scientific datasets.

Features:
- Open NetCDF files directly.
- Inspect variables and dimensions.
- Visualize geographical temperature data.
- Generate scientific maps and plots.
- Explore dataset metadata.

Official website: [Download Panoply](https://www.giss.nasa.gov/tools/panoply/)

### 7.2 Xarray

**Xarray** is a Python library for reading, processing, analyzing, and visualizing multidimensional scientific datasets.

Features:
- Read NetCDF files.
- Extract SST measurements.
- Filter geographical regions.
- Process time-series data.
- Prepare datasets for machine learning.

Documentation: [Xarray Official Documentation](https://docs.xarray.dev/)

## 8. How NetCDF Fits into MarineLens AI

NetCDF is the starting point of the MarineLens AI data processing pipeline.

```text
NOAA OISST Dataset
        |
        v
   NetCDF (.nc)
        |
        v
   Xarray + NumPy
        |
        v
 Data Cleaning & Preprocessing
        |
        v
 Regional SST Extraction
        |
        v
 Historical Climatology
        |
        v
 Marine Heatwave Detection
        |
        v
 Feature Engineering
        |
        v
 Machine Learning Pipeline
        |
        v
 SST Forecasting & MHW Analysis
        |
        v
 FastAPI + Next.js Dashboard
```

### Data Processing Objectives

1. Download daily NOAA SST observations.
2. Read and inspect NetCDF files using Xarray.
3. Extract SST measurements for the Arabian Sea and Bay of Bengal.
4. Handle missing values and validate temperature units.
5. Generate regional and geographical SST datasets.
6. Calculate historical climatology and percentile thresholds.
7. Identify marine heatwave events.
8. Prepare features for SST forecasting models.
9. Display results through interactive maps and dashboards.

## 9. Recommended Project Directory Structure

```text
MarineLens-AI/
│
├── datasets/
│   ├── raw/
│   │   └── noaa/
│   │       └── *.nc
│   │
│   └── processed/
│       ├── arabian_sea/
│       └── bay_of_bengal/
│
├── scripts/
│   └── download_noaa_data.py
│
├── notebooks/
│   ├── 01_data_exploration.ipynb
│   ├── 02_sst_preprocessing.ipynb
│   ├── 03_exploratory_data_analysis.ipynb
│   └── 04_sst_visualization.ipynb
│
├── artifacts/
│
└── README.md
```

## 10. Important Notes

- Preserve original NOAA NetCDF files in the `datasets/raw/noaa/` directory.
- Do not overwrite raw observations during preprocessing.
- Always verify SST units, coordinate ordering, dimensions, and missing values.
- A single daily NetCDF file is not sufficient for calculating historical climatology or detecting marine heatwave events.
- Use a sufficiently long historical dataset for climatology and percentile calculations.
- Keep raw, processed, and model-ready datasets separate.
- Regional averages are useful for initial forecasting experiments, but they remove spatial variation.

## 11. References

1. [NOAA Optimum Interpolation Sea Surface Temperature](https://www.ncei.noaa.gov/products/optimum-interpolation-sst)
2. [NOAA OISST Daily AVHRR Dataset](https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/)
3. [Xarray Documentation](https://docs.xarray.dev/)
4. [NASA Panoply](https://www.giss.nasa.gov/tools/panoply/)
5. [NetCDF Official Website](https://www.unidata.ucar.edu/software/netcdf/)

---

**MarineLens AI — Understanding ocean temperature data, one grid cell at a time.**



# NOAA & OISST Dataset Documentation

## 1. Introduction

MarineLens AI uses oceanographic and climate datasets to analyze Sea Surface Temperature (SST), identify Marine Heatwaves (MHWs), and develop future SST forecasting models.

One of the primary data sources for this project is **NOAA OISST v2.1**, a global daily sea surface temperature analysis dataset provided by the National Oceanic and Atmospheric Administration (NOAA).

This documentation explains NOAA, OISST, its data collection methodology, file structure, and how to access and process the dataset using Python.

---

## 2. What is NOAA?

**NOAA stands for National Oceanic and Atmospheric Administration.**

It is a scientific and regulatory agency of the United States Department of Commerce that monitors and studies the Earth's atmosphere, oceans, weather, climate, and marine ecosystems.

NOAA provides scientific datasets and research resources used in:

- Weather forecasting
- Climate monitoring
- Oceanographic research
- Sea surface temperature analysis
- Marine ecosystem monitoring
- Natural hazard analysis
- Climate change research

### NOAA's Role in MarineLens AI

NOAA provides historical and daily ocean temperature datasets that help MarineLens AI understand ocean temperature patterns and identify unusual warming events.

**Official Website:** https://www.noaa.gov/

**NOAA Data Portal:** https://www.ncei.noaa.gov/

---

## 3. What is OISST?

**OISST stands for Optimum Interpolation Sea Surface Temperature.**

It is a global sea surface temperature analysis dataset developed and distributed by NOAA.

OISST combines satellite-derived observations with in-situ measurements, including ship and buoy observations, to create a consistent gridded representation of sea surface temperature.

The dataset provides daily SST information across the global ocean.

### Key Characteristics of NOAA OISST v2.1

| Parameter | Description |
|---|---|
| Dataset Name | NOAA Optimum Interpolation Sea Surface Temperature |
| Version | v2.1 |
| Provider | NOAA / NCEI |
| Spatial Coverage | Global oceans |
| Spatial Resolution | 0.25° × 0.25° |
| Temporal Resolution | Daily |
| Historical Coverage | 1981 onwards |
| Data Format | NetCDF (.nc) |
| Primary Variable | Sea Surface Temperature (`sst`) |
| Observation Sources | Satellite and in-situ observations |

**Important:** OISST is a gridded observational analysis product. It is not a future weather or ocean forecasting model.

---

## 4. How Does OISST Work?

OISST uses an optimum interpolation methodology to combine available sea surface temperature observations into a consistent geographical grid.

### Simplified Data Processing Workflow

```text
Satellite Observations
          |
          |
Ship and Buoy Measurements
          |
          v
   Quality Control
          |
          v
  Optimum Interpolation
          |
          v
  Global SST Analysis
          |
          v
  Daily 0.25° Grid
          |
          v
   NetCDF Data Files
```

### Understanding the Process

1. **Satellite Observations:** Satellite instruments provide sea surface temperature information over large ocean areas.
2. **In-situ Measurements:** Ships and ocean buoys provide additional temperature observations.
3. **Quality Control:** Observations are processed to identify and address unreliable measurements.
4. **Optimum Interpolation:** Available observations are combined using spatial interpolation techniques.
5. **Gridded Analysis:** A consistent global SST field is produced.
6. **Data Distribution:** Daily SST analysis is distributed in scientific data formats such as NetCDF.

This process helps provide spatially complete daily SST analyses, including areas without direct observations.

---

## 5. Understanding 0.25° Spatial Resolution

OISST v2.1 provides SST data at a spatial resolution of 0.25 degrees in latitude and longitude.

The global ocean is represented using geographical grid cells.

Each grid cell contains an SST estimate for a particular observation date.

### Example of a Geographical SST Grid

| Latitude / Longitude | 60.00°E | 60.25°E | 60.50°E |
|---|---:|---:|---:|
| 20.00°N | 28.1°C | 28.3°C | 28.5°C |
| 19.75°N | 28.0°C | 28.2°C | 28.4°C |
| 19.50°N | 27.8°C | 28.1°C | 28.3°C |

*Note: These are illustrative values, not actual NOAA measurements.*

A 0.25° grid cell represents approximately 27–28 km in the north–south direction. Its east–west distance varies with latitude.

### Why Is This Important?

This spatial resolution allows MarineLens AI to:

- Analyze regional ocean temperature patterns.
- Compare SST across geographical locations.
- Identify warming patterns.
- Generate geographical SST visualizations.
- Support spatial Marine Heatwave analysis.

---

## 6. NOAA OISST Data Variables

The NetCDF files contain scientific variables, coordinates, dimensions, and metadata.

Common variables include:

| Variable | Description |
|---|---|
| `sst` | Sea Surface Temperature |
| `anom` | Sea Surface Temperature anomaly |
| `err` | Estimated SST error |
| `ice` | Sea ice concentration |
| `time` | Observation date |
| `lat` | Latitude coordinates |
| `lon` | Longitude coordinates |

*The exact variables depend on the particular OISST product and file. Inspect the NetCDF metadata before assuming that a variable is available.*

### Understanding Important Variables

**1. SST (`sst`)**

Represents sea surface temperature at each geographical grid location.

**2. SST Anomaly (`anom`)**

Represents the difference between the analyzed SST and its corresponding climatological value.

A positive anomaly indicates warmer-than-reference conditions, while a negative anomaly indicates cooler-than-reference conditions.

**3. Estimated Error (`err`)**

Provides information about the estimated uncertainty associated with the SST analysis.

**4. Sea Ice Concentration (`ice`)**

Represents sea ice concentration information associated with the dataset.

---

## 7. Where to Download NOAA OISST Data

The official NOAA NCEI portal provides access to OISST datasets.

### Official Resources

| Resource | Link |
|---|---|
| NOAA Official Website | https://www.noaa.gov/ |
| NOAA NCEI | https://www.ncei.noaa.gov/ |
| OISST Dataset Information | https://www.ncei.noaa.gov/products/optimum-interpolation-sst |
| OISST v2.1 Daily AVHRR Data | https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/ |

### Example NetCDF Filename

```text
oisst-avhrr-v02r01.19810901.nc
```

Filename components:

| Component | Meaning |
|---|---|
| `oisst` | Optimum Interpolation Sea Surface Temperature |
| `avhrr` | Advanced Very High Resolution Radiometer product |
| `v02r01` | Version 2, revision 1 |
| `19810901` | Observation date: 1 September 1981 |
| `.nc` | NetCDF file format |

This is an example of a historical daily data file.

---

## 8. Understanding the NetCDF File Structure

NOAA OISST files are distributed in NetCDF format.

NetCDF (Network Common Data Form) is a scientific file format used to store multidimensional observations and metadata.

### Example Dataset Structure

```text
oisst-avhrr-v02r01.19810901.nc

Dimensions:
    time = 1
    lat  = 720
    lon  = 1440

Coordinates:
    time
    lat
    lon

Data Variables:
    sst
    anom
    err
    ice
```

*This is an illustrative structure. Verify actual dimensions and variables from the downloaded file.*

### Multidimensional Data Representation

OISST data can be understood as a geographical temperature grid that changes over time.

| Dimension | Description |
|---|---|
| X-axis | Longitude |
| Y-axis | Latitude |
| Time | Observation date |
| Grid values | SST measurements or estimates |

This structure makes NetCDF suitable for large-scale oceanographic and climate analysis.

---

## 9. Accessing NOAA OISST Using Python

MarineLens AI uses Python libraries such as Xarray, NumPy, Pandas, and Matplotlib to process oceanographic datasets.

### Step 1: Install Dependencies

```bash
pip install xarray netCDF4 numpy pandas matplotlib
```

### Step 2: Open a NetCDF File

```python
import xarray as xr

file_path = (
    "datasets/raw/noaa/"
    "oisst-avhrr-v02r01.19810901.nc"
)

ds = xr.open_dataset(file_path)

print(ds)
```

### Step 3: Inspect Dataset Variables

```python
print("Dimensions:")
print(ds.dims)

print("\nCoordinates:")
print(ds.coords)

print("\nData Variables:")
print(ds.data_vars)

print("\nMetadata:")
print(ds.attrs)
```

### Step 4: Extract Sea Surface Temperature

```python
sst = ds["sst"]

print("SST Dimensions:", sst.dims)
print("SST Shape:", sst.shape)
print("SST Units:", sst.attrs.get("units"))

print(sst.values)
```

### Step 5: Extract Latitude and Longitude

```python
latitude = ds["lat"]
longitude = ds["lon"]

print("Latitude:")
print(latitude.values)

print("Longitude:")
print(longitude.values)
```

### Step 6: Visualize SST Data

```python
import matplotlib.pyplot as plt

sst.isel(time=0).plot(
    cmap="coolwarm",
    figsize=(12, 5)
)

plt.title("NOAA OISST - Sea Surface Temperature")
plt.xlabel("Longitude")
plt.ylabel("Latitude")
plt.show()
```

This produces a geographical visualization of SST values stored in the NetCDF file.

---

## 10. MarineLens AI Study Regions

MarineLens AI initially focuses on two important ocean regions in the North Indian Ocean.

### Arabian Sea

| Parameter | Value |
|---|---|
| Region | Arabian Sea |
| Latitude Range | 5°N to 25°N |
| Longitude Range | 50°E to 80°E |
| Primary Analysis | SST patterns and Marine Heatwaves |

### Bay of Bengal

| Parameter | Value |
|---|---|
| Region | Bay of Bengal |
| Latitude Range | 5°N to 25°N |
| Longitude Range | 80°E to 100°E |
| Primary Analysis | SST patterns and Marine Heatwaves |

These are initial study-region bounding boxes. The exact ocean mask should exclude land grid cells and be validated against the dataset coordinates.

---

## 11. Why OISST Is Important for MarineLens AI

OISST provides the historical and daily SST analysis required for several important project modules.

### 1. Historical SST Analysis

Analyze long-term ocean temperature patterns and identify seasonal changes.

### 2. SST Climatology

Calculate historical daily climatological temperature baselines.

### 3. Marine Heatwave Detection

Use the historical temperature baseline to calculate seasonally varying percentile thresholds and identify marine heatwave events.

### 4. SST Anomaly Analysis

Study how current or historical SST differs from the climatological reference.

### 5. Machine Learning

Prepare historical SST observations and engineered features for future temperature forecasting.

### 6. Geographical Visualization

Generate temperature maps and spatial analysis for the Arabian Sea and Bay of Bengal.

---

## 12. OISST Integration in MarineLens AI

The following workflow describes the intended data-processing architecture.

```text
             NOAA NCEI
                 |
                 v
          NOAA OISST v2.1
                 |
                 v
           NetCDF (.nc)
                 |
                 v
         Automated Ingestion
                 |
                 v
       Xarray Data Processing
                 |
                 v
         SST Preprocessing
                 |
                 v
        Regional Data Extraction
                 |
          +------+------+
          |             |
          v             v
      Arabian Sea   Bay of Bengal
          |             |
          +------+------+
                 |
                 v
       Historical SST Analysis
                 |
          +------+------+
          |             |
          v             v
      Climatology   SST Anomaly
          |             |
          +------+------+
                 |
                 v
       Marine Heatwave Detection
                 |
                 v
        Feature Engineering
                 |
                 v
        ML Model Training
                 |
                 v
        Future SST Forecast
                 |
                 v
          FastAPI Backend
                 |
                 v
        Next.js Dashboard
```

*This is the planned architecture; individual components should be marked implemented only after development and testing.*

---

## 13. Important Scientific Considerations

- OISST is a gridded observational analysis, not a direct measurement from a sensor at every grid cell.
- Daily data availability does not mean instantaneous real-time observations.
- Always inspect dataset metadata and verify temperature units before calculations.
- Preserve original NetCDF files in the raw-data directory.
- Keep raw, processed, and model-ready datasets separate.
- A single daily file is not sufficient to calculate long-term climatology or identify historical MHW events.
- Use a sufficiently long historical baseline for percentile calculations.
- Marine Heatwave detection and SST forecasting are separate analytical tasks.
- Regional averages simplify the data but remove spatial variation.
- Validate model forecasts against observations that were not used during training.

---

## 14. References

1. [NOAA - National Oceanic and Atmospheric Administration](https://www.noaa.gov/)
2. [NOAA National Centers for Environmental Information](https://www.ncei.noaa.gov/)
3. [NOAA Optimum Interpolation Sea Surface Temperature](https://www.ncei.noaa.gov/products/optimum-interpolation-sst)
4. [NOAA OISST v2.1 Daily AVHRR Data](https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/)
5. [Xarray Documentation](https://docs.xarray.dev/)
6. [NetCDF Official Website](https://www.unidata.ucar.edu/software/netcdf/)
7. [Hobday et al. (2016) - A hierarchical approach to defining marine heatwaves](https://doi.org/10.1016/j.pocean.2015.12.014)

---

## About MarineLens AI

**MarineLens AI** is a marine intelligence and forecasting project focused on understanding sea surface temperature variations, detecting marine heatwaves, and developing predictive insights for the North Indian Ocean.

**Primary Data Source:** NOAA OISST v2.1  
**Study Regions:** Arabian Sea and Bay of Bengal  
**Core Research Areas:** Oceanographic Data Analysis, Marine Heatwave Detection, SST Forecasting, and Machine Learning.

---

*MarineLens AI — Turning ocean temperature data into actionable marine intelligence.*




