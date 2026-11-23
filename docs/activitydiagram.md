# MarineLens AI — Activity Diagrams

> **Purpose:** Document the activities, decisions, and workflows involved in MarineLens AI, from SST data ingestion through MHW detection, SST forecasting, risk assessment, API delivery, and dashboard presentation.
>
> **Notation:** Activity workflows are represented with Mermaid flowcharts. Rounded nodes represent activities, diamond nodes represent decisions, and subgraphs group activities by logical actor or subsystem.
>
> **Status:** Proposed activity diagrams. Verify the workflows against the actual implementation before describing them as deployed functionality.

---

## 1. System Activity — End-to-End Workflow

This activity diagram shows the main workflow from data acquisition to dashboard output.

```mermaid
flowchart TD
    START([Start])
    A[Select data source and study region]
    B[Retrieve daily SST dataset]
    C[Validate file and metadata]
    D{Dataset valid?}
    E[Record ingestion error]
    F[Store raw dataset]
    G[Preprocess SST and perform quality checks]
    H{Processed data usable?}
    I[Record data-quality issue]
    J[Generate climatology and percentile threshold]
    K[Detect observed MHW events]
    L[Load trained SST forecasting model]
    M[Generate future SST forecast]
    N[Estimate forecast-based MHW risk]
    O[Store analytical outputs and metadata]
    P[Expose results through backend API]
    Q[Render dashboard maps, charts, and summaries]
    R([End])

    START --> A --> B --> C --> D
    D -- No --> E --> R
    D -- Yes --> F --> G --> H
    H -- No --> I --> R
    H -- Yes --> J --> K
    J --> L
    L --> M --> N
    K --> O
    N --> O
    O --> P --> Q --> R
```

**Workflow notes**
- The MHW detection and SST forecasting paths are separate analytical activities.
- Both paths can use the same quality-controlled SST data.
- Forecast-based risk assessment requires forecast SST and the corresponding climatological threshold.
- The dashboard should distinguish observed MHW events from forecast-based risk.

## 2. Data Ingestion and Preprocessing Activity

This workflow covers source retrieval, validation, and preparation of SST data.

```mermaid
flowchart TD
    START([Start])
    A[Configure source, date range, and region]
    B[Request or load source dataset]
    C{Dataset available?}
    D[Log missing data or retrieval failure]
    E[Inspect variables, dimensions, and coordinates]
    F{Expected SST variable and coordinates present?}
    G[Log unsupported dataset structure]
    H[Check units and convert SST to Celsius if required]
    I[Check timestamps, duplicates, and missing values]
    J[Apply documented quality-control policy]
    K{Data passes quality checks?}
    L[Flag or reject invalid data]
    M[Subset configured study region]
    N[Preserve metadata and write processed dataset]
    END([End])

    START --> A --> B --> C
    C -- No --> D --> END
    C -- Yes --> E --> F
    F -- No --> G --> END
    F -- Yes --> H --> I --> J --> K
    K -- No --> L --> END
    K -- Yes --> M --> N --> END
```

**Key checks**
- Expected SST variable and coordinate names.
- Correct time and coordinate dimensions.
- Unit consistency (for example, Celsius versus Kelvin).
- Duplicate or missing timestamps.
- Missing or invalid SST values.
- Longitude convention and requested geographic bounds.
- Source version and provenance metadata.

## 3. Marine Heatwave Detection Activity

This activity follows the selected Hobday et al. (2016)-style detection methodology for observed SST.

```mermaid
flowchart TD
    START([Start MHW analysis])
    A[Load quality-controlled daily SST]
    B[Select baseline period and study grid]
    C[Calculate day-of-year SST climatology]
    D[Calculate seasonally varying 90th-percentile threshold]
    E[Align daily SST with climatology and threshold]
    F[Compare observed SST against threshold]
    G{SST exceeds threshold?}
    H[Mark day as non-exceedance]
    I[Mark day as threshold exceedance]
    J[Identify consecutive exceedance periods]
    K[Apply configured short-gap joining rule]
    L{Duration meets minimum of five days?}
    M[Discard candidate period]
    N[Accept observed MHW event]
    O[Calculate duration and intensity metrics]
    P[Store event dates, location, metrics, and method metadata]
    END([End MHW analysis])

    START --> A --> B --> C --> D --> E --> F --> G
    G -- No --> H --> J
    G -- Yes --> I --> J
    J --> K --> L
    L -- No --> M --> END
    L -- Yes --> N --> O --> P --> END
```

