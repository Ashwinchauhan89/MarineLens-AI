# MarineLens AI — System Architecture

> **Purpose:** Detect, analyse, visualise, and forecast marine heatwave (MHW) conditions using sea-surface temperature (SST) data and supporting oceanographic information.
> **Status:** Proposed reference architecture. Update component names and paths to match the actual repository implementation.

## 1. Architecture Overview

MarineLens AI uses a modular architecture that separates scientific data processing, marine heatwave detection, machine-learning forecasting, backend APIs, and the web dashboard.

The end-to-end workflow is:

1. Ingest daily SST observations, primarily from NOAA OISST v2.1.
2. Validate, clean, subset, and transform the source data.
3. Calculate seasonal climatology and percentile thresholds.
4. Detect observed marine heatwave events using the selected Hobday et al. (2016) methodology.
5. Engineer time-series features and run trained SST forecasting models.
6. Compare forecast SST against climatological thresholds to estimate potential future MHW risk.
7. Expose observations, events, forecasts, and metrics through FastAPI.
8. Display maps, charts, event summaries, and forecasts in the Next.js dashboard.

**Scientific distinction:** MHW detection is a threshold-based scientific procedure; SST forecasting is a separate predictive modelling task. Forecast-based MHW risk is inferred from forecast SST and climatological thresholds. It is not an observed MHW event.

## 2. High-Level Architecture

```mermaid
flowchart TD
    A[External Data Sources] --> B[Data Ingestion]
    B --> C[Raw Data Storage]
    C --> D[Preprocessing and Quality Checks]
    D --> E[Processed SST Dataset]
    E --> F[Climatology and Percentile Thresholds]
    E --> G[MHW Detection Engine]
    F --> G
    E --> H[Feature Engineering]
    H --> I[Trained SST Forecasting Model]
    I --> J[Forecast SST]
    F --> K[Forecast MHW Risk Assessment]
    J --> K
    G --> L[Event Metrics and Analytics]
    K --> M[Forecast Metrics]
    L --> N[FastAPI Backend]
    M --> N
    E --> N
    N --> O[Next.js Dashboard]
    O --> P[Maps, Charts, Events, Forecasts]
```

## 3. Data Sources

| Source | Data | Role |
|---|---|---|
| NOAA OISST v2.1 | Daily gridded sea-surface temperature | Primary dataset for historical analysis and monitoring |
| Copernicus Marine | Oceanographic products | Optional supplementary ocean variables |
| ERA5 | Atmospheric and meteorological variables | Optional environmental context and model features |
| NOAA Coral Reef Watch | Coral-reef heat-stress products | Optional validation and domain-specific context |

NOAA OISST v2.1 is the proposed primary SST input. Confirm product version, units, temporal coverage, and access method in the ingestion configuration.

References:
- NOAA OISST: https://www.ncei.noaa.gov/products/optimum-interpolation-sst
- Copernicus Marine: https://data.marine.copernicus.eu/products
- ERA5: https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels
- NOAA Coral Reef Watch: https://coralreefwatch.noaa.gov/

## 4. Core System Components

### 4.1 Data Ingestion

**Responsibilities**
- Retrieve or import SST data in NetCDF format.
- Support configurable geographic bounds and date ranges.
- Preserve source metadata, coordinate information, time units, and variable attributes.
- Record ingestion timestamps and source provenance.
- Detect incomplete downloads and unexpected dataset structures.

**Suggested tools:** Python, Xarray, netCDF4 or h5netcdf, and an appropriate data-provider client.

Raw source files should remain unchanged. Ingestion should be repeatable and should not silently overwrite source data.

### 4.2 Storage Layer

Suggested logical layout:

```text
datasets/
├── raw/
│   ├── noaa_oisst/
│   ├── copernicus/
│   └── era5/
├── interim/
│   └── regional_subsets/
└── processed/
    ├── arabian_sea/
    └── bay_of_bengal/

artifacts/
├── models/
├── metadata/
├── metrics/
└── predictions/
```

Storage guidelines:
- Keep original NetCDF data in `raw/`.
- Preserve spatial and temporal coordinates in processed gridded data; NetCDF or Zarr are suitable options.
- Use CSV for compact tabular outputs or regional time series when spatial detail is not required.
- Store each trained model with metadata describing its training data, features, horizon, and evaluation period.
- A regional-mean CSV is not a substitute for gridded data when generating spatial MHW maps.

### 4.3 Preprocessing and Quality Control

Responsibilities:
- Inspect dimensions, coordinates, variable names, attributes, and units.
- Convert SST to degrees Celsius when required.
- Select the configured study area.
- Apply a documented missing/invalid-data policy.
- Check duplicate timestamps, date continuity, and coordinate orientation.
- Produce reproducible processed datasets.

Example configurable study-area bounds:

| Region | Latitude | Longitude |
|---|---:|---:|
| Arabian Sea | 5°N–25°N | 50°E–80°E |
| Bay of Bengal | 5°N–25°N | 80°E–100°E |

