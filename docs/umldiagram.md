# MarineLens AI — UML Diagrams

> **Purpose:** Describe the structure and interactions of MarineLens AI using UML-style diagrams.
>
> **Format:** Mermaid class, use-case-style, sequence, component, and deployment diagrams. These diagrams are GitHub Markdown-compatible.
>
> **Status:** Proposed logical design. Adjust class names, interfaces, and deployment nodes to match the actual codebase before treating them as implemented.

---

## 1. UML Use Case Diagram

This diagram identifies the main actors and their interactions with the MarineLens AI platform.

```mermaid
flowchart LR
    User([Dashboard User])
    Admin([System Administrator])
    DataProvider([Oceanographic Data Providers])

    subgraph MarineLensAI[MarineLens AI Platform]
        UC1((View SST Conditions))
        UC2((Explore Study Regions))
        UC3((View Historical MHW Events))
        UC4((View Climatology and Thresholds))
        UC5((Request SST Forecast))
        UC6((View Forecast MHW Risk))
        UC7((View Model Performance))
        UC8((Manage Data Ingestion))
        UC9((Monitor Pipeline and API Health))
    end

    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5
    User --> UC6
    User --> UC7

    Admin --> UC8
    Admin --> UC9

    DataProvider --> UC8
```

**Actors**
- **Dashboard User:** explores observed SST, historical MHW events, climatology, forecasts, and model metrics.
- **System Administrator:** monitors ingestion, pipeline execution, and service health.
- **Oceanographic Data Providers:** supply SST and optional environmental datasets.

## 2. UML Class Diagram

The class diagram shows the proposed domain entities and service relationships. It is a logical model, not a claim that these exact classes already exist in the repository.

```mermaid
classDiagram
    class DataSource {
        +String sourceId
        +String name
        +String productVersion
        +String baseUrl
        +retrieveData(startDate, endDate, region)
    }

    class SSTDataset {
        +String datasetId
        +String sourceId
        +DateTime retrievedAt
        +String units
        +String spatialResolution
        +validate()
        +getRegion(bounds)
    }

    class SSTObservation {
        +Date date
        +Float latitude
        +Float longitude
        +Float sstCelsius
    }

    class StudyRegion {
        +String regionId
        +String name
        +Float minLatitude
        +Float maxLatitude
        +Float minLongitude
        +Float maxLongitude
    }

    class Climatology {
        +String climatologyId
        +String baselineStart
        +String baselineEnd
        +String method
        +calculate(dataset)
    }

    class MHWThreshold {
        +Date date
        +Float latitude
        +Float longitude
        +Float thresholdCelsius
        +Float percentile
    }

    class MHWEvent {
        +String eventId
        +Date startDate
        +Date endDate
        +Integer durationDays
        +Float maximumIntensity
        +Float meanIntensity
        +Float cumulativeIntensity
        +calculateMetrics()
    }

    class ForecastModel {
        +String modelId
        +String modelType
        +String version
        +Integer horizonDays
        +load()
        +predict(features)
    }

    class ForecastResult {
        +String forecastId
        +Date forecastDate
        +Integer leadDays
        +Float predictedSST
        +String modelVersion
    }

    class MHWForecastRisk {
        +String assessmentId
        +Date forecastDate
        +String riskStatus
        +Boolean thresholdExceeded
        +assess(forecast, threshold)
    }

    class DataProcessor {
        +validate(dataset)
        +convertUnits(dataset)
        +subsetRegion(dataset, region)
        +prepareFeatures(dataset)
    }

    class MHWDetectionService {
        +calculateClimatology(dataset)
        +calculateThreshold(dataset)
        +detectEvents(dataset, threshold)
    }

    class ForecastService {
        +train(dataset)
        +evaluate(model, dataset)
        +generateForecast(model, features)
    }

    class RiskAssessmentService {
        +compareWithThreshold(forecast, threshold)
        +classifyRisk(forecast)
    }

    class AnalyticsAPI {
        +getSST(region, dateRange)
        +getMHWEvents(region, dateRange)
        +getClimatology(region, dateRange)
        +getForecast(region, horizon)
        +getForecastRisk(region, horizon)
    }

    class Dashboard {
        +selectRegion(regionId)
        +selectDateRange(startDate, endDate)
        +renderMap(data)
        +renderCharts(data)
    }

    DataSource --> SSTDataset : provides
    SSTDataset "1" *-- "many" SSTObservation : contains
    StudyRegion --> SSTDataset : selects subset
    SSTDataset --> DataProcessor : processed by
    DataProcessor --> Climatology : input
    Climatology --> MHWThreshold : produces
    MHWDetectionService --> MHWThreshold : uses
    MHWDetectionService --> MHWEvent : detects
    SSTDataset --> ForecastService : training data
    ForecastModel --> ForecastService : used by
    ForecastService --> ForecastResult : generates
    RiskAssessmentService --> ForecastResult : evaluates
    RiskAssessmentService --> MHWThreshold : compares with
    RiskAssessmentService --> MHWForecastRisk : produces
    AnalyticsAPI --> SSTDataset : reads
    AnalyticsAPI --> MHWEvent : reads
    AnalyticsAPI --> ForecastResult : reads
    AnalyticsAPI --> MHWForecastRisk : reads
    Dashboard --> AnalyticsAPI : requests
```