**Important configuration**
- Historical baseline period.
- Day-of-year climatology method.
- Moving-window configuration (the Hobday et al. paper describes an 11-day window).
- Percentile method and smoothing, if used.
- Leap-day handling.
- Missing-data handling.
- Short-gap joining rule.
- Minimum event duration (five consecutive days in the standard definition).

Calculate climatology, thresholds, and events per grid cell when spatial MHW maps are required. A regional-mean SST series alone cannot describe the spatial footprint of an event.

## 4. SST Forecasting Activity

This workflow describes model development and inference. Model training should be performed as a controlled workflow, not on every dashboard request.

```mermaid
flowchart TD
    START([Start model development])
    A[Load historical processed SST]
    B[Validate temporal coverage and units]
    C[Create lag and shifted rolling features]
    D[Create chronological train, validation, and test splits]
    E[Train candidate forecasting models]
    F[Evaluate candidates on validation data]
    G[Evaluate persistence baseline]
    H{Candidate improves on baseline?}
    I[Retain persistence baseline]
    J[Select candidate model]
    K[Evaluate selected approach on held-out test data]
    L[Save model or baseline configuration, metrics, and metadata]
    END([End model development])

    START --> A --> B --> C --> D --> E --> F --> G --> H
    H -- No --> I --> K
    H -- Yes --> J --> K
    K --> L --> END
```

### Forecast inference activity

```mermaid
flowchart TD
    START([Forecast request received])
    A[Validate region and forecast horizon]
    B{Request valid?}
    C[Return validation error]
    D[Load latest available processed SST]
    E[Build inference features using past observations]
    F[Load selected model and metadata]
    G{Model and features compatible?}
    H[Return model or feature error]
    I[Generate forecast SST]
    J[Attach forecast dates, lead times, and model version]
    K[Store or return forecast output]
    END([End])

    START --> A --> B
    B -- No --> C --> END
    B -- Yes --> D --> E --> F --> G
    G -- No --> H --> END
    G -- Yes --> I --> J --> K --> END
```

**Forecasting controls**
- Use chronological splits; do not randomly shuffle time-series observations.
- Ensure lag and rolling features use only past data.
- Compare model performance against persistence.
- Report MAE and RMSE; use R² where meaningful.
- Record training period, evaluation period, forecast horizon, feature set, and model version.
- Do not retrain the model for each prediction request.

## 5. Forecast-Based MHW Risk Assessment Activity

This activity estimates whether forecast SST may exceed the MHW threshold.

```mermaid
flowchart TD
    START([Start risk assessment])
    A[Load forecast SST]
    B[Load climatological threshold for forecast dates]
    C[Align forecast dates, grid cells, and thresholds]
    D{Forecast and threshold data available?}
    E[Return insufficient-data status]
    F[Compare forecast SST with threshold]
    G{Threshold exceeded?}
    H[Label no forecast threshold exceedance]
    I[Identify consecutive forecast exceedances]
    J{Enough forecast days to assess five-day criterion?}
    K[Label potential threshold exceedance; duration not confirmed]
    L{At least five consecutive forecast days exceed threshold?}
    M[Label potential forecast MHW conditions]
    N[Label short-duration forecast exceedance]
    O[Store risk status and assessment metadata]
    END([End risk assessment])

    START --> A --> B --> C --> D
    D -- No --> E --> END
    D -- Yes --> F --> G
    G -- No --> H --> O
    G -- Yes --> I --> J
    J -- No --> K --> O
    J -- Yes --> L
    L -- Yes --> M --> O
    L -- No --> N --> O
    O --> END
```

**Interpretation rule:** A forecast indication is not an observed or confirmed MHW event. If the forecast horizon is too short to evaluate the minimum five-day duration, report threshold exceedance or potential risk without claiming that the event criterion has been satisfied.

## 6. User Request and Dashboard Activity

This workflow describes how a user request is handled by the web application and backend.

