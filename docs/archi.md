```
MarineLens-AI/
│
├── backend/                         # Python + FastAPI backend
│   ├── app/
│   │   ├── main.py                  # FastAPI application entry point
│   │   ├── core/
│   │   │   ├── config.py            # Environment configuration
│   │   │   ├── logging.py           # Application logging
│   │   │   └── security.py          # Security settings (if required)
│   │   │
│   │   ├── api/
│   │   │   ├── router.py            # Register API routers
│   │   │   └── endpoints/
│   │   │       ├── health.py        # Health check
│   │   │       ├── data.py          # Dataset information
│   │   │       ├── detection.py     # MHW detection endpoints
│   │   │       ├── forecast.py      # Forecast endpoints
│   │   │       ├── dashboard.py     # Dashboard statistics
│   │   │       └── reports.py       # Report generation
│   │   │
│   │   ├── schemas/
│   │   │   ├── data.py              # Data request/response schemas
│   │   │   ├── detection.py         # MHW event schemas
│   │   │   ├── forecast.py          # Forecast schemas
│   │   │   └── report.py            # Report schemas
│   │   │
│   │   ├── services/
│   │   │   ├── data_service.py      # Data access and processing
│   │   │   ├── detection_service.py # Detection orchestration
│   │   │   ├── forecast_service.py  # Forecast orchestration
│   │   │   └── report_service.py    # Report generation
│   │   │
│   │   └── db/
│   │       ├── database.py          # Database connection
│   │       ├── models.py            # Database models
│   │       └── repository.py        # Data persistence operations
│   │
│   ├── requirements.txt             # Python dependencies
│   └── Dockerfile
│
├── ml/                              # Scientific and ML pipeline
│   ├── ingestion/
│   │   ├── noaa_oisst.py            # NOAA SST data ingestion
│   │   ├── copernicus.py            # Optional Copernicus ingestion
│   │   └── era5.py                  # Optional atmospheric data
│   │
│   ├── preprocessing/
│   │   ├── cleaning.py              # Missing values and data checks
│   │   ├── spatial_filter.py        # Indian Ocean region selection
│   │   ├── climatology.py           # Seasonal climatology
│   │   └── anomalies.py             # SST anomaly calculation
│   │
│   ├── detection/
│   │   ├── mhw_detector.py          # Percentile-based MHW detection
│   │   ├── event_metrics.py         # Duration, intensity, frequency
│   │   └── spatial_analysis.py      # Affected ocean areas
│   │
│   ├── forecasting/
│   │   ├── persistence.py           # Baseline forecasting
│   │   ├── feature_engineering.py   # Lag and seasonal features
│   │   ├── train_xgboost.py         # XGBoost training
│   │   ├── predict.py               # Forecast inference
│   │   └── train_lstm.py            # Optional LSTM experiment
│   │
│   ├── evaluation/
│   │   ├── regression_metrics.py    # MAE, RMSE
│   │   ├── classification_metrics.py# Precision, recall, F1
│   │   └── backtesting.py           # Chronological evaluation
│   │
│   ├── visualization/
│   │   ├── temperature_maps.py      # SST and anomaly maps
│   │   └── event_charts.py          # MHW trend charts
│   │
│   └── utils/
│       ├── dates.py
│       ├── paths.py
│       └── validation.py
│
├── frontend/                        # Next.js + TypeScript
│   ├── public/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx             # Main dashboard
│   │   │   ├── globals.css
│   │   │   ├── map/page.tsx         # Interactive ocean map
│   │   │   ├── events/page.tsx      # MHW event explorer
│   │   │   ├── forecasts/page.tsx   # Forecast results
│   │   │   ├── analytics/page.tsx   # Trends and comparisons
│   │   │   └── reports/page.tsx     # Reports and exports
│   │   │
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   ├── maps/
│   │   │   ├── charts/
│   │   │   ├── dashboard/
│   │   │   └── ui/
│   │   │
│   │   ├── lib/
│   │   │   ├── api.ts               # Backend API client
│   │   │   └── utils.ts
│   │   │
│   │   ├── hooks/
│   │   ├── types/
│   │   └── services/
│   │
│   ├── package.json
│   ├── .env.example
│   └── Dockerfile
│
├── data/                            # Local data; do not commit
│   ├── raw/                         # Downloaded source datasets
│   ├── interim/                     # Intermediate processing outputs
│   ├── processed/                   # Cleaned SST and anomaly data
│   └── sample/                      # Small public demo datasets
│
├── artifacts/                       # Generated outputs; do not commit
│   ├── models/                      # Trained model files
│   ├── forecasts/                   # Forecast outputs
│   ├── events/                      # Detected MHW events
│   ├── figures/                     # Generated plots and maps
│   └── reports/                     # Exported reports
│
├── notebooks/
│   ├── 01_data_exploration.ipynb
│   ├── 02_sst_preprocessing.ipynb
│   ├── 03_mhw_detection.ipynb
│   └── 04_forecast_evaluation.ipynb
│
├── scripts/
│   ├── download_data.py
│   ├── preprocess_data.py
│   ├── detect_mhw.py
│   ├── train_model.py
│   └── generate_forecast.py
│
├── tests/
│   ├── test_ingestion.py
│   ├── test_preprocessing.py
│   ├── test_detection.py
│   ├── test_forecasting.py
│   └── test_api.py
│
├── docs/
│   ├── project_synopsis.md
│   ├── system_architecture.md
│   ├── methodology.md
│   ├── api_documentation.md
│   └── references.md
│
├── .github/
│   └── workflows/
│       └── tests.yml                # CI testing
│
├── .gitignore
├── .env.example
├── docker-compose.yml
├── Makefile
└── README.md


```