Validate longitude conventions (0–360 versus −180–180) before applying bounds.

### 4.4 Climatology and Threshold Engine

This component calculates seasonal SST climatology and percentile thresholds.

For a Hobday et al. (2016)-style implementation, a marine heatwave is commonly identified when daily SST exceeds the seasonally varying 90th-percentile threshold for at least five consecutive days.

Document and configure:
- Historical baseline period (preferably 30 years where data coverage permits).
- Day-of-year climatology.
- Moving window used to sample values around each calendar day (the paper describes an 11-day window).
- Percentile calculation method.
- Leap-day handling and smoothing policy.
- Missing-data policy.
- Event-joining rule for short gaps.

For spatial analysis, calculate climatology and thresholds per grid cell, not only from a regional spatial average.

### 4.5 Marine Heatwave Detection Engine

**Inputs:** quality-controlled daily SST, corresponding climatology, percentile threshold, and configured detection parameters.

**Processing**
1. Compare daily SST with the daily percentile threshold.
2. Identify contiguous threshold-exceedance periods.
3. Apply the configured minimum event duration (five days in the standard Hobday definition).
4. Apply the documented short-gap joining rule, if enabled.
5. Calculate event metrics.

**Primary metrics**
- Duration
- Maximum intensity
- Mean intensity

**Additional metrics**
- Cumulative intensity
- Onset rate
- Decline rate
- Spatial extent, when gridded analysis is performed

Retain event start/end dates, location or grid-cell identifiers, threshold information, and methodology configuration for traceability.

### 4.6 SST Forecasting and Machine Learning

This subsystem is separate from the Hobday detection algorithm.

**Objective:** Estimate future SST for configured horizons, such as 1, 3, or 7 days.

**Workflow**
1. Build time-aware features from historical SST.
2. Generate lag features and rolling statistics using past observations only.
3. Split data chronologically into training, validation, and test periods.
4. Train candidate models.
5. Compare each candidate with a persistence baseline.
6. Evaluate on held-out future periods.
7. Save the selected model, metadata, metrics, and predictions.

**Candidate models**
- Persistence baseline
- Linear Regression
- Random Forest
- XGBoost (optional)
- LSTM (optional, if justified by data volume and validation results)

**Evaluation:** MAE, RMSE, and R² where meaningful. Do not randomly shuffle time-series samples. Shift rolling features so future observations cannot leak into inputs. Use temporal gaps between splits where forecast horizons could otherwise create target overlap.

**Inference**
- Load a previously trained and validated model.
- Build features from the latest available observations.
- Generate the requested forecast.
- Return predictions with model and data timestamps.
- Do not retrain on every API request.

A regional-mean or single-grid-cell model is a prototype baseline; it does not provide a spatial forecast over the full ocean grid. Spatial forecasting requires a model and pipeline designed and validated for gridded predictions.

### 4.7 Forecast-Based MHW Risk Assessment

For each forecast date and grid cell (or supported regional series):

1. Retrieve the climatological threshold for the forecast calendar day.
2. Compare forecast SST with that threshold.
3. Apply event-duration logic when enough consecutive forecast days are available.
4. Return a clearly labelled potential-event or risk indication.

Keep these concepts distinct:
- **Observed MHW:** detected from observed SST.
- **Forecast SST:** model-estimated future temperature.
- **Forecast MHW risk:** estimate based on forecast SST relative to the MHW threshold.

A short forecast horizon may not contain enough consecutive days to confirm a five-day event. Report threshold exceedance or potential risk rather than claiming a confirmed event.

## 5. Backend API

**Suggested stack:** Python and FastAPI.

Suggested API resources (adapt paths to the actual implementation):

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Service health check |
| GET | `/api/regions` | Configured study regions |
| GET | `/api/sst` | Observed SST for a region and date range |
| GET | `/api/climatology` | Climatology and percentile threshold |
| GET | `/api/mhw/events` | Detected MHW events |
| GET | `/api/mhw/events/{event_id}` | Event details and metrics |
| GET | `/api/forecast/sst` | SST forecast |
| GET | `/api/forecast/mhw-risk` | Forecast-based MHW risk |
| GET | `/api/analytics/summary` | Regional summary statistics |

API design requirements:
- Validate region names, date ranges, and forecast horizons.
- Return units, timestamps, region bounds, and data provenance.
- Include methodology and model-version metadata where relevant.
- Use consistent error responses.
- Avoid repeatedly loading large NetCDF datasets for every request; use precomputation or caching where appropriate.
- Do not expose filesystem paths or internal exception traces to public clients.

## 6. Frontend Dashboard

**Suggested stack:** Next.js, React, TypeScript, Tailwind CSS, Plotly or Recharts, and React-Leaflet or another suitable mapping library.

Proposed dashboard modules:
- **Overview:** regional SST status and key indicators.
- **Latest Conditions:** latest available observation and timestamp.
- **MHW Monitoring:** observed event locations, duration, and intensity.
- **Historical Analysis:** SST time series, climatology, threshold, and event history.
- **Forecast:** future SST and forecast-based MHW risk.
- **Region Explorer:** Arabian Sea and Bay of Bengal selection.
- **Model Performance:** evaluation metrics and persistence-baseline comparison.
- **Data Information:** source, resolution, coverage, update time, and limitations.

