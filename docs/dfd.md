# MarineLens AI — Data Flow Diagram (DFD)

> **Purpose:** Describe how data moves through MarineLens AI, from oceanographic data sources to preprocessing, marine heatwave (MHW) analysis, SST forecasting, backend APIs, and the dashboard.
>
> **Notation:** External entities, processes, data stores, and data flows are represented using standard DFD concepts. Mermaid diagrams are used for maintainable documentation.
>
> **Status:** Proposed logical DFD. Verify process names, endpoints, and storage paths against the current codebase before treating them as implemented.

---

## 1. DFD Scope and System Boundary

MarineLens AI receives SST and optional environmental data from external providers. It processes those datasets to produce:

- Quality-controlled SST observations.
- Seasonal climatology and percentile thresholds.
- Observed MHW events and event metrics.
- SST forecasts from trained forecasting models.
- Forecast-based MHW risk indicators.
- API responses for the web dashboard.

The system has two distinct analytical paths:

1. **Observed-event analysis:** observed SST → climatology/threshold → MHW detection → event metrics.
2. **Forecast analysis:** historical SST → feature engineering → trained model → forecast SST → forecast-based MHW risk.

The two paths share source data and climatological information, but their outputs must remain clearly labelled as observed versus forecast.

## 2. DFD Level 0 — Context Diagram

The Level 0 DFD treats MarineLens AI as one process and shows its interactions with external entities.

```mermaid
flowchart LR
    NOAA[External Entity: NOAA OISST]
    COP[External Entity: Copernicus Marine]
    ERA[External Entity: ERA5]
    USER[External Entity: User]
    SYS((0. MarineLens AI System))

    NOAA -->|Daily gridded SST| SYS
    COP -->|Optional oceanographic data| SYS
    ERA -->|Optional atmospheric data| SYS

    SYS -->|SST analysis and MHW information| USER
    SYS -->|Forecasts and risk indicators| USER
    USER -->|Region, date range, analysis request| SYS
```

### External entities

| ID | Entity | Data sent to the system | Data received from the system |
|---|---|---|---|
| E1 | NOAA OISST | Daily gridded SST and source metadata | — |
| E2 | Copernicus Marine | Optional oceanographic datasets | — |
| E3 | ERA5 | Optional atmospheric variables | — |
| E4 | Dashboard user | Region selection, date range, and analysis requests | SST summaries, MHW events, charts, forecasts, and risk indicators |

NOAA OISST is the proposed primary SST source. Copernicus Marine and ERA5 are optional inputs and should only be shown as active integrations when implemented.

## 3. DFD Level 1 — Main System Processes

This diagram decomposes MarineLens AI into its main processing stages and data stores.

```mermaid
flowchart TD
    E1[ E1: NOAA OISST ]
    E2[ E2: Copernicus Marine ]
    E3[ E3: ERA5 ]
    E4[ E4: Dashboard User ]

    P1((1.0 Data Ingestion))
    D1[(D1 Raw Dataset Store)]
    P2((2.0 Preprocessing and Quality Control))
    D2[(D2 Processed SST Store)]
    P3((3.0 Climatology and Threshold Calculation))
    D3[(D3 Climatology and Threshold Store)]
    P4((4.0 MHW Event Detection))
    D4[(D4 MHW Event Store)]
    P5((5.0 Feature Engineering and SST Forecasting))
    D5[(D5 Model and Metadata Store)]
    D6[(D6 Forecast Output Store)]
    P6((6.0 Forecast MHW Risk Assessment))
    P7((7.0 API and Analytics Service))
    P8((8.0 Dashboard Presentation))

    E1 -->|Daily SST| P1
    E2 -->|Optional ocean data| P1
    E3 -->|Optional atmospheric data| P1
    P1 -->|Raw files and source metadata| D1
    D1 -->|Raw observations| P2
    P2 -->|Validated and transformed SST| D2

    D2 -->|Historical SST| P3
    P3 -->|Climatology and percentile threshold| D3

    D2 -->|Observed SST| P4
    D3 -->|Threshold and climatology| P4
    P4 -->|Detected events and metrics| D4

    D2 -->|Historical SST series/features input| P5
    D5 -->|Trained model and configuration| P5
    P5 -->|Forecast SST and prediction metadata| D6

    D6 -->|Forecast SST| P6
    D3 -->|Forecast-date thresholds| P6
    P6 -->|Forecast risk indicators| D6

    D2 -->|Observed SST data| P7
    D3 -->|Climatology and thresholds| P7
    D4 -->|Observed MHW events| P7
    D6 -->|Forecasts and risk indicators| P7

    E4 -->|Region/date/query parameters| P7
    P7 -->|Validated API response| P8
    P8 -->|Maps, charts, summaries| E4
```

