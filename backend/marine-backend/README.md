# MarineLens AI — Backend Engine

> High-Performance, Scientifically Documented Backend for Marine Heatwave (MHW) Detection, Sea Surface Temperature (SST) Analysis, and AI Forecasting for the Arabian Sea, Bay of Bengal, and the North Indian Ocean.

---

## 1. Architecture & Overview

The MarineLens AI backend is built on **FastAPI**, **SQLAlchemy 2.0**, and **Xarray/NetCDF4**, delivering modular, asynchronous, and scientifically rigorous services. It serves both the Next.js frontend application (`frontend/marine-frontend`) and external oceanographic researchers via standard REST/JSON endpoints.

### Logical Data Flow

```text
 NOAA OISST v2.1 (AVHRR Daily 0.25°)
                 │
                 ▼
     Dataset Ingestion & Slicing (Xarray)
                 │
        ┌────────┴────────┐
        ▼                 ▼
 Climatology & 90th Pct   Chronological Feature
 (Hobday et al. 2016)     Engineering (Lags, DOY)
        │                 │
        ▼                 ▼
 MHW Detection Engine     AI Forecast Pipeline
 (Duration, Intensity,    (Persistence, Ridge,
  Category I-IV)          Random Forest, XGBoost)
        │                 │
        └────────┬────────┘
                 ▼
        PostgreSQL / Neon DB / SQLite
                 │
                 ▼
       FastAPI ASGI Router (/api/v1)
                 │
                 ▼
       Next.js 15+ Frontend Client
```

---

## 2. Technology Stack

- **Python 3.11+ / 3.13**
- **FastAPI 0.115+**: Modern async web framework with automatic OpenAPI documentation.
- **Pydantic v2**: High-throughput schema validation and serialization.
- **SQLAlchemy 2.0**: Relational database ORM with async/sync capabilities.
- **PostgreSQL / Neon DB**: Production database with SQLite fallback for local development.
- **Alembic**: Migration version control and automated schema evolution.
- **Xarray, NetCDF4 & h5netcdf**: Multi-dimensional NetCDF dataset discovery, slicing, and coordinate transformation.
- **NumPy, Pandas & SciPy**: Scientific vector calculations and moving-window smoothing.
- **Scikit-Learn & Joblib**: Regressors, chronologically validated models, and artifact serialization.
- **PyJWT & Cryptography**: Clerk JWT verification for secure access control.
- **Pytest & HTTPX TestClient**: Automated unit and integration testing suite.

---

## 3. Project Directory Structure