Show the timestamp of the latest available observation. Daily OISST is not an instantaneous live sensor feed; label it as the latest available daily analysis.

## 7. End-to-End Sequence

```mermaid
sequenceDiagram
    participant DS as Data Source
    participant ING as Ingestion
    participant PRE as Preprocessing
    participant SCI as MHW Analysis
    participant ML as Forecast Model
    participant API as FastAPI
    participant UI as Next.js Dashboard

    DS->>ING: Daily SST and supporting data
    ING->>PRE: Raw dataset and metadata
    PRE->>PRE: Validate, clean, subset, convert units
    PRE->>SCI: Processed gridded SST
    SCI->>SCI: Climatology, threshold, event detection
    PRE->>ML: Historical SST and valid features
    ML->>ML: Load trained model and forecast SST
    SCI->>API: Observed events and metrics
    ML->>API: Forecast SST and risk inputs
    API->>UI: JSON responses
    UI->>UI: Render maps, charts, and summaries
```

## 8. Suggested Repository Structure

```text
MarineLens-AI/
├── backend/
│   └── app/
│       ├── main.py
│       ├── api/
│       │   └── routes/
│       ├── services/
│       │   ├── data_service.py
│       │   ├── climatology_service.py
│       │   ├── mhw_service.py
│       │   └── forecast_service.py
│       ├── ml/
│       │   ├── preprocessing.py
│       │   ├── features.py
│       │   ├── training.py
│       │   └── prediction.py
│       ├── schemas/
│       └── core/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── public/
├── datasets/
│   ├── raw/
│   ├── interim/
│   └── processed/
├── artifacts/
│   ├── models/
│   ├── metadata/
│   ├── metrics/
│   └── predictions/
├── notebooks/
├── docs/
│   ├── architecture.md
│   ├── methodology.md
│   ├── dataset.md
│   ├── model_evaluation.md
│   └── references.md
├── tests/
├── requirements.txt
└── README.md
```

This is a suggested logical structure. Preserve the repository's existing layout if it differs, and update this diagram to reflect the actual codebase.

## 9. Reliability, Reproducibility, and Validation

- **Data provenance:** record source, product version, retrieval date, temporal coverage, and spatial bounds.
- **Scientific reproducibility:** store baseline period, percentile, moving-window size, minimum duration, gap-joining rule, and missing-data policy.
- **Model reproducibility:** store feature definitions, split date ranges, forecast horizon, random seed, package versions, and model version.
- **Leakage prevention:** use chronological splits and past-only features.
- **Baseline comparison:** report persistence performance alongside every SST forecasting model.
- **Testing:** cover unit conversion, coordinate selection, threshold calculation, event duration, event metrics, feature generation, and API response validation.
- **Monitoring:** log ingestion failures, stale datasets, API errors, model version, and prediction timestamps.
- **Uncertainty:** communicate forecast limitations; do not present a point estimate as certainty.

## 10. Security and Deployment

- Keep API keys and credentials in environment variables or a managed secrets store.
- Validate and constrain date ranges, region identifiers, and query parameters.
- Apply request limits and caching for expensive endpoints.
- Separate development, testing, and production configurations.
- Use HTTPS in production.
- Do not commit credentials, private datasets, or large generated model files unless repository policy permits them.
- Deploy frontend and backend as independently configurable services if appropriate.

## 11. Implementation Roadmap

### Initial scope
- NOAA OISST ingestion and preprocessing.
- Configurable regional SST analysis.
- Climatology and percentile-threshold calculation.
- Hobday-style MHW detection and event metrics.
- Baseline SST forecasting with chronological evaluation.
- FastAPI endpoints and a Next.js dashboard.

### Potential future enhancements
- Fully gridded, multi-step SST forecasting.
- Additional oceanographic and atmospheric predictors.
- Model uncertainty intervals and probabilistic forecasts.
- Scheduled data ingestion and analysis.
- Event tracking across neighbouring grid cells.
- Nearshore validation using suitable in-situ observations.
- Model monitoring and periodic retraining based on new validated data.

These are proposed enhancements, not claims of existing functionality.

## 12. References

1. Hobday, A. J., et al. (2016). *A hierarchical approach to defining marine heatwaves.* Progress in Oceanography, 141, 227–238. https://doi.org/10.1016/j.pocean.2015.12.014
2. NOAA Optimum Interpolation Sea Surface Temperature (OISST): https://www.ncei.noaa.gov/products/optimum-interpolation-sst
3. Copernicus Marine Service: https://data.marine.copernicus.eu/products
4. ERA5 reanalysis: https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels
5. NOAA Coral Reef Watch: https://coralreefwatch.noaa.gov/

---

**Implementation note:** Treat this document as the target architecture. Before describing a component as completed, verify that its code, tests, data pipeline, and deployment are present in the repository.