### Level 1 process descriptions

| Process | Name | Responsibility | Main output |
|---|---|---|---|
| 1.0 | Data Ingestion | Retrieve or import source datasets and preserve provenance | Raw datasets |
| 2.0 | Preprocessing and Quality Control | Validate coordinates, dates, units, missing values, and regional subsets | Processed SST |
| 3.0 | Climatology and Threshold Calculation | Calculate seasonal climatology and percentile thresholds | Climatology and threshold data |
| 4.0 | MHW Event Detection | Detect observed threshold-exceedance events and calculate event metrics | Observed MHW events |
| 5.0 | Feature Engineering and SST Forecasting | Create past-only features and run a trained forecasting model | Forecast SST |
| 6.0 | Forecast MHW Risk Assessment | Compare forecast SST with forecast-date thresholds | Forecast risk indicators |
| 7.0 | API and Analytics Service | Validate requests and assemble data from analytical outputs | API responses |
| 8.0 | Dashboard Presentation | Visualise results for the user | Maps, charts, and summaries |

### Level 1 data stores

| ID | Data store | Example contents |
|---|---|---|
| D1 | Raw Dataset Store | Original NetCDF files, source metadata, retrieval details |
| D2 | Processed SST Store | Quality-controlled SST, regional subsets, time coordinates |
| D3 | Climatology and Threshold Store | Seasonal climatology and percentile threshold by date/grid cell |
| D4 | MHW Event Store | Event start/end dates, duration, intensity, location, methodology metadata |
| D5 | Model and Metadata Store | Trained model artifacts, feature definitions, model version, training metadata |
| D6 | Forecast Output Store | Forecast SST, prediction timestamps, model metadata, forecast risk outputs |

These are logical data stores; they may be implemented as files, databases, object storage, or a combination.

## 4. DFD Level 2 — MHW Detection Process

This decomposition explains how observed SST is transformed into marine heatwave events.

```mermaid
flowchart TD
    IN1[/Input: Processed daily SST/]
    IN2[/Input: Baseline and detection configuration/]
    P41((4.1 Select Study Region and Grid Cells))
    P42((4.2 Calculate Seasonal Climatology))
    P43((4.3 Calculate 90th Percentile Threshold))
    P44((4.4 Compare Daily SST with Threshold))
    P45((4.5 Identify Consecutive Exceedances))
    P46((4.6 Apply Minimum Duration and Gap Rule))
    P47((4.7 Calculate Event Metrics))
    OUT[/Output: Observed MHW Events and Metrics/]
    D2[(Processed SST Store)]
    D3[(Climatology and Threshold Store)]
    D4[(MHW Event Store)]

    IN1 --> P41
    IN2 --> P41
    P41 -->|Regional SST by grid cell| P42
    P42 -->|Seasonal climatology| D3
    P42 --> P43
    P43 -->|Daily percentile threshold| D3
    P41 -->|Observed daily SST| P44
    P43 --> P44
    P44 -->|Threshold exceedance flags| P45
    P45 -->|Candidate event periods| P46
    P46 -->|Qualified event periods| P47
    P47 -->|Event metrics and metadata| D4
    P47 --> OUT
```

### MHW detection data

