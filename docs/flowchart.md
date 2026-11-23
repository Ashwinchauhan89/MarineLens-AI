# MarineLens AI — System Flowcharts

> **Purpose:** Provide visual flowcharts for the major MarineLens AI workflows, including data ingestion, preprocessing, observed marine heatwave (MHW) detection, SST forecasting, forecast-based risk assessment, and dashboard delivery.
>
> **Format:** Mermaid flowcharts, compatible with GitHub Markdown.
>
> **Status:** Proposed logical workflows. Confirm each process against the actual codebase before treating it as implemented.

---

## 1. Overall System Flowchart

```mermaid
flowchart TD
    START([Start])
    SOURCE[Select and access data sources]
    INGEST[Ingest daily SST data]
    VALIDATE{Source data valid?}
    ERROR[Log ingestion or validation error]
    RAW[(Store raw source data)]
    PREP[Preprocess and quality-check SST]
    READY{Processed data usable?}
    QCERROR[Flag data-quality issue]
    CLIM[Calculate climatology and percentile threshold]
    MHW[Detect observed MHW events]
    MODEL[Load selected trained SST model]
    FORECAST[Generate SST forecast]
    RISK[Estimate forecast-based MHW risk]
    STORE[(Store analytical outputs)]
    API[Serve results through FastAPI]
    DASH[Display results in Next.js dashboard]
    END([End])

    START --> SOURCE --> INGEST --> VALIDATE
    VALIDATE -- No --> ERROR --> END
    VALIDATE -- Yes --> RAW --> PREP --> READY
    READY -- No --> QCERROR --> END
    READY -- Yes --> CLIM
    CLIM --> MHW
    CLIM --> RISK
    PREP --> MODEL --> FORECAST --> RISK
    MHW --> STORE
    RISK --> STORE
    STORE --> API --> DASH --> END
```

## 2. Data Ingestion Flowchart

```mermaid
flowchart TD
    A([Start ingestion])
    B[Read ingestion configuration]
    C[Select data source]
    D[Set date range and geographic bounds]
    E[Retrieve or load NetCDF dataset]
    F{File retrieved successfully?}
    G[Log retrieval failure]
    H[Inspect dataset metadata]
    I{Expected variables and dimensions present?}
    J[Log unsupported data structure]
    K[Check source version and units]
    L[Preserve original file and provenance]
    M[(Raw dataset storage)]
    N([Ingestion complete])

    A --> B --> C --> D --> E --> F
    F -- No --> G --> N
    F -- Yes --> H --> I
    I -- No --> J --> N
    I -- Yes --> K --> L --> M --> N
```

## 3. SST Preprocessing Flowchart

```mermaid
flowchart TD
    A([Start preprocessing])
    B[Load raw SST dataset]
    C[Inspect dimensions, coordinates, and attributes]
    D{SST variable identified?}
    E[Stop and report schema error]
    F[Check SST units]
    G{Unit conversion required?}
    H[Convert SST to degrees Celsius]
    I[Check time coordinate and date continuity]
    J[Check duplicate timestamps and missing values]
    K[Apply documented quality-control policy]
    L{Data passes quality checks?}
    M[Flag or reject invalid data]
    N[Apply study-region bounds]
    O[Preserve spatial and temporal coordinates]
    P[(Write processed dataset)]
    Q([Preprocessing complete])

    A --> B --> C --> D
    D -- No --> E --> Q
    D -- Yes --> F --> G
    G -- Yes --> H --> I
    G -- No --> I
    I --> J --> K --> L
    L -- No --> M --> Q
    L -- Yes --> N --> O --> P --> Q
```

## 4. Observed Marine Heatwave Detection Flowchart

This workflow represents a Hobday et al. (2016)-style detection process.