```mermaid
flowchart TD
    START([User opens dashboard])
    A[Load dashboard interface]
    B[Select region, date range, and analysis view]
    C[Send request to FastAPI]
    D[Validate query parameters]
    E{Request valid?}
    F[Return API validation error]
    G[Retrieve requested analytical data]
    H{Requested data available?}
    I[Return unavailable-data response]
    J[Prepare response with units and timestamps]
    K[Return JSON response]
    L[Render charts, maps, and event summaries]
    M[Display observed and forecast information separately]
    END([End])

    START --> A --> B --> C --> D --> E
    E -- No --> F --> END
    E -- Yes --> G --> H
    H -- No --> I --> END
    H -- Yes --> J --> K --> L --> M --> END
```

**Dashboard behaviour**
- Show the selected region and date range.
- Show the latest observation timestamp and source.
- Include units and relevant methodology/model metadata.
- Clearly separate observed SST and detected events from forecast SST and forecast risk.
- Display missing-data or stale-data states rather than silently showing misleading results.

## 7. Activity Responsibility Matrix

| Activity | Responsible component | Input | Output |
|---|---|---|---|
| Retrieve source data | Ingestion service | Source configuration | Raw SST and metadata |
| Validate and preprocess | Data processing service | Raw dataset | Processed SST |
| Calculate climatology | Scientific analysis service | Historical processed SST | Climatology |
| Calculate threshold | Scientific analysis service | Baseline SST | Percentile threshold |
| Detect MHW events | MHW detection service | Observed SST and threshold | Observed events |
| Train forecasting model | ML training pipeline | Historical SST and features | Model/baseline and evaluation metadata |
| Generate SST forecast | Forecast service | Latest observations and trained model | Forecast SST |
| Assess forecast risk | Risk assessment service | Forecast SST and threshold | Forecast risk status |
| Serve data | FastAPI backend | Stored analytical outputs and request parameters | JSON response |
| Present results | Next.js frontend | API response | Maps, charts, summaries |

## 8. Error and Exception Activities

| Condition | Expected system activity |
|---|---|
| Source file unavailable | Record ingestion failure and stop that ingestion run |
| Unexpected NetCDF structure | Record schema/metadata error; do not process silently |
| Invalid units or coordinates | Reject or explicitly transform according to configured rules |
| Insufficient baseline coverage | Flag climatology as unavailable or incomplete |
| Missing threshold values | Do not classify affected observations as valid MHW detections |
| Model artifact unavailable | Return a controlled forecast-service error or an explicitly configured baseline result |
| Incomplete inference features | Return a clear feature/data validation error |
| Forecast horizon too short | Return an insufficient-duration risk status |
| API request invalid | Return a validation error |
| Stale source data | Display the actual latest observation timestamp and freshness warning |

## 9. Scientific and Engineering Assumptions

1. The standard Hobday-style MHW criterion is daily SST above a seasonally varying 90th-percentile threshold for at least five consecutive days.
2. The baseline period, day-of-year window, smoothing, leap-day handling, missing-data policy, and gap-joining rule must be explicit and reproducible.
3. Gridded MHW analysis should preserve grid-cell-level information.
4. A regional-mean time series is useful for regional summaries but does not independently provide spatial event boundaries.
5. SST forecasting and observed MHW detection are separate processes.
6. Forecast-based MHW risk must not be presented as a confirmed observation.
7. Daily OISST is a daily analysis product, not an instantaneous live sensor feed.
8. These diagrams describe a target workflow. Confirm actual implementation, tests, and integrations before marking any activity complete.

## 10. References

1. Hobday, A. J., et al. (2016). *A hierarchical approach to defining marine heatwaves.* Progress in Oceanography, 141, 227–238. https://doi.org/10.1016/j.pocean.2015.12.014
2. NOAA Optimum Interpolation Sea Surface Temperature (OISST): https://www.ncei.noaa.gov/products/optimum-interpolation-sst
3. Copernicus Marine Service: https://data.marine.copernicus.eu/products
4. ERA5 reanalysis: https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels

---

**Maintenance note:** Keep `activitydiagram.md` consistent with `architecture.md`, `dfd.md`, the actual API routes, data schemas, and model pipeline.