```text
backend/marine-backend/
├── app/
│   ├── main.py                          # Application entry point, CORS & exception handlers
│   ├── core/
│   │   ├── config.py                    # Pydantic v2 BaseSettings & environment loader
│   │   ├── database.py                  # Database engine, SessionLocal & health checks
│   │   ├── security.py                  # Clerk JWT verification & AuthUser dependency
│   │   └── logging.py                   # Structured logging with secret masking
│   ├── api/
│   │   └── v1/
│   │       ├── router.py                # Aggregated v1 API router
│   │       └── endpoints/
│   │           ├── health.py            # /health, /health/database, /health/system
│   │           ├── dashboard.py         # /dashboard/summary, /overview
│   │           ├── datasets.py          # /datasets, /data-sources, /datasets/status
│   │           ├── sst.py               # /sst, /sst/timeseries, /observations/point, /observations/sst
│   │           ├── heatwaves.py         # /heatwaves/detect, /events/detect, /events, /heatwaves/statistics
│   │           ├── forecasting.py       # /forecast/train, /forecasts, /forecast/predict, /forecast/history
│   │           ├── analytics.py         # /analysis/historical, /analytics/historical
│   │           ├── indicators.py        # /indicators (chlorophyll, DHW, bleaching alert, salinity)
│   │           ├── maps.py              # /maps/regions, /maps/sst, /maps/heatwaves (GeoJSON)
│   │           └── reports.py           # /reports, /reports/export (JSON / CSV)
│   ├── models/                          # SQLAlchemy 2.0 ORM Entities
│   │   ├── base.py                      # Audit timestamp mixin
│   │   ├── dataset.py                   # Dataset & DatasetProcessingJob
│   │   ├── observation.py               # SSTObservation & SSTSummary
│   │   ├── heatwave.py                  # MarineHeatwaveEvent
│   │   ├── forecast.py                  # MLModel, ModelEvaluation & Forecast
│   │   └── report.py                    # AnalysisReport
│   ├── schemas/                         # Pydantic v2 Schemas
│   │   ├── common.py                    # Health & error responses
│   │   ├── dataset.py                   # Data sources & dataset metadata
│   │   ├── sst.py                       # Daily observations & point inspector
│   │   ├── heatwave.py                  # Hobday detection parameters & event structures
│   │   ├── forecast.py                  # Prediction points, confidence bounds & model metrics
│   │   ├── indicator.py                 # Ecological metrics
│   │   ├── dashboard.py                 # Overview KPIs & summary cards
│   │   └── report.py                    # Report configuration & response
│   ├── services/                        # Core Business & Scientific Logic
│   │   ├── dataset_service.py           # NetCDF loader, spatial slicer & synthetic benchmark generator
│   │   ├── sst_service.py               # SST aggregations, anomalies & point inspector
│   │   ├── mhw_detection_service.py     # Rigorous Hobday et al. (2016) MHW detection engine
│   │   ├── forecasting_service.py       # Multi-horizon forecast coordinator
│   │   ├── analytics_service.py         # Historical trends (1982-2025) & seasonal statistics
│   │   └── report_service.py            # Summary narrative compilation & CSV/JSON export
│   ├── ml/                              # Machine Learning Pipeline
│   │   ├── preprocessing.py             # Autoregressive lags, rolling stats & sinusoidal DOY encoding
│   │   ├── train.py                     # Chronological split training (Persistence, Ridge, RF, XGBoost)
│   │   ├── predict.py                   # Recursive multi-day trajectory & confidence interval generator
│   │   └── evaluation.py                # MAE, RMSE, R2, precision, recall & F1-score
│   ├── data/
│   │   └── regions.py                   # Canonical region definitions (NIO, AS, BoB, EIO, LAK, AND)
│   └── utils/
│       └── geojson.py                   # GeoJSON FeatureCollection builders
├── tests/                               # 100% Automated Pytest Suite (22 Tests)
│   ├── conftest.py                      # Test client & test fixtures
│   ├── test_health.py
│   ├── test_sst.py
│   ├── test_mhw_detection.py
│   ├── test_forecasting.py
│   ├── test_maps.py
│   ├── test_reports.py
│   └── test_datasets.py
├── migrations/                          # Alembic Database Migrations
├── requirements.txt
├── .env.example
├── Dockerfile
└── README.md
```

---

## 4. Scientific Methodology

### Hobday et al. (2016) Marine Heatwave Detection

A Marine Heatwave (MHW) is defined as a discrete, prolonged, anomalously warm water event at a particular location.
The backend engine implements:

1. **Configurable Baseline Climatology**:
   - `1991-2020`: WMO Modern Standard Climatological Normal.
   - `1982-2011`: Traditional 30-year satellite baseline period.
2. **Day-of-Year Climatology & Percentile Threshold**:
   - For every calendar day $j \in [1, 366]$, an **11-day moving window** ($j \pm 5$ days) across all baseline years is pooled.
   - The climatological mean $T_{clim}(j)$ and 90th-percentile threshold $T_{90}(j)$ are computed.
   - A **31-day moving average filter** with circular boundary wrapping is applied to ensure seasonal smoothness.
   - Leap day (Feb 29 / DOY 366) is mapped to Feb 28 window.
3. **Detection Criteria**:
   - Daily SST exceeds $T_{90}$ for $\ge 5$ consecutive days.
   - Short breaks of $\le 2$ days (configurable via `maxGapDays`) are bridged into a single continuous event.
