# System Architecture

## Status
This is a proposed logical architecture. Verify each component against the repository before describing it as implemented.

## Components
1. **Data sources:** NOAA OISST and, where justified, supplementary products.
2. **Ingestion:** Reads/downloads source files and records provenance.
3. **Processing:** Validates NetCDF metadata, applies spatial subsets, and prepares SST time series.
4. **Scientific analysis:** Calculates climatology, anomalies, and MHW events.
5. **Forecasting:** Trains and evaluates models for a defined prediction target.
6. **Backend API:** Exposes validated data and analysis outputs.
7. **Frontend:** Presents maps, time series, event summaries, and forecast results.
8. **Storage:** Stores raw/processed data, model artifacts, and application metadata appropriately.

## Logical data flow

```text
SST / Climate Datasets
        |
        v
  Data Ingestion
        |
        v
Validation and Preprocessing
        |
   +----+----+
   |         |
   v         v
SST Analysis  Feature Engineering
   |         |
   v         v
MHW Detection Forecasting
   |         |
   +----+----+
        |
        v
 Processed Outputs
        |
        v
    Backend API
        |
        v
 Next.js Frontend
```

## Suggested repository layout

```text
MarineLens-AI/
├── backend/
├── frontend/
├── data/
│   ├── raw/
│   ├── processed/
│   └── external/
├── notebooks/
├── ml/
│   ├── preprocessing/
│   ├── detection/
│   ├── forecasting/
│   └── evaluation/
├── docs/
├── tests/
├── scripts/
├── .env.example
└── README.md
```

## Technology options

| Layer | Candidate technologies |
|---|---|
| Scientific processing | Python, NumPy, Pandas, Xarray |
| NetCDF | netCDF4, h5netcdf |
| Machine learning | Scikit-learn, XGBoost |
| Backend | FastAPI |
| Frontend | Next.js, React, TypeScript |
| Visualization | Plotly, Recharts |
| Geospatial display | React-Leaflet |
| Storage | Object/file storage; PostgreSQL for application metadata if needed |

Only list technologies as implemented after confirming they are present and used. Keep large raw NetCDF files out of ordinary Git history.