**Inputs**
- Daily SST observations.
- Study-area and grid-cell selection.
- Historical baseline period.
- Percentile threshold configuration.
- Minimum event duration.
- Optional short-gap joining configuration.

**Processing**
1. Select the study region and valid grid cells.
2. Calculate seasonal climatology from the configured baseline.
3. Calculate the seasonally varying 90th-percentile threshold.
4. Compare each daily SST value with its corresponding threshold.
5. Identify consecutive threshold exceedances.
6. Apply the minimum event duration (five days in the standard Hobday et al. definition) and the documented gap rule.
7. Calculate event metrics.

**Outputs**
- Event identifier.
- Start and end date.
- Duration.
- Maximum intensity.
- Mean intensity.
- Cumulative intensity, where calculated.
- Grid-cell or spatial information, where supported.
- Detection configuration and source-data metadata.

The implementation must document baseline years, day-of-year window, smoothing, leap-day treatment, missing-data policy, and event-joining rule. For gridded maps, perform the detection at grid-cell level rather than relying only on a regional-mean time series.

## 5. DFD Level 2 — SST Forecasting Process

This decomposition describes the machine-learning path. It does not replace or modify the scientific MHW detection definition.

```mermaid
flowchart TD
    IN[/Input: Historical processed SST/]
    P51((5.1 Select Forecast Region and Series))
    P52((5.2 Generate Time-Series Features))
    P53((5.3 Create Chronological Data Splits))
    P54((5.4 Train and Validate Candidate Models))
    P55((5.5 Compare with Persistence Baseline))
    D5[(Model and Metadata Store)]
    P56((5.6 Load Selected Trained Model))
    P57((5.7 Generate SST Forecast))
    D6[(Forecast Output Store)]
    OUT[/Output: Forecast SST and Metadata/]

    IN --> P51
    P51 --> P52
    P52 --> P53
    P53 --> P54
    P54 --> P55
    P55 -->|Selected model and evaluation metadata| D5
    D5 -->|Trained model artifact| P56
    P52 -->|Latest valid feature row| P57
    P56 --> P57
    P57 --> D6
    P57 --> OUT
```

### Forecasting data

**Inputs**
- Historical daily SST.
- Forecast horizon (for example, 1, 3, or 7 days).
- Feature configuration.
- Trained model artifact and metadata.

**Features may include**
- SST lag values.
- Shifted rolling means and standard deviations.
- Day-of-year cyclic features.
- Additional environmental predictors, if integrated and validated.

**Model evaluation**
- Use chronological training, validation, and test partitions.
- Prevent future information from entering lag or rolling features.
- Compare candidate models with a persistence baseline.
- Report MAE and RMSE; report R² where meaningful.
- Record the model version, feature set, data period, and forecast horizon.

**Outputs**
- Forecast date and lead time.
- Predicted SST and unit.
- Model identifier/version.
- Input-data timestamp.
- Prediction-generation timestamp.
- Evaluation metadata reference.

## 6. DFD Level 2 — Forecast MHW Risk Assessment

```mermaid
flowchart TD
    A[/Forecast SST/]
    B[/Climatological threshold for forecast dates/]
    C((6.1 Align Forecast and Threshold Dates))
    D((6.2 Compare Forecast SST with Threshold))
    E((6.3 Evaluate Consecutive Forecast Exceedances))
    F((6.4 Assign Forecast Risk Status))
    G[(Forecast Output Store)]
    H[/Forecast MHW Risk Response/]

    A --> C
    B --> C
    C --> D
    D -->|Exceedance indicators| E
    E --> F
    F --> G
    F --> H
```

Risk outputs should distinguish:
- No forecast threshold exceedance.
- Forecast threshold exceedance.
- Potential MHW conditions.
- Insufficient forecast duration to assess the five-day event criterion.

Do not label a forecast-only indication as an observed or confirmed MHW event. A forecast shorter than the required consecutive duration cannot establish a five-day event.

## 7. DFD Level 2 — API and Dashboard Request