4. **Intensity Metrics**:
   - **Duration ($D$)**: Total days of exceedance.
   - **Maximum Intensity ($i_{max}$)**: Maximum temperature above climatology: $\max(T(t) - T_{clim}(t))$.
   - **Mean Intensity ($i_{mean}$)**: Mean temperature above climatology across event duration.
   - **Cumulative Intensity ($i_{cum}$)**: Integrated thermal stress $\sum (T(t) - T_{clim}(t))$ in $^{\circ}\text{C}\cdot\text{days}$.
5. **Hobday et al. (2018) Category Taxonomy**:
   - Threshold Difference: $\Delta T = T_{90} - T_{clim}$
   - Intensity Multiplier: $M = i_{max} / \Delta T$
   - **Moderate (Category I)**: $1.0 \le M < 2.0$
   - **Strong (Category II)**: $2.0 \le M < 3.0$
   - **Severe (Category III)**: $3.0 \le M < 4.0$
   - **Extreme (Category IV)**: $M \ge 4.0$

---

## 5. Machine Learning Forecasting Pipeline

### Prevention of Temporal Data Leakage
- **No Random Shuffling**: Splits are strictly chronological (e.g. 1982–2018 train, 2019–2024 validation).
- **Causal Feature Engineering**: Feature transformations are strictly fitted on the train split.

### Features Engineered
- Autoregressive SST lags: $t-1, t-3, t-7, t-14$
- Anomaly lags: $(T - T_{clim})_{t-1}, (T - T_{clim})_{t-7}$
- Rolling statistics: 7-day rolling mean, 7-day rolling standard deviation
- Seasonal harmonics: $\sin\left(\frac{2\pi \cdot \text{DOY}}{365.25}\right), \cos\left(\frac{2\pi \cdot \text{DOY}}{365.25}\right)$
- Climatological expected mean for target day

### Models Supported
1. **Climatological Persistence Baseline**: Predicts future SST using current anomaly and future seasonal climatology delta.
2. **Autoregressive Ridge Linear Regressor**: Regularized linear model for baseline benchmarking.
3. **Random Forest Regressor**: Non-linear tree ensemble capturing complex ocean-atmosphere lags.
4. **XGBoost Regressor**: Gradient-boosted decision trees for tabular temperature projections.

---

## 6. Installation & Local Setup

### Prerequisites
- Python 3.11+
- Git

### 1. Clone & Enter Backend Directory
```bash
cd backend/marine-backend
```

### 2. Create and Activate Virtual Environment
```bash
# Windows PowerShell
python -m venv .venv
.\.venv\Scripts\Activate.ps1

# Linux / macOS
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install Dependencies
```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 4. Configure Environment
```bash
cp .env.example .env
```
Key configuration parameters:
| Parameter | Default | Description |
|---|---|---|
| `DATABASE_URL` | `sqlite:///./marinelens.db` | Connection string (PostgreSQL / Neon DB / SQLite) |
| `CORS_ORIGINS` | `["http://localhost:3000"]` | Allowed web origins |
| `CLERK_SECRET_KEY` | *(Optional in dev)* | Clerk API secret for token verification |
| `DEFAULT_CLIMATOLOGY_PERIOD` | `1991-2020` | Baseline climatology period |

### 5. Run Database Migrations
```bash
python -m alembic upgrade head
```