## 3. UML Sequence Diagram — Observed MHW Detection

This sequence shows how a dataset is processed to produce observed MHW events.

```mermaid
sequenceDiagram
    actor Analyst
    participant UI as Next.js Dashboard
    participant API as FastAPI
    participant Data as Data Service
    participant MHW as MHW Detection Service
    participant Store as Data Store

    Analyst->>UI: Select region and date range
    UI->>API: Request MHW analysis
    API->>API: Validate request
    API->>Data: Retrieve processed SST
    Data->>Store: Read processed dataset
    Store-->>Data: SST observations
    Data-->>API: Validated SST data
    API->>MHW: Run detection with configuration
    MHW->>MHW: Calculate climatology and percentile threshold
    MHW->>MHW: Identify threshold exceedances
    MHW->>MHW: Apply duration and gap rules
    MHW->>MHW: Calculate event metrics
    MHW-->>API: Observed MHW events
    API->>Store: Persist or cache event results
    API-->>UI: Return event data and metadata
    UI-->>Analyst: Display events, charts, and map
```

## 4. UML Sequence Diagram — SST Forecast and Risk Assessment

This sequence keeps forecast generation separate from observed MHW detection.

```mermaid
sequenceDiagram
    actor User
    participant UI as Next.js Dashboard
    participant API as FastAPI
    participant Forecast as Forecast Service
    participant Model as Trained Model Store
    participant Data as Processed SST Store
    participant Risk as Risk Assessment Service
    participant Threshold as Climatology Store

    User->>UI: Request forecast for region and horizon
    UI->>API: Send forecast request
    API->>API: Validate region and horizon
    API->>Data: Retrieve latest SST observations
    Data-->>API: Historical SST
    API->>Forecast: Generate forecast
    Forecast->>Model: Load model and metadata
    Model-->>Forecast: Model artifact
    Forecast->>Forecast: Build past-only inference features
    Forecast->>Forecast: Predict future SST
    Forecast-->>API: Forecast SST and metadata
    API->>Threshold: Retrieve forecast-date thresholds
    Threshold-->>API: Climatological thresholds
    API->>Risk: Assess forecast against thresholds
    Risk->>Risk: Evaluate exceedances and duration
    Risk-->>API: Forecast MHW risk status
    API-->>UI: Forecast and risk response
    UI-->>User: Display forecast and risk indicators
```

## 5. UML Component Diagram

The component diagram shows the proposed software modules and their dependencies.

```mermaid
flowchart TB
    subgraph ExternalSystems[External Data Providers]
        NOAA[NOAA OISST]
        COP[Copernicus Marine - Optional]
        ERA[ERA5 - Optional]
    end

    subgraph Frontend[Frontend Layer]
        WEB[Next.js Web Application]
        MAP[Map Components]
        CHART[Chart Components]
    end

    subgraph Backend[Backend Layer - FastAPI]
        API[REST API Routes]
        DATA[Data Service]
        MHW[MHW Analysis Service]
        FORECAST[Forecast Service]
        RISK[Risk Assessment Service]
        SCHEMA[Request and Response Schemas]
    end

    subgraph Analytics[Scientific and ML Layer]
        PREP[Preprocessing and Quality Control]
        CLIM[Climatology and Threshold Engine]
        DETECT[MHW Detection Engine]
        FEATURES[Feature Engineering]
        MODEL[SST Forecast Model]
    end

    subgraph Storage[Storage Layer]
        RAW[(Raw NetCDF Data)]
        PROCESSED[(Processed SST Data)]
        EVENTS[(MHW Event Data)]
        ARTIFACTS[(Model Artifacts and Metadata)]
        RESULTS[(Forecasts and Metrics)]
    end

    NOAA --> RAW
    COP -. optional .-> RAW
    ERA -. optional .-> RAW

    RAW --> PREP
    PREP --> PROCESSED
    PROCESSED --> CLIM
    CLIM --> DETECT
    PROCESSED --> DETECT
    PROCESSED --> FEATURES
    FEATURES --> MODEL
    MODEL <--> ARTIFACTS
    DETECT --> EVENTS
    MODEL --> RESULTS
    CLIM --> RISK
    RESULTS --> RISK
    RISK --> RESULTS

    WEB --> API
    API --> SCHEMA
    API --> DATA
    API --> MHW
    API --> FORECAST
    API --> RISK
    DATA --> PROCESSED
    MHW --> EVENTS
    FORECAST --> MODEL
    RISK --> RESULTS
    WEB --> MAP
    WEB --> CHART
```

## 6. UML Deployment Diagram

This is a conceptual deployment view. Actual hosting providers, databases, and network boundaries should be updated to match the deployment configuration.

