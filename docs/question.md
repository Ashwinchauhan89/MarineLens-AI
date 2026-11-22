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


# NOAA & OISST v2.1 — Dataset Documentation

<p align="center">
  <strong>MarineLens AI | Ocean Data Research & Analysis</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Data%20Provider-NOAA-blue" />
  <img src="https://img.shields.io/badge/Dataset-OISST%20v2.1-0A7EA4" />
  <img src="https://img.shields.io/badge/Resolution-0.25%C2%B0-green" />
  <img src="https://img.shields.io/badge/Frequency-Daily-orange" />
  <img src="https://img.shields.io/badge/Format-NetCDF-purple" />
</p>

## 1. Overview

**NOAA OISST (Optimum Interpolation Sea Surface Temperature)** is a global daily sea surface temperature dataset provided by the National Oceanic and Atmospheric Administration (NOAA).

MarineLens AI uses NOAA OISST v2.1 as a primary data source for studying ocean temperature variations, detecting Marine Heatwaves (MHWs), analyzing historical warming patterns, and developing SST forecasting models.

The dataset combines observations from multiple platforms, including satellites, ships, buoys, and Argo floats, to produce a consistent global gridded SST analysis.

### Project Objectives

- Analyze historical Sea Surface Temperature (SST).
- Study ocean warming patterns.
- Calculate SST anomalies and climatology.
- Detect Marine Heatwave events.
- Develop machine learning-based SST forecasting.
- Visualize ocean temperature patterns geographically.

---

## 2. What is NOAA?

**NOAA stands for National Oceanic and Atmospheric Administration.**

NOAA is a scientific agency of the United States Department of Commerce responsible for monitoring and studying oceans, weather, atmosphere, and climate.

### NOAA Research Areas

- Oceanography
- Climate monitoring
- Weather forecasting
- Marine ecosystems
- Satellite observations
- Environmental research

### NOAA's Role in MarineLens AI

NOAA provides the oceanographic datasets required for historical SST analysis and marine heatwave research.

**Official Website:** https://www.noaa.gov/

**Data Portal:** https://www.ncei.noaa.gov/

---

## 3. What is OISST?

**OISST stands for Optimum Interpolation Sea Surface Temperature.**

It is a global gridded ocean temperature analysis dataset that combines observations from different platforms.

Instead of depending on a single measurement source, OISST uses satellite and in-situ observations to generate spatially complete daily SST maps.

### OISST Data Collection Diagram

```mermaid
flowchart TD
    A["Satellite Observations"]
    B["Ship Measurements"]
    C["Ocean Buoys"]
    D["Argo Floats"]

    A --> E["Observation Processing"]
    B --> E
    C --> E
    D --> E

    E --> F["Quality Control"]
    F --> G["Bias Correction"]
    G --> H["Optimum Interpolation"]
    H --> I["Global SST Analysis"]
    I --> J["Daily 0.25° Grid"]
    J --> K["NetCDF Dataset"]
```

### How It Works

1. **Satellite Observations:** Collect SST information across large ocean areas.
2. **Ship Measurements:** Provide additional temperature observations.
3. **Ocean Buoys:** Supply in-situ ocean temperature measurements.
4. **Argo Floats:** Provide additional ocean temperature observations.
5. **Quality Control:** Identify and address unreliable measurements.
6. **Bias Correction:** Reduce systematic differences between measurement platforms.
7. **Optimum Interpolation:** Combine observations and estimate temperatures in areas without direct observations.
8. **Global SST Analysis:** Produce a consistent daily geographical temperature grid.

---

## 4. NOAA OISST v2.1 — Dataset Specifications

| Parameter | Description |
|---|---|
| Dataset | NOAA Optimum Interpolation Sea Surface Temperature |
| Version | v2.1 |
| Provider | NOAA / NCEI |
| Historical Coverage | September 1, 1981 onwards |
| Update Frequency | Daily |
| Spatial Resolution | 0.25° × 0.25° |
| Spatial Coverage | Global |
| File Format | NetCDF4 |
| Primary Variable | `sst` |
| Data Type | Gridded climate data |

### Version History

- OISST v2.1 replaced v2 on April 1, 2020.
- Version 2 production stopped on April 26, 2020.
- Version 2.1 includes significant quality improvements for data from January 1, 2016 onward.
- For September 1981 through December 2015, SST and SST anomaly data are the same as v2, with NetCDF4 format and updated metadata in v2.1.

### Improvements in Version 2.1

- Increased use of buoy observations.
- Addition of Argo float observations.
- Updated satellite inputs, including Metop-A and Metop-B.
- Improved ship-buoy SST correction methods.
- Revised sea-ice-concentration to SST conversion methodology.