### 6. Start the API Server
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```
- Interactive Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)
- Interactive ReDoc: [http://localhost:8000/redoc](http://localhost:8000/redoc)
- Health check: [http://localhost:8000/health](http://localhost:8000/health)

---

## 7. API Endpoint Inventory

All endpoints are versioned under `/api/v1` and provide dual routing (both RESTful resource paths and direct frontend aliases):

| Method | Endpoint | Description | Frontend Client Target |
|---|---|---|---|
| `GET` | `/health` | Service health check | `apiClient.checkHealth()` |
| `GET` | `/health/database` | Database connectivity status | Health monitoring |
| `GET` | `/health/system` | Detailed system and storage status | System monitor |
| `GET` | `/overview` | Overview KPI metric cards | `marineService.getOverviewMetrics()` |
| `GET` | `/dashboard/summary` | Full aggregated dashboard data | Dashboard view |
| `GET` | `/data-sources` | Catalog of satellite/reanalysis datasets | `marineService.getDataSources()` |
| `GET` | `/observations/sst` | Daily SST observations time-series | `marineService.getDailyObservations()` |
| `GET` | `/observations/point` | Specific coordinate inspection & sparkline | `marineService.inspectPoint(lat, lon)` |
| `GET` | `/sst/statistics` | Regional SST summary statistics | SST analysis |
| `POST` | `/events/detect` | Run Hobday et al. (2016) MHW detection | `marineService.runDetection(params)` |
| `GET` | `/events` | List detected MHW events | `marineService.getEvents(region)` |
| `POST` | `/forecasts` | Run multi-day AI forecast | `marineService.runForecast(params)` |
| `POST` | `/forecast/train` | Train baseline or machine learning model | Model training pipeline |
| `GET` | `/forecast/history` | List registered forecast models & metrics | Model catalog |
| `GET` | `/analysis/historical` | Multi-decadal stats & warming rates | `marineService.getHistoricalStats()` |
| `GET` | `/indicators` | Ecological points (chlorophyll, DHW, salinity)| `marineService.getEcologicalIndicators()` |
| `GET` | `/maps/regions` | GeoJSON polygons for study regions | Map region overlay |
| `GET` | `/maps/sst` | GeoJSON points for spatial SST field | Map thermal layer |
| `GET` | `/maps/heatwaves` | GeoJSON points for active MHW footprints | Map event markers |
| `POST` | `/reports` | Generate research diagnostic report | `marineService.generateReport(config)` |
| `GET` | `/reports/export` | Download report or data as CSV / JSON | Data exporter |

---

## 8. Running Automated Tests

The backend includes a comprehensive automated test suite testing health checks, database connectivity, NetCDF discovery, spatial slicing, Hobday detection logic, ML training/prediction, and CSV exports.

Run all tests:
```bash
python -m pytest tests -v
```

Expected output:
```text
tests/test_datasets.py::test_get_data_sources PASSED
tests/test_datasets.py::test_get_dataset_status PASSED
tests/test_forecasting.py::test_get_forecast_models PASSED
tests/test_forecasting.py::test_run_forecast_endpoint PASSED
tests/test_forecasting.py::test_train_model_endpoint PASSED
tests/test_health.py::test_root_health PASSED
tests/test_health.py::test_api_v1_health PASSED
tests/test_health.py::test_database_health PASSED
tests/test_health.py::test_system_health PASSED
tests/test_maps.py::test_get_map_regions PASSED
tests/test_maps.py::test_get_map_sst PASSED
tests/test_maps.py::test_get_map_heatwaves PASSED
tests/test_mhw_detection.py::test_hobday_5_day_criterion PASSED
tests/test_mhw_detection.py::test_hobday_gap_allowance_joining PASSED
tests/test_mhw_detection.py::test_hobday_category_classification PASSED
tests/test_mhw_detection.py::test_mhw_detection_endpoint PASSED
tests/test_reports.py::test_generate_report PASSED
tests/test_reports.py::test_export_report_csv PASSED
tests/test_sst.py::test_get_daily_observations PASSED
tests/test_sst.py::test_inspect_point PASSED
tests/test_sst.py::test_inspect_point_invalid_coordinates PASSED
tests/test_sst.py::test_sst_statistics PASSED

======================== 22 passed in 1.45s ========================
```

---

## 9. Docker Deployment

### Build the Image
```bash
docker build -t marinelens-backend:latest .
```

### Run the Container
```bash
docker run -d -p 8000:8000 \
  --name marinelens-api \
  -e ENVIRONMENT=production \
  -e DATABASE_URL=sqlite:///./marinelens.db \
  marinelens-backend:latest
```

---

## 10. Frontend Integration

In `frontend/marine-frontend/.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_DEMO_MODE=false
```

When `NEXT_PUBLIC_DEMO_MODE=false`, the Next.js frontend directly requests live responses from the FastAPI backend. If the backend is offline, the frontend's centralized `apiClient` gracefully catches network errors without application crashes.