```mermaid
flowchart TD
    A([Start MHW detection])
    B[Load quality-controlled daily SST]
    C[Configure historical baseline and study region]
    D[Calculate day-of-year SST climatology]
    E[Calculate seasonal 90th-percentile threshold]
    F[Align observed SST with daily threshold]
    G[Compare SST against threshold]
    H{SST above threshold?}
    I[Mark non-exceedance day]
    J[Mark exceedance day]
    K[Identify consecutive exceedance periods]
    L[Apply configured short-gap joining rule]
    M{Event duration at least five days?}
    N[Discard non-qualifying period]
    O[Register observed MHW event]
    P[Calculate event duration and intensity metrics]
    R[(Store event and methodology metadata)]
    S([Detection complete])

    A --> B --> C --> D --> E --> F --> G --> H
    H -- No --> I --> K
    H -- Yes --> J --> K
    K --> L --> M
    M -- No --> N --> S
    M -- Yes --> O --> P --> R --> S
```

**Methodology parameters to document:** baseline period, day-of-year sampling window, smoothing, leap-day handling, missing-data policy, event gap-joining rule, and minimum duration. The standard Hobday criterion uses at least five consecutive days above the seasonally varying 90th-percentile threshold.

For spatial event maps, perform detection per grid cell. A regional-mean SST series supports regional time-series analysis but does not independently describe spatial event boundaries.

## 5. SST Forecast Model Development Flowchart

```mermaid
flowchart TD
    A([Start model development])
    B[Load historical processed SST]
    C[Validate units and temporal coverage]
    D[Generate lag features]
    E[Generate shifted rolling statistics]
    F[Create chronological train, validation, and test splits]
    G[Train candidate models]
    H[Evaluate validation performance]
    I[Evaluate persistence baseline]
    J{Candidate beats persistence?}
    K[Select persistence baseline]
    L[Select candidate model]
    M[Evaluate selected approach on held-out test data]
    N[Save model or baseline configuration]
    O[Save metrics and training metadata]
    P([Model development complete])

    A --> B --> C --> D --> E --> F --> G --> H --> I --> J
    J -- No --> K --> M
    J -- Yes --> L --> M
    M --> N --> O --> P
```

Candidate models may include Linear Regression, Random Forest, and optionally XGBoost or LSTM where justified. Evaluate using chronological splits and metrics such as MAE and RMSE. Avoid future-data leakage in all features.

## 6. SST Forecast Inference Flowchart

```mermaid
flowchart TD
    A([Forecast request])
    B[Validate region and forecast horizon]
    C{Request valid?}
    D[Return request validation error]
    E[Load latest available processed SST]
    F[Generate inference features from past observations]
    G[Load selected model and metadata]
    H{Model and features compatible?}
    I[Return controlled inference error]
    J[Generate forecast SST]
    K[Attach forecast dates and lead times]
    L[Attach model version and input timestamp]
    M[(Store or cache forecast output)]
    N[Return forecast result]
    O([End])

    A --> B --> C
    C -- No --> D --> O
    C -- Yes --> E --> F --> G --> H
    H -- No --> I --> O
    H -- Yes --> J --> K --> L --> M --> N --> O
```

Model training is a separate workflow. Do not retrain the model on every inference request.

## 7. Forecast-Based MHW Risk Flowchart

```mermaid
flowchart TD
    A([Start forecast risk assessment])
    B[Load forecast SST]
    C[Load climatological threshold for forecast dates]
    D[Align dates and spatial coordinates]
    E{Forecast and threshold data available?}
    F[Return insufficient-data status]
    G[Compare forecast SST with threshold]
    H{Threshold exceeded?}
    I[Set status: no forecast exceedance]
    J[Identify consecutive forecast exceedances]
    K{Enough forecast days to assess five-day criterion?}
    L[Set status: duration cannot be confirmed]
    M{At least five consecutive forecast exceedances?}
    N[Set status: potential forecast MHW conditions]
    O[Set status: short-duration exceedance]
    P[Store risk status and assessment metadata]
    Q([End])

    A --> B --> C --> D --> E
    E -- No --> F --> Q
    E -- Yes --> G --> H
    H -- No --> I --> P
    H -- Yes --> J --> K
    K -- No --> L --> P
    K -- Yes --> M
    M -- Yes --> N --> P
    M -- No --> O --> P
    P --> Q
```