Reference: [Huang et al. (2021)](https://journals.ametsoc.org/view/journals/clim/34/8/JCLI-D-20-0166.1.xml)

---

## 5. Understanding 0.25° Spatial Resolution

OISST divides the global ocean into geographical grid cells.

Each grid cell represents a location with an associated sea surface temperature value.

### Example SST Grid

| Latitude / Longitude | 60.00°E | 60.25°E | 60.50°E |
|---|---:|---:|---:|
| 20.00°N | 28.1°C | 28.3°C | 28.5°C |
| 19.75°N | 28.0°C | 28.2°C | 28.4°C |
| 19.50°N | 27.8°C | 28.1°C | 28.3°C |

*Illustrative values only; not actual NOAA observations.*

### Geographical Grid Representation

```mermaid
flowchart TB
    A["Global Ocean"]
    A --> B["Latitude and Longitude Grid"]
    B --> C["0.25° × 0.25° Grid Cells"]
    C --> D["SST Value at Each Grid Cell"]
    D --> E["Geographical SST Map"]
```

**Why is this important?**

This resolution allows MarineLens AI to analyze temperature differences across geographical locations rather than relying only on regional averages.

---

## 6. OISST Data Variables

The dataset provides multiple scientific variables and associated metadata.

| Variable | Description | Application |
|---|---|---|
| `sst` | Sea Surface Temperature | Ocean temperature analysis |
| `anom` | SST anomaly | Unusual warming analysis |
| `err` | Estimated SST error | Data quality assessment |
| `ice` | Sea ice concentration | Sea ice analysis |
| `time` | Observation date | Time-series analysis |
| `lat` | Latitude | Geographical positioning |
| `lon` | Longitude | Geographical positioning |

*Variable availability and naming should be verified in each downloaded file.*

### 6.1 Sea Surface Temperature (SST)

SST represents the temperature of the ocean surface.

It is the primary variable used in MarineLens AI.

### 6.2 SST Anomaly

SST anomaly represents the difference between analyzed SST and the corresponding climatological reference.

\[
SST_{anomaly}=SST_{observed}-SST_{climatology}
\]

Example:

| Parameter | Temperature |
|---|---:|
| Reference SST | 28°C |
| Observed SST | 30°C |
| SST Anomaly | +2°C |

A positive anomaly indicates warmer-than-reference conditions.

**Important:** A positive anomaly alone does not establish a Marine Heatwave.

### 6.3 Estimated SST Error

The error field provides an estimate of uncertainty associated with the analyzed SST values.

It can help researchers evaluate data quality and decide whether to exclude or down-weight uncertain observations.

### 6.4 Sea Ice Concentration

The sea ice concentration information is used in the marginal ice zone, where direct SST observations may be limited.

NOAA uses a seven-day median of daily sea ice concentration as a basis for proxy SSTs in these areas.

---

## 7. What is a Climate Data Record (CDR)?

OISST is part of NOAA's Climate Data Record program.

A **Climate Data Record** is a long-term, scientifically consistent dataset designed to study climate variability and changes over time.

It supports research into:

- Long-term ocean warming.
- Climate variability.
- Historical temperature changes.
- Oceanographic trends.
- Climate indicators.

### Relevance to MarineLens AI

Historical OISST data from 1981 onwards provides the foundation for studying long-term SST patterns and calculating climatological thresholds.

Official resource: [OISST Climate Data Record](https://www.ncei.noaa.gov/products/climate-data-records/sea-surface-temperature-optimum-interpolation)

---

## 8. Dataset Download Resources

NOAA NCEI provides access to the OISST v2.1 dataset.

| Resource | Link |
|---|---|
| NOAA Official Website | https://www.noaa.gov/ |
| NOAA NCEI | https://www.ncei.noaa.gov/ |
| OISST Product Information | https://www.ncei.noaa.gov/products/optimum-interpolation-sst |
| Daily AVHRR NetCDF Files | https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/ |
| OISST CDR | https://www.ncei.noaa.gov/products/climate-data-records/sea-surface-temperature-optimum-interpolation |

### Example NetCDF Filename

```text
oisst-avhrr-v02r01.19810901.nc
```

Filename breakdown:

| Component | Meaning |
|---|---|
| `oisst` | Optimum Interpolation Sea Surface Temperature |
| `avhrr` | Advanced Very High Resolution Radiometer product |
| `v02r01` | Version 2, revision 1 |
| `19810901` | September 1, 1981 |
| `.nc` | NetCDF file extension |

**Note:** The AVHRR-only daily files are provided in NetCDF format. NOAA notes that these NetCDF files should be accessed using HTTP tools such as `wget` or `curl`, rather than FTP.

---

## 9. Understanding NetCDF (.nc) Files

NetCDF stands for **Network Common Data Form**.

It is a scientific data format designed to store multidimensional data and metadata.

OISST uses NetCDF4 files to organize daily ocean temperature information.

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

*This is an illustrative structure. Actual dimensions and variables should be verified by inspecting the downloaded file.*

### NetCDF Multidimensional Data

```mermaid
flowchart TD
    A["NetCDF File"]
    A --> B["Dimensions"]
    A --> C["Coordinates"]
    A --> D["Data Variables"]
    A --> E["Metadata"]

    B --> F["Time, Latitude, Longitude"]
    C --> G["Observation Dates and Locations"]
    D --> H["SST, Anomaly, Error, Ice"]
    E --> I["Units, Descriptions, Attributes"]
```

### Why NetCDF?

- Efficiently stores large scientific datasets.
- Supports multidimensional arrays.
- Preserves geographical coordinates.
- Stores metadata alongside observations.
- Works with Python scientific libraries.

---

## 10. Accessing NOAA OISST Using Python

MarineLens AI uses Python libraries such as Xarray, NumPy, Pandas, and Matplotlib.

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
print("Dimensions:")
print(ds.dims)

print("\nCoordinates:")
print(ds.coords)

print("\nData Variables:")
print(ds.data_vars)

print("\nGlobal Metadata:")
print(ds.attrs)
```

### Step 4: Extract SST

```python
sst = ds["sst"]

print("SST Dimensions:", sst.dims)
print("SST Shape:", sst.shape)
print("SST Units:", sst.attrs.get("units"))

print(sst.values)
```

### Step 5: Inspect Latitude and Longitude

```python
latitude = ds["lat"]
longitude = ds["lon"]

print("Latitude:", latitude.values)
print("Longitude:", longitude.values)
```

### Step 6: Visualize SST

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

### Step 7: Close the Dataset

```python
ds.close()
```

---

## 11. MarineLens AI Study Regions

The initial study area focuses on two major regions of the North Indian Ocean.

### Arabian Sea

| Parameter | Value |
|---|---|
| Region | Arabian Sea |
| Latitude | 5°N – 25°N |
| Longitude | 50°E – 80°E |

### Bay of Bengal

| Parameter | Value |
|---|---|
| Region | Bay of Bengal |
| Latitude | 5°N – 25°N |
| Longitude | 80°E – 100°E |

These are initial bounding boxes. A validated ocean mask should be used to exclude land grid cells during analysis.

---

## 12. NOAA OISST Integration Architecture

The following diagram illustrates how NOAA data will be integrated into MarineLens AI.

```mermaid
flowchart TD
    A["NOAA NCEI"]
    B["OISST v2.1"]
    C["Daily NetCDF Files"]
    D["Automated Data Ingestion"]
    E["Xarray + NumPy"]
    F["Data Validation and Preprocessing"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F

    F --> G["Regional SST Extraction"]

    G --> H["Arabian Sea"]
    G --> I["Bay of Bengal"]

    H --> J["Historical SST Analysis"]
    I --> J

    J --> K["Climatology and SST Anomaly"]
    K --> L["Marine Heatwave Detection"]
    K --> M["Feature Engineering"]

    M --> N["ML Model Training"]
    N --> O["SST Forecasting"]

    L --> P["MarineLens AI Backend"]
    O --> P

    P --> Q["FastAPI"]
    Q --> R["Next.js Dashboard"]
```

*This represents the planned architecture. It does not imply that every module is already implemented.*

---

## 13. Data Processing Workflow

The proposed processing workflow is:

1. Download daily NOAA OISST NetCDF files.
2. Validate downloaded files and observation dates.
3. Read NetCDF files using Xarray.
4. Extract SST and associated variables.
5. Handle missing values and verify units.
6. Extract Arabian Sea and Bay of Bengal regions.
7. Calculate historical climatology.
8. Calculate percentile thresholds.
9. Detect Marine Heatwave events.
10. Generate machine learning features.
11. Train and evaluate SST forecasting models.
12. Integrate predictions with FastAPI and Next.js.

### Scientific Methodology

MarineLens AI separates two important analytical tasks:

**Marine Heatwave Detection**

Uses the Hobday et al. (2016) framework, based on seasonally varying climatological thresholds. A typical event occurs when SST exceeds the 90th percentile for at least five consecutive days.

**SST Forecasting**

Uses historical SST observations and engineered features to predict future temperatures. Forecasting is a separate machine learning task and must be evaluated against unseen observations.

---

## 14. Real-Time and Near-Real-Time Data Strategy

OISST provides daily analysis rather than instantaneous live sensor readings.

The proposed automated workflow is:

```mermaid
flowchart TD
    A["Scheduled Data Check"]
    B["Check Latest NOAA File"]
    C{"New File Available?"}

    A --> B
    B --> C

    C -->|Yes| D["Download NetCDF"]
    C -->|No| E["Retry Later"]

    D --> F["Validate File"]
    F --> G["Process New Observations"]
    G --> H["Run Saved ML Model"]
    H --> I["Generate SST Forecast"]
    I --> J["Store Results in Database"]
    J --> K["Update Dashboard"]

    E --> A
```

### Recommended Implementation

- Use Python for data ingestion.
- Use a scheduler such as APScheduler or cron.
- Track the latest successfully processed observation date.
- Avoid duplicate downloads.
- Retry failed downloads.
- Validate every downloaded file.
- Run inference using previously trained models.
- Display the latest observation date and forecast generation timestamp.

**Important:** Do not retrain the model whenever a user opens the dashboard. Train periodically and use the saved model for prediction.

---

## 15. Important Scientific Considerations

- OISST is a gridded observational analysis, not a direct sensor measurement at every grid cell.
- Daily updates do not mean instantaneous real-time observations.
- Verify variable names and units before processing.
- Preserve original NetCDF files.
- Keep raw, processed, and model-ready datasets separate.
- A single daily file is insufficient for long-term climatology or historical MHW detection.
- Use an appropriate historical baseline for percentile calculations.
- Handle missing values and land masks correctly.
- Regional averages remove spatial variation.
- Evaluate SST forecasting models using chronological train, validation, and test splits.
- Distinguish observed MHW events from predicted future MHW risk.

### NOAA Data Availability Notice

NCEI may experience temporary access delays or interruptions during infrastructure upgrades and cloud migration.

Check the [NCEI Alerts page](https://www.ncei.noaa.gov/alerts) before troubleshooting a failed download.

---

## 16. References

1. [NOAA — National Oceanic and Atmospheric Administration](https://www.noaa.gov/)
2. [NOAA NCEI](https://www.ncei.noaa.gov/)
3. [NOAA OISST v2.1 Product Information](https://www.ncei.noaa.gov/products/optimum-interpolation-sst)
4. [NOAA Daily AVHRR NetCDF Data](https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/)
5. [NOAA OISST Climate Data Record](https://www.ncei.noaa.gov/products/climate-data-records/sea-surface-temperature-optimum-interpolation)
6. [Huang et al. (2021) — Improvements to the Optimum Interpolation Sea Surface Temperature Analysis](https://journals.ametsoc.org/view/journals/clim/34/8/JCLI-D-20-0166.1.xml)
7. [Xarray Documentation](https://docs.xarray.dev/)
8. [NetCDF Official Website](https://www.unidata.ucar.edu/software/netcdf/)
9. [Hobday et al. (2016) — A Hierarchical Approach to Defining Marine Heatwaves](https://doi.org/10.1016/j.pocean.2015.12.014)

---

## About MarineLens AI

**MarineLens AI** is a marine intelligence and forecasting project focused on understanding sea surface temperature variations, detecting Marine Heatwaves, and developing predictive insights for the North Indian Ocean.

| Project Attribute | Details |
|---|---|
| Primary Data Source | NOAA OISST v2.1 |
| Study Regions | Arabian Sea and Bay of Bengal |
| Data Format | NetCDF |
| Processing | Python, Xarray, NumPy, Pandas |
| Scientific Analysis | SST Climatology and Marine Heatwave Detection |
| Forecasting | Machine Learning |
| Backend | FastAPI |
| Frontend | Next.js |

**MarineLens AI — Turning Ocean Data into Actionable Marine Intelligence.**






# NOAA Daily Optimum Interpolation Sea Surface Temperature (OISST) — Processing Workflow

## 1. Overview

This document explains the NOAA workflow diagram titled **“Daily Optimum Interpolation Sea Surface Temperature.”** The diagram shows how NOAA processes three types of input data—buoy and ship observations, satellite SST observations, and gridded sea-ice concentration—to produce a daily gridded Sea Surface Temperature (SST) analysis.

The workflow has three parallel processing branches. The processed information is brought together in the **Optimum Interpolation** stage, after which the SST data is reformatted into final data products.

> **Important:** This diagram describes the production of the OISST analysis. MarineLens AI uses the published OISST product as an input dataset; it does not need to recreate NOAA's complete production system.

## 2. The three input branches

### A. Buoy and ship SST data

Ships and ocean buoys collect in-situ sea surface temperature observations. The diagram shows this sequence:

1. **Buoy and Ship Data:** Observations are collected from ships and buoys.
2. **FTP Buoy and Ship SST Data:** The observations are transferred to the processing system.
3. **Quality Control (QC):** The measurements are checked for questionable or unreliable values. The diagram shows climate standard deviation as information used in this quality-control stage.
4. **0.25-degree buoy and ship data:** Accepted observations are organized onto the 0.25-degree grid.
5. **Correct ship data for biases:** Ship observations are adjusted for systematic differences (biases) before being used in the analysis.
6. **Corrected ship data:** The corrected ship observations continue to the final interpolation stage. The buoy data also contributes to that stage.

**Why this branch matters:** Buoys and ships provide in-situ observations. They help check and correct satellite-derived temperatures.

### B. Satellite SST data

Satellites provide broad coverage of ocean surface temperature. The middle branch shows:

1. **Satellite SST Data:** Satellite observations are collected.
2. **FTP Satellite SST Data:** The satellite data is transferred to the processing system.
3. **Quality Control of Satellite SST Data:** Satellite measurements are checked. The diagram connects this stage with climate standard deviation information.
4. **0.25-degree Satellite SST, day and night:** The accepted satellite observations are organized on the 0.25-degree grid for day and night.
5. **Correct satellite data for biases:** Satellite observations are adjusted using reference information. The diagram shows corrected ship data and climate mean feeding into this correction.
6. **Corrected satellite SST, day and night:** The corrected satellite observations are passed to optimum interpolation.

**Why this branch matters:** Satellite observations provide wide spatial coverage, while comparisons with in-situ observations help reduce systematic measurement differences.

### C. Gridded sea-ice concentration

The right-hand branch processes sea-ice information, which is important near the sea-ice margin where direct ocean temperature observations may be limited.

1. **Gridded Sea Ice Concentration:** Sea-ice concentration data is collected.
2. **FTP Gridded Sea Ice Concentration:** The data is transferred to the processing system.
3. **Interpolation from 1/2 to 1/4 degree:** The sea-ice data is interpolated to the 0.25-degree grid used by the SST analysis.
4. **Compute Median Ice Concentration:** A median sea-ice concentration field is calculated. NOAA's OISST product documentation describes using a seven-day median of daily sea-ice concentrations.
5. **Conversion of Ice Concentration and QC to SST:** Sea-ice information is used to derive proxy SST values in the marginal ice zone, followed by quality control.
6. **Sea-ice-related SST information:** This information is supplied to the final analysis.

**Why this branch matters:** Sea ice affects where open-water SST observations are available. The sea-ice branch helps provide proxy SST information near the ice edge.

## 3. What do QC, bias correction, and interpolation mean?

| Term | Simple explanation |
|---|---|
| FTP | File Transfer Protocol; a method for transferring data files. |
| QC | Quality Control; checking observations for questionable or unreliable values. |
| Climate standard deviation | A measure of typical variability around a climate reference, shown in the diagram as QC input. |
| Bias correction | Adjusting systematic differences between measurement sources or instruments. |
| Climate mean | A climatological reference mean used in the satellite bias-correction stage shown in the diagram. |
| 0.25-degree grid | A regular latitude–longitude grid with spacing of 0.25 degrees. |
| Median ice concentration | The median sea-ice concentration field used in the sea-ice processing branch. |
| Proxy SST | An estimated SST value used where direct open-water SST observations are unavailable or limited. |
| Optimum Interpolation | A statistical analysis method that combines observations and their spatial relationships, accounting for errors, to estimate SST on a regular grid. |

### Why is optimum interpolation important?

The different data sources do not observe every ocean location at every time. Optimum interpolation combines the available corrected observations to create a spatially complete SST analysis on a regular grid.

It is **not simply an arithmetic average** of the satellite, ship, and buoy values. The method accounts for the information and uncertainty associated with the observations and their spatial relationships.

## 4. Final output

At the bottom of the diagram, the optimum interpolation analysis is passed through output and reformatting stages to create final products.

The diagram identifies:

- **NetCDF output:** A scientific data format for storing multidimensional data, coordinates, and metadata.
- **IEEE output:** Another output format shown in the source workflow diagram.

MarineLens AI primarily uses the **NetCDF OISST files**.

A NetCDF file can contain dimensions, coordinates, variables, and metadata. In an OISST file, the main variable of interest is generally `sst`; other variables and their names should be confirmed by inspecting the specific file.

## 5. Simplified workflow diagram

The following Mermaid diagram is a simplified interpretation of the attached NOAA workflow image. It preserves the three input branches and their convergence at optimum interpolation.

```mermaid
flowchart TD
    subgraph A["1. Buoy and Ship Observations"]
        A1["Buoy and ship SST observations"]
        A2["Data transfer"]
        A3["Quality control"]
        A4["0.25-degree buoy and ship data"]
        A5["Ship bias correction"]
        A6["Corrected ship data"]
        A1 --> A2 --> A3 --> A4
        A4 --> A5 --> A6
    end

    subgraph B["2. Satellite SST Observations"]
        B1["Satellite SST observations"]
        B2["Data transfer"]
        B3["Satellite quality control"]
        B4["0.25-degree day and night SST"]
        B5["Satellite bias correction"]
        B6["Corrected satellite SST"]
        B1 --> B2 --> B3 --> B4 --> B5 --> B6
    end

    subgraph C["3. Sea-Ice Concentration"]
        C1["Gridded sea-ice concentration"]
        C2["Data transfer"]
        C3["Interpolate to 0.25-degree grid"]
        C4["Compute median ice concentration"]
        C5["Convert ice information to proxy SST and QC"]
        C1 --> C2 --> C3 --> C4 --> C5
    end

    A3 -. "Climate standard deviation" .-> B3
    A6 --> D["Optimum Interpolation"]
    A4 --> D
    B6 --> D
    C5 --> D

    D --> E["Output SST analysis"]
    E --> F["Reformat final products"]
    F --> G["NetCDF output"]
    F --> H["IEEE output"]
```

## 6. How this relates to MarineLens AI

NOAA has already performed the major observation-processing steps represented in this diagram before publishing its OISST analysis. MarineLens AI can begin with the published NetCDF product.

```mermaid
flowchart TD
    A["NOAA OISST NetCDF files"] --> B["Download and validate files"]
    B --> C["Read files with Python and Xarray"]
    C --> D["Inspect variables, coordinates, units and missing values"]
    D --> E["Extract Arabian Sea and Bay of Bengal"]
    E --> F["Build historical SST datasets"]
    F --> G["Calculate climatology and SST anomalies"]
    G --> H["Detect marine heatwaves"]
    F --> I["Feature engineering and SST model training"]
    I --> J["Forecast future SST"]
    H --> K["MarineLens AI backend"]
    J --> K
    K --> L["FastAPI and Next.js dashboard"]
```

### MarineLens AI implementation responsibilities

| NOAA OISST production workflow | MarineLens AI workflow |
|---|---|
| Collects satellite, ship, and buoy observations | Downloads published OISST files |
| Performs observation quality control | Validates downloaded files and handles missing or invalid data |
| Corrects source-specific biases | Uses the quality-controlled published SST analysis; documents any additional preprocessing |
| Performs optimum interpolation | Uses the resulting gridded SST field |
| Produces NetCDF output | Reads NetCDF with Xarray |
| Publishes daily analysis | Tracks the latest available observation and processes new files |
| — | Calculates regional climatology and MHW indicators |
| — | Trains and evaluates SST forecasting models |
| — | Displays analysis and forecasts in the dashboard |

**Do not describe MarineLens AI as independently performing NOAA's satellite/ship/buoy bias correction or optimum interpolation unless those methods are separately implemented and validated in the project.**

## 7. Practical notes for working with OISST

- Keep the original downloaded NetCDF files unchanged in the raw-data directory.
- Inspect each file's dimensions, coordinates, variables, attributes, and units before processing.
- Check missing-value and fill-value conventions.
- Confirm coordinate ordering before selecting a geographical region.
- Use an ocean mask where regional calculations need to exclude land grid cells.
- Keep raw observations, processed regional data, and model-ready features separate.
- OISST is a daily gridded analysis, not an instantaneous live sensor feed.
- A single daily file is not enough to calculate a long-term climatology or detect historical marine heatwave events.
- SST forecasting and threshold-based marine heatwave detection are separate tasks.

## 8. References

1. [NOAA OISST product information](https://www.ncei.noaa.gov/products/optimum-interpolation-sst)
2. [NOAA OISST v2.1 daily AVHRR NetCDF data](https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/)
3. [NOAA OISST Climate Data Record](https://www.ncei.noaa.gov/products/climate-data-records/sea-surface-temperature-optimum-interpolation)
4. [Huang et al. (2021), Improvements to the OISST analysis](https://journals.ametsoc.org/view/journals/clim/34/8/JCLI-D-20-0166.1.xml)
5. [Xarray documentation](https://docs.xarray.dev/)
6. [NetCDF documentation](https://www.unidata.ucar.edu/software/netcdf/)

---

**MarineLens AI — Turning ocean temperature data into actionable marine intelligence.**
![alt text](image.png)







# Marine Heatwave (MHW) Calculations — MarineLens AI

## 1. Purpose

This document describes how MarineLens AI can calculate:

1. Historical Sea Surface Temperature (SST) climatology.
2. The seasonally varying 90th-percentile SST threshold.
3. Historical Marine Heatwave (MHW) events.
4. MHW duration, intensity, and frequency.
5. Historical MHW occurrence frequency.
6. Future MHW risk from SST forecast scenarios.

The historical detection methodology is based on the framework described by **Hobday et al. (2016)**.

> **Important distinction:** Historical MHW detection is a threshold-based analysis. Future MHW risk forecasting is a separate task that uses predicted SST and, for a probability estimate, multiple forecast scenarios or a calibrated probabilistic model.

---

## 2. Required input data

MarineLens AI uses daily NOAA OISST v2.1 data as a primary SST input.

| Input | Description |
|---|---|
| `sst` | Daily sea surface temperature |
| `time` | Observation date |
| `lat` | Latitude |
| `lon` | Longitude |
| `anom` | SST anomaly supplied with the product, if present |
| `err` | Estimated SST error, if present |
| `ice` | Sea-ice concentration information, if present |

Inspect each file before processing. Confirm the SST units, fill values, coordinate names, coordinate order, and variable availability. Do not assume that all variables are present in every file.

### Study regions

Initial bounding boxes:

| Region | Latitude | Longitude |
|---|---:|---:|
| Arabian Sea | 5°N to 25°N | 50°E to 80°E |
| Bay of Bengal | 5°N to 25°N | 80°E to 100°E |

These are bounding boxes, not precise ocean boundaries. Use a validated ocean mask to exclude land cells from regional calculations.

---

## 3. Core MHW definition

Under the Hobday et al. (2016) definition, a marine heatwave is an event in which daily SST is **above the seasonally varying 90th-percentile threshold for at least five consecutive days**.

For each grid cell, define:

- \(T(t)\): observed SST on day \(t\).
- \(C(d)\): climatological mean SST for calendar day \(d\).
- \(Q_{90}(d)\): 90th-percentile SST threshold for calendar day \(d\).
- \(A(t)\): SST anomaly relative to climatology.
- \(E(t)\): whether the day is above the threshold.

The daily anomaly is:

\[
A(t) = T(t) - C(d(t))
\]

The threshold-exceedance indicator is:

\[
E(t) =
\begin{cases}
1, & T(t) > Q_{90}(d(t))\\
0, & T(t) \leq Q_{90}(d(t))
\end{cases}
\]

A candidate event is a continuous run of at least five exceedance days, subject to the event-joining and missing-data rules selected for the implementation.

**Use “greater than” (`>`) for the threshold comparison**, rather than silently switching between `>` and `>=`.

---

## 4. Calculate climatology and the 90th-percentile threshold

### 4.1 Select a baseline period

Choose and document a historical baseline period. A 30-year baseline is commonly used in the Hobday framework. The exact years should be selected based on data availability and the research design.

For example, a project might select a fixed 30-year period from its available record. Do not change the baseline between regions or experiments without documenting the reason.

### 4.2 Handle calendar days

For each grid cell:

1. Group baseline SST observations by day of year.
2. Use a centred 11-day window around each calendar day to gather samples for the seasonal climatology and percentile calculation.
3. Calculate the mean SST and the 90th percentile from the samples in that window.
4. Smooth the resulting daily climatology and threshold using a centred 31-day moving window, as described in the Hobday methodology.
5. Handle leap day consistently. A practical approach is to use a 365-day climatological calendar and map February 29 consistently to the chosen adjacent-day convention.

The exact windowing, leap-day treatment, missing-data policy, and baseline dates must be recorded so that results can be reproduced.

### 4.3 Climatological mean

For a calendar day \(d\), let \(S_d\) be the baseline SST samples in the selected day-of-year window.

\[
C(d) = \operatorname{mean}(S_d)
\]

### 4.4 90th-percentile threshold

\[
Q_{90}(d) = \operatorname{percentile}_{90}(S_d)
\]

The threshold changes throughout the year. This is important because normal SST varies seasonally.

### 4.5 Threshold exceedance

For each observed day:

\[
T(t) > Q_{90}(d(t))
\]

The condition must persist for at least five consecutive valid days to qualify as an MHW event.

---

## 5. Detect historical MHW events

Apply the following process independently to each ocean grid cell:

1. Load the daily SST time series.
2. Align each observation with its calendar-day climatology and threshold.
3. Mark days where SST exceeds the 90th-percentile threshold.
4. Find consecutive exceedance runs.
5. Retain runs lasting at least five days.
6. Apply the documented event-joining rule, if implemented.
7. Calculate event metrics.

### Event-joining rule

The Hobday framework allows short gaps of two days or less between qualifying exceedance periods to be joined into one event. If this rule is used, document it and implement it consistently. Do not bridge missing observations as though they were known non-exceedance days.

### Missing data

Missing observations must not be treated as zero or automatically treated as normal temperatures. Define how missing days affect run lengths and event joining. If a gap prevents reliable event identification, flag the affected period or grid cell.

### Event identification pseudocode

```python
above_threshold = sst > threshold

# Identify consecutive True runs.
# Retain runs with at least five valid days.
# Apply the documented short-gap joining rule, if enabled.
# Do not bridge unknown/missing observations without an explicit policy.
```

For a production implementation, process each grid cell's time series separately or use a validated MHW detection library. Test the output against known examples before generating regional maps.

---

## 6. Calculate MHW event metrics

For an event lasting from day \(t_s\) to day \(t_e\):

### 6.1 Duration

\[
D = t_e - t_s + 1
\]

Unit: days.

### 6.2 Daily intensity

\[
I(t) = T(t) - C(d(t))
\]

Unit: °C above climatology.

### 6.3 Mean intensity

\[
I_{\text{mean}} =
\frac{1}{D}\sum_{t=t_s}^{t_e} I(t)
\]

### 6.4 Maximum intensity

\[
I_{\text{max}} =
\max_{t_s \leq t \leq t_e} I(t)
\]

### 6.5 Cumulative intensity

\[
I_{\text{cumulative}} =
\sum_{t=t_s}^{t_e} I(t)
\]

Unit: °C-days.

### 6.6 Threshold exceedance intensity

The daily exceedance above the threshold is:

\[
X(t) = T(t) - Q_{90}(d(t))
\]

This is different from intensity relative to climatology. Keep the two measures clearly labelled in reports and charts.

---

## 7. Calculate historical MHW frequency

Historical frequency describes how often events occurred in the selected historical record. It is not automatically a forecast probability.

### 7.1 Events per year

\[
F_{\text{annual}} =
\frac{N_{\text{events}}}{N_{\text{valid years}}}
\]

Example:

- MHW events detected: 12
- Valid years analyzed: 30

\[
F_{\text{annual}} = \frac{12}{30} = 0.4
\]

Interpretation: an average of 0.4 detected events per valid year over that analysis period.

### 7.2 Percentage of years with at least one event

\[
P_{\text{historical}} =
\frac{N_{\text{years with at least one MHW}}}
{N_{\text{valid years}}}
\times 100
\]

Example:

- Years with at least one event: 9
- Valid years analyzed: 30

\[
P_{\text{historical}} =
\frac{9}{30}\times100 = 30\%
\]

Interpretation: 30% of the analyzed years had at least one detected MHW event at the location.

This is a historical empirical frequency. It does not guarantee a 30% chance in the next year. If years are not independent or the climate is changing, the historical percentage may not represent future risk.

### 7.3 MHW days per year

\[
D_{\text{annual}} =
\frac{\text{Total MHW days}}{\text{Number of valid years}}
\]

This metric measures the average number of MHW days per year.

---

## 8. Calculate future MHW risk from SST forecasts

A deterministic SST forecast gives one predicted temperature trajectory. It can indicate a **potential MHW condition**, but a single forecast does not by itself provide a calibrated probability.

### 8.1 Deterministic forecast check

For each forecast day, compare predicted SST with the corresponding seasonal threshold:

\[
\hat{T}(t) > Q_{90}(d(t))
\]

If the predicted SST exceeds the threshold for at least five consecutive forecast days, flag a **forecast MHW candidate**.

Use careful wording: this is a model-indicated potential event, not a confirmed observed event.

### 8.2 Ensemble-based probability

Generate \(M\) plausible forecast trajectories using an ensemble model, resampling, multiple initial conditions, or another justified uncertainty method.

For each trajectory \(m\), determine whether the MHW event definition is met within the forecast window.

Let:

- \(M\): total valid forecast trajectories.
- \(K\): trajectories that contain a qualifying MHW event.

Then:

\[
P_{\text{forecast}}(\text{MHW}) =
\frac{K}{M}\times100
\]

Example:

- Total valid forecast scenarios: 100
- Scenarios with a qualifying event: 70

\[
P_{\text{forecast}} = \frac{70}{100}\times100 = 70\%
\]

Interpretation: 70% of the generated forecast scenarios contain an event meeting the chosen MHW definition during the specified forecast window.

This estimate is meaningful only if the ensemble represents forecast uncertainty and its probabilities are evaluated for calibration and reliability against historical outcomes.

### 8.3 Do not confuse these metrics

| Metric | What it tells you |
|---|---|
| Historical event frequency | Average number of past events per year |
| Historical percentage of event years | Share of analyzed years with at least one event |
| Deterministic forecast exceedance | Whether one predicted trajectory meets the event threshold |
| Ensemble forecast probability | Share of forecast scenarios that meet the event definition |

A Random Forest point prediction or a single SST forecast must not be labelled as “70% probability” without a suitable probabilistic method and validation.

---

## 9. Recommended calculation workflow

```mermaid
flowchart TD
    A["Daily NOAA OISST NetCDF"] --> B["Inspect and validate SST data"]
    B --> C["Select baseline period"]
    C --> D["Calculate day-of-year climatology"]
    C --> E["Calculate day-of-year 90th percentile"]
    D --> F["Smooth climatology"]
    E --> G["Smooth percentile threshold"]
    F --> H["Calculate SST anomaly"]
    G --> I["Compare SST with threshold"]
    H --> J["Calculate event intensity"]
    I --> K["Identify consecutive exceedance days"]
    K --> L["Apply minimum 5-day duration and event rules"]
    J --> M["Calculate event metrics"]
    L --> M
    M --> N["Historical MHW events and frequency"]
    N --> O["Regional maps and reports"]
    P["Future SST ensemble forecasts"] --> Q["Compare each scenario with threshold"]
    Q --> R["Detect qualifying events per scenario"]
    R --> S["Calculate forecast probability"]
    S --> O
```

---

## 10. Recommended output tables

### 10.1 Event-level table

| Column | Description |
|---|---|
| `region` | Arabian Sea or Bay of Bengal |
| `latitude` | Grid-cell latitude |
| `longitude` | Grid-cell longitude |
| `event_start` | First event date |
| `event_end` | Last event date |
| `duration_days` | Event duration |
| `mean_intensity_c` | Mean SST anomaly during event |
| `max_intensity_c` | Maximum SST anomaly |
| `cumulative_intensity_c_days` | Sum of daily SST anomalies |

### 10.2 Grid-cell summary table

| Column | Description |
|---|---|
| `latitude` | Grid-cell latitude |
| `longitude` | Grid-cell longitude |
| `valid_years` | Number of years with sufficient valid data |
| `event_count` | Number of detected events |
| `events_per_year` | Historical average event frequency |
| `years_with_event` | Number of years containing at least one event |
| `percent_years_with_event` | Historical percentage of event years |
| `total_mhw_days` | Total detected MHW days |

### 10.3 Forecast output table

| Column | Description |
|---|---|
| `forecast_issue_time` | Time the forecast was generated |
| `forecast_start` | Start of forecast window |
| `forecast_end` | End of forecast window |
| `latitude` | Forecast grid-cell latitude |
| `longitude` | Forecast grid-cell longitude |
| `threshold_c` | Applicable seasonal threshold |
| `ensemble_size` | Number of valid forecast scenarios |
| `scenarios_with_event` | Number of scenarios with an event |
| `mhw_probability_percent` | Estimated ensemble event probability |

---

## 11. Validation and reproducibility checklist

Before publishing MHW calculations:

- [ ] Record the OISST version and input files.
- [ ] Record the baseline start and end dates.
- [ ] Confirm SST units and fill-value handling.
- [ ] Define leap-day handling.
- [ ] Document the day-of-year window and smoothing procedure.
- [ ] Use a consistent 90th-percentile threshold.
- [ ] Require at least five consecutive exceedance days.
- [ ] Document whether short gaps are joined.
- [ ] Do not treat missing observations as normal conditions.
- [ ] Validate event dates and metrics against a trusted implementation or test dataset.
- [ ] Use sufficient valid data before calculating annual frequencies.
- [ ] Keep historical frequencies separate from forecast probabilities.
- [ ] Evaluate forecast probability calibration using out-of-sample historical hindcasts.

---

## 12. Scientific references

1. **Hobday, A. J., et al. (2016).** A hierarchical approach to defining marine heatwaves. *Progress in Oceanography*, 141, 227–238. https://doi.org/10.1016/j.pocean.2015.12.014
2. [NOAA OISST v2.1 Product Information](https://www.ncei.noaa.gov/products/optimum-interpolation-sst)
3. [NOAA OISST Daily AVHRR NetCDF Data](https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/)
4. [Marine Heatwaves — Hobday et al. (2016) reference](https://doi.org/10.1016/j.pocean.2015.12.014)

---

## 13. MarineLens AI summary

MarineLens AI uses NOAA OISST to establish historical ocean temperature conditions. It calculates seasonal climatology and the 90th-percentile threshold, detects historical MHW events, and measures their duration and intensity. A separate SST forecasting system can then estimate future MHW conditions. Probabilistic risk is reported only when forecast uncertainty is represented by a suitable ensemble or calibrated probabilistic model.

**MarineLens AI — From historical ocean observations to marine heatwave intelligence.**
















# Research Paper Summary: A Hierarchical Approach to Defining Marine Heatwaves

## Paper Information

- **Title:** A Hierarchical Approach to Defining Marine Heatwaves
- **Authors:** Alistair J. Hobday et al.
- **Year:** 2016
- **Journal:** *Progress in Oceanography*, Volume 141, pp. 227–238
- **DOI:** https://doi.org/10.1016/j.pocean.2015.12.014
- **Research area:** Marine heatwave definition, characterization, monitoring, and forecasting

---

## 1. Overview

Hobday et al. (2016) propose a consistent scientific framework for identifying and describing marine heatwaves (MHWs). Before this work, studies used different definitions and temperature metrics, making comparisons between events and regions difficult.

The paper introduces a hierarchical set of metrics that can be applied to different data sources and research objectives. Its purpose is to support consistent event identification, retrospective comparison, and a better understanding of marine heatwave characteristics and impacts.

The paper defines a marine heatwave generally as a **prolonged, discrete period of anomalously warm water**. It describes an event through its duration, intensity, rate of evolution, and spatial extent.

## 2. Quantitative Definition

The paper's recommended quantitative definition classifies an anomalously warm event as a marine heatwave when:

1. Sea surface temperature (SST) is above the seasonally varying **90th-percentile threshold**.
2. The exceedance lasts for at least **five consecutive days**.

The threshold is calculated relative to a historical baseline climatology. The paper recommends a 30-year baseline period.

A short temperature spike lasting fewer than five days does not qualify as an MHW under this definition.

## 3. Detection Methodology

The proposed approach is based on comparing observed SST with a day-of-year climatology and percentile threshold.

### Main steps

1. Select a suitable historical baseline period, preferably 30 years.
2. Calculate the climatological mean SST for each calendar day.
3. Calculate the corresponding 90th-percentile SST threshold.
4. Compare the observed daily SST against the seasonal threshold.
5. Identify periods when SST remains above the threshold.
6. Apply the minimum event-duration rule of five days.
7. Calculate the metrics describing each detected event.

The paper describes using an 11-day moving window centred on each calendar day when estimating climatological values and percentile thresholds. This helps provide a smoother seasonal cycle.

The paper also discusses joining nearby exceedance periods when the gap between them is two days or less. Event-joining rules should be implemented consistently with the paper's definition and documented in the analysis.

### Conceptual rule

```text
If SST > seasonal 90th-percentile threshold
for at least 5 consecutive days:
    classify the period as a Marine Heatwave
Otherwise:
    do not classify it as an MHW
```

## 4. Hierarchical MHW Metrics

The framework organizes MHW characteristics into three levels.

### 4.1 Primary metrics

| Metric | Description | Typical unit |
|---|---|---|
| Duration | Number of days in the event | Days |
| Maximum intensity | Maximum temperature anomaly above the climatological mean during the event | °C |
| Mean intensity | Average temperature anomaly above the climatological mean during the event | °C |

### 4.2 Secondary metrics

| Metric | Description | Typical unit |
|---|---|---|
| Cumulative intensity | Sum of daily temperature anomalies above the climatological mean during the event | °C-days |
| Rate of onset | Rate at which the event develops | °C/day |
| Rate of decline | Rate at which the event weakens | °C/day |
| Spatial extent | Geographic area affected by the event | Area, e.g. km² |

These metrics provide a more complete description than duration or peak temperature alone. Two events of similar duration may differ substantially in intensity, cumulative heat exposure, or spatial coverage.

### 4.3 Tertiary metrics

Tertiary metrics describe preconditioning and other environmental circumstances that may help explain why an event developed. Their selection depends on the available observations and the ecosystem or research question.

## 5. Case Studies Presented in the Paper

The authors illustrate the framework using three marine heatwave events.

### 5.1 Northern Mediterranean, 2003

The paper examines the 2003 northern Mediterranean event. It describes substantial warming associated with atmospheric and oceanographic conditions, including enhanced air–sea heat flux and weak winds. The event was associated with widespread mortality in benthic marine communities and loss of seagrass meadows.

### 5.2 Western Australia — Ningaloo Niño, 2011

The 2011 Western Australian event was associated with strong 2010–2011 La Niña conditions and anomalous poleward transport of warm tropical water. The paper reports a 60-day event in its example time series, with a maximum intensity of 6.50 °C and mean intensity of 3.21 °C.

The event was associated with major changes in benthic ecosystem structure and functioning, as well as impacts on fisheries.

### 5.3 Northwest Atlantic, 2012

The paper also examines the 2012 northwest Atlantic marine heatwave. Its example time series includes a 56-day event, with a maximum intensity of 4.89 °C and mean intensity of 2.59 °C. The event had implications for fisheries and marine ecosystems.

*The numerical values above refer to the particular example time series analysed in the paper; they should not be interpreted as regional or global averages.*

## 6. Importance of Data Resolution

The paper compares temperature observations at different temporal resolutions, including hourly, daily, weekly, and monthly measurements.

A key finding is that temporal resolution affects the characteristics that can be detected:

- High-frequency observations can capture short-lived temperature extremes and provide more detailed intensity and duration estimates.
- Daily gridded satellite SST products support spatial analysis over broad ocean regions.
- Weekly and monthly averages smooth short-lived fluctuations and may fail to represent brief, intense events accurately.
- In-situ observations provide valuable local measurements but do not, by themselves, describe the full spatial extent of an event.

Dataset selection should therefore consider temporal and spatial resolution, record length, quality control, and consistency.

## 7. Monitoring and Forecasting

The paper emphasizes the value of monitoring marine heatwaves as they develop and persist. It discusses the potential of near-real-time satellite SST observations, coastal data loggers, and oceanographic observing arrays.

Consistent MHW metrics can support:

- Monitoring the onset and persistence of events.
- Comparing current events with historical events.
- Understanding environmental conditions before an event.
- Improving understanding of potential ecological impacts.
- Informing marine ecosystem and fisheries management.

The authors also note that biological thresholds are needed to assess the consequences of heat exposure for particular species and ecosystems.

**Scope limitation:** This paper establishes a framework for defining and characterizing MHWs. It does not present a machine-learning forecasting model or a method for predicting future SST values. Forecasting is discussed as an important direction for monitoring and research.

## 8. Relevance to MarineLens AI

The paper provides the scientific basis for the historical marine heatwave detection component of MarineLens AI.

A practical implementation aligned with the paper can follow this workflow:

```text
NOAA OISST daily NetCDF data
          |
          v
Data quality checks and preprocessing
          |
          v
Historical baseline climatology
          |
          v
Daily 90th-percentile threshold
          |
          v
SST threshold-exceedance detection
          |
          v
Minimum five-day event-duration rule
          |
          v
MHW event identification
          |
          v
Duration, intensity, cumulative heat,
onset/decline rate and spatial extent
          |
          v
Maps, regional analysis and event reports
```

### Suggested implementation tasks

1. Load and inspect daily SST observations.
2. Define and document the historical baseline period.
3. Calculate daily climatological means.
4. Calculate the seasonally varying 90th-percentile threshold using the selected calendar-day window.
5. Detect threshold exceedances and identify qualifying events.
6. Apply and document event-gap handling.
7. Calculate primary and secondary MHW metrics.
8. Generate spatial maps and regional summaries.
9. Validate selected events against published examples or an established implementation.

### Data considerations

NOAA OISST v2.1 is a suitable candidate for broad-scale daily SST analysis. It provides daily gridded SST data at 0.25° resolution.

- Product information: https://www.ncei.noaa.gov/products/optimum-interpolation-sst
- Daily AVHRR data directory: https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/

The selected baseline, data coverage, units, missing-value handling, leap-day treatment, and spatial domain must be recorded. A regional-average SST time series can support regional analysis but loses grid-cell-level spatial detail. For spatial MHW maps, perform detection on the gridded SST data.

### Keep detection and forecasting separate

The Hobday method is a threshold-based event-detection framework. SST forecasting is a separate modelling task.

MarineLens AI should therefore distinguish between:

- **MHW detection:** Identifies historical or observed events using the climatological threshold and duration criteria.
- **SST forecasting:** Estimates future SST using a separately trained and evaluated forecasting model.
- **MHW risk assessment:** Compares forecast SST with the climatological threshold to estimate potential future threshold exceedance. Forecast uncertainty and event-duration criteria must be considered before labelling a forecast as an MHW.

## 9. Key Findings

1. A consistent definition makes MHWs easier to compare across regions and studies.
2. A seasonally varying percentile threshold is more suitable for comparing locations with different temperature regimes than one universal absolute temperature threshold.
3. The recommended quantitative definition uses the 90th percentile and a minimum duration of five days.
4. MHWs should be described using multiple metrics, not only peak temperature or duration.
5. Data resolution and quality influence the characteristics that can be detected.
6. Monitoring can improve understanding of event development and support assessment of possible ecological impacts.
7. Biological impact assessment requires information about the thermal sensitivities of the organisms and ecosystems concerned.

## 10. Limitations and Implementation Cautions

- The framework identifies anomalously warm SST events; it does not by itself establish the ecological impact of an event.
- SST is a surface measurement and may not represent subsurface heat exposure.
- Results depend on the chosen baseline period and data quality.
- Coarse temporal resolution can smooth or miss short-lived extremes.
- A regional mean can hide local grid-cell extremes.
- The paper does not supply a machine-learning forecasting architecture.
- Implementations should document climatology construction, missing data, leap days, event joining, and spatial aggregation choices.

## 11. Conclusion

Hobday et al. (2016) provide a foundational and widely useful framework for identifying and characterizing marine heatwaves. Their recommended definition—SST above the seasonally varying 90th percentile for at least five days—offers a consistent starting point for historical MHW analysis.

For MarineLens AI, the most important next step is to implement and validate this detection methodology on daily gridded SST data. Forecasting and risk prediction should be developed as separate components and evaluated independently.

## References

1. Hobday, A. J., Alexander, L. V., Perkins, S. E., et al. (2016). **A hierarchical approach to defining marine heatwaves.** *Progress in Oceanography*, 141, 227–238. https://doi.org/10.1016/j.pocean.2015.12.014
2. NOAA National Centers for Environmental Information. **Optimum Interpolation Sea Surface Temperature (OISST).** https://www.ncei.noaa.gov/products/optimum-interpolation-sst
3. Oliver, E. C. J. **marineHeatWaves: A Python package for the identification and analysis of marine heatwaves.** https://github.com/ecjoliver/marineHeatWaves