```mermaid
flowchart TB
    USER[User Browser]

    subgraph Cloud[Cloud or Hosting Environment]
        subgraph FrontendNode[Frontend Runtime]
            NEXT[Next.js Application]
        end

        subgraph BackendNode[Backend Runtime]
            FASTAPI[FastAPI Application]
            SERVICES[Scientific and ML Services]
        end

        subgraph StorageNode[Data and Artifact Storage]
            DATA[(Processed Data Store)]
            MODEL[(Model Artifact Store)]
            OUTPUT[(Events and Forecast Outputs)]
        end
    end

    subgraph Providers[External Data Providers]
        NOAA[NOAA OISST]
        COP[Copernicus Marine - Optional]
        ERA[ERA5 - Optional]
    end

    USER -->|HTTPS| NEXT
    NEXT -->|HTTPS REST / JSON| FASTAPI
    FASTAPI --> SERVICES
    SERVICES <--> DATA
    SERVICES <--> MODEL
    SERVICES <--> OUTPUT
    NOAA -->|Dataset retrieval| DATA
    COP -. optional .-> DATA
    ERA -. optional .-> DATA
```

## 7. UML State Diagram — MHW Event Lifecycle

This state diagram represents the lifecycle of an observed candidate event during detection. It does not represent a forecast as an observed event.

```mermaid
stateDiagram-v2
    [*] --> Monitoring
    Monitoring --> ThresholdExceeded: SST exceeds daily threshold
    ThresholdExceeded --> CandidateEvent: Consecutive exceedance begins
    CandidateEvent --> CandidateEvent: Further exceedance day
    CandidateEvent --> GapCheck: Threshold not exceeded
    GapCheck --> CandidateEvent: Gap allowed by configured rule
    GapCheck --> DurationCheck: Gap rule ends candidate period
    CandidateEvent --> DurationCheck: Candidate period ends
    DurationCheck --> Qualified: Duration meets minimum criterion
    DurationCheck --> Rejected: Duration below minimum criterion
    Qualified --> MetricsCalculated: Calculate event metrics
    MetricsCalculated --> Stored: Persist event and metadata
    Rejected --> Monitoring
    Stored --> Monitoring
```

## 8. UML Activity Diagram — User Forecast Request

```mermaid
flowchart TD
    A([Start])
    B[User selects region and forecast horizon]
    C[Frontend sends request to API]
    D[API validates request]
    E{Valid request?}
    F[Return validation error]
    G[Load latest available observations]
    H[Build inference features]
    I[Load trained model]
    J{Model and features available?}
    K[Return controlled forecast error]
    L[Generate forecast SST]
    M[Load climatological thresholds]
    N[Assess forecast MHW risk]
    O[Return forecast and risk response]
    P[Display forecast in dashboard]
    Q([End])

    A --> B --> C --> D --> E
    E -- No --> F --> Q
    E -- Yes --> G --> H --> I --> J
    J -- No --> K --> Q
    J -- Yes --> L --> M --> N --> O --> P --> Q
```

## 9. Domain Relationships and Design Notes

- **DataSource** identifies the origin and product metadata for a dataset.
- **SSTDataset** represents a collection of observations with temporal and spatial coordinates.
- **StudyRegion** defines the geographic subset used by analysis requests.
- **Climatology** and **MHWThreshold** represent the seasonal reference and threshold used by the MHW detector.
- **MHWEvent** represents an event detected from observed SST.
- **ForecastModel** represents a trained forecasting artifact and its configuration.
- **ForecastResult** stores predicted SST values and forecast metadata.
- **MHWForecastRisk** represents a forecast-derived risk assessment, not a confirmed observed event.
- **AnalyticsAPI** exposes validated outputs to the frontend.

The class diagram is conceptual. The implementation may use Python modules, Pydantic schemas, database tables, or data-transfer objects rather than one class per concept.

## 10. Design and Implementation Constraints

1. Keep observed MHW detection independent from SST forecasting.
2. Keep forecast-based risk clearly distinguished from observed event records.
3. Preserve spatial coordinates for grid-cell-level MHW analysis.
4. Store source provenance, units, timestamps, and methodology configuration.
5. Use chronological validation for time-series models and prevent feature leakage.
6. Compare forecasting models with a persistence baseline.
7. Return model version, forecast horizon, and input-data timestamp with forecast responses.
8. Use controlled API errors when data, model artifacts, or required features are unavailable.
9. Do not describe optional data sources or conceptual deployment nodes as active integrations unless they are implemented.

## 11. References

1. Hobday, A. J., et al. (2016). *A hierarchical approach to defining marine heatwaves.* Progress in Oceanography, 141, 227–238. https://doi.org/10.1016/j.pocean.2015.12.014
2. NOAA Optimum Interpolation Sea Surface Temperature (OISST): https://www.ncei.noaa.gov/products/optimum-interpolation-sst
3. Copernicus Marine Service: https://data.marine.copernicus.eu/products
4. ERA5 reanalysis: https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels

---

**Maintenance note:** Keep `umldiagram.md` consistent with `architecture.md`, `dfd.md`, `activitydiagram.md`, `flowchart.md`, actual API schemas, and the implemented repository structure.