```mermaid
sequenceDiagram
    actor User
    participant UI as Next.js Dashboard
    participant API as FastAPI
    participant SST as Processed SST Store
    participant MHW as MHW Event Store
    participant CLIM as Climatology Store
    participant FC as Forecast Output Store

    User->>UI: Select region, dates, and view
    UI->>API: Send validated query parameters
    API->>API: Validate request and permissions
    API->>SST: Request observed SST
    API->>MHW: Request observed MHW events
    API->>CLIM: Request climatology and thresholds
    API->>FC: Request forecasts and risk outputs
    SST-->>API: SST observations
    MHW-->>API: Event records
    CLIM-->>API: Climatology and thresholds
    FC-->>API: Forecast results
    API-->>UI: Structured JSON response
    UI-->>User: Render charts, maps, and summaries
```

The API should return the timestamp and source of the latest observation, units, region information, and relevant model/methodology metadata.

## 8. Main Data Dictionary

| Data object | Important fields | Description |
|---|---|---|
| SST observation | `date`, `latitude`, `longitude`, `sst` | Observed sea-surface temperature |
| Climatology | `day_of_year`, `latitude`, `longitude`, `climatology_sst` | Seasonal reference temperature |
| MHW threshold | `date` or `day_of_year`, `latitude`, `longitude`, `threshold_sst` | Percentile threshold |
| MHW event | `event_id`, `start_date`, `end_date`, `duration`, `max_intensity`, `mean_intensity` | Detected observed event |
| Forecast | `forecast_date`, `lead_days`, `predicted_sst`, `model_version` | Model-estimated future SST |
| Forecast risk | `forecast_date`, `risk_status`, `threshold_exceeded`, `assessment_note` | Forecast-based threshold/risk result |
| Provenance | `source`, `product_version`, `retrieved_at`, `baseline_period` | Data and methodology traceability |

Field names are illustrative. Align them with the actual backend schemas.

## 9. Data Validation and Control Points

| Stage | Validation |
|---|---|
| Ingestion | File integrity, source metadata, expected variables and dimensions |
| Preprocessing | Units, coordinate ranges, duplicate dates, missing values, date continuity |
| Climatology | Baseline coverage, day-of-year alignment, threshold availability |
| MHW detection | Consecutive-day logic, minimum duration, gap rule, event metric calculations |
| Forecast training | Chronological split, leakage checks, target alignment, baseline comparison |
| Forecast inference | Model compatibility, feature completeness, horizon validation |
| API | Input validation, response schema, timestamps, units, error handling |
| Dashboard | Clear observed/forecast labels, data freshness, units, and uncertainty caveats |

## 10. Key Assumptions and Limitations

1. NOAA OISST v2.1 is the proposed primary SST source; confirm the exact product and data version used by the implementation.
2. Copernicus Marine and ERA5 are optional sources, not assumed to be active integrations.
3. The standard Hobday-style threshold criterion is daily SST above the seasonally varying 90th percentile for at least five consecutive days.
4. Climatology and threshold calculations should preserve grid-cell information for spatial MHW analysis.
5. A regional-mean time series supports regional time-series analysis but cannot independently identify spatial event footprints.
6. Forecast MHW risk is an estimate derived from forecast SST and thresholds, not an observation.
7. Daily gridded SST should be presented with its actual observation/analysis date; it is not an instantaneous live sensor feed.
8. The diagrams describe a logical target architecture. They do not certify that every process, store, endpoint, or integration is already implemented.

## 11. References

1. Hobday, A. J., et al. (2016). *A hierarchical approach to defining marine heatwaves.* Progress in Oceanography, 141, 227–238. https://doi.org/10.1016/j.pocean.2015.12.014
2. NOAA Optimum Interpolation Sea Surface Temperature (OISST): https://www.ncei.noaa.gov/products/optimum-interpolation-sst
3. Copernicus Marine Service: https://data.marine.copernicus.eu/products
4. ERA5 reanalysis: https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels

---

**Documentation note:** Keep this DFD synchronized with `architecture.md`, the actual FastAPI routes, data schemas, storage implementation, and model pipeline.