Forecast-based risk is an estimate, not an observed or confirmed MHW event. If the forecast horizon is too short to evaluate the five-day duration criterion, report that limitation explicitly.

## 8. API Request and Dashboard Flowchart

```mermaid
flowchart TD
    A([User opens dashboard])
    B[Select region, dates, and dashboard module]
    C[Frontend sends API request]
    D[FastAPI validates parameters]
    E{Request valid?}
    F[Return validation error]
    G[Retrieve requested SST, MHW, climatology, or forecast data]
    H{Requested data available?}
    I[Return unavailable-data response]
    J[Prepare response with units and timestamps]
    K[Return structured JSON]
    L[Frontend renders maps, charts, and summaries]
    M[Label observed and forecast outputs separately]
    N([End])

    A --> B --> C --> D --> E
    E -- No --> F --> N
    E -- Yes --> G --> H
    H -- No --> I --> N
    H -- Yes --> J --> K --> L --> M --> N
```

## 9. Failure Handling Flowchart

```mermaid
flowchart TD
    A([Process starts])
    B[Execute current pipeline step]
    C{Step successful?}
    D[Capture error details]
    E[Record timestamp, component, and error category]
    F{Can the step safely be retried?}
    G[Retry according to configured policy]
    H{Retry successful?}
    I[Mark run failed or data unavailable]
    J[Continue to next pipeline step]
    K([Process ends])

    A --> B --> C
    C -- Yes --> J --> K
    C -- No --> D --> E --> F
    F -- No --> I --> K
    F -- Yes --> G --> H
    H -- Yes --> J
    H -- No --> I
```

Retries should be bounded and should not create duplicate or inconsistent outputs. Preserve error context for troubleshooting without exposing internal traces to public API clients.

## 10. Flowchart-to-Component Mapping

| Flowchart | Main component | Expected input | Expected output |
|---|---|---|---|
| Overall system | Application pipeline | Source data and user requests | Dashboard-ready analytical results |
| Data ingestion | Ingestion service | Source configuration | Raw datasets |
| SST preprocessing | Data processing service | Raw SST | Processed SST |
| MHW detection | Scientific analysis service | Observed SST and threshold | Observed MHW events |
| Model development | ML training pipeline | Historical SST | Model/baseline and evaluation metadata |
| Forecast inference | Forecast service | Latest observations and model | Forecast SST |
| Forecast risk | Risk assessment service | Forecast SST and thresholds | Forecast risk indicators |
| API and dashboard | FastAPI and Next.js | User queries and analytical outputs | Visual results |

## 11. Key Assumptions

1. NOAA OISST v2.1 is the proposed primary SST source; confirm the product version used by the implementation.
2. Copernicus Marine and ERA5 are optional supplementary data sources.
3. The standard Hobday-style event criterion is daily SST above the seasonally varying 90th percentile for at least five consecutive days.
4. Climatology and threshold calculations should preserve grid-cell information for spatial analysis.
5. Regional-mean time series cannot independently provide spatial event footprints.
6. SST forecasting and observed MHW detection are distinct workflows.
7. Daily OISST is a daily analysis product, not an instantaneous live sensor feed.
8. These flowcharts describe a logical target workflow and do not certify that every component is implemented.

## 12. References

1. Hobday, A. J., et al. (2016). *A hierarchical approach to defining marine heatwaves.* Progress in Oceanography, 141, 227–238. https://doi.org/10.1016/j.pocean.2015.12.014
2. NOAA Optimum Interpolation Sea Surface Temperature (OISST): https://www.ncei.noaa.gov/products/optimum-interpolation-sst
3. Copernicus Marine Service: https://data.marine.copernicus.eu/products
4. ERA5 reanalysis: https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels

---

**Maintenance note:** Keep `flowchart.md` consistent with `architecture.md`, `dfd.md`, `activitydiagram.md`, the actual API routes, data schemas, and model pipeline.
