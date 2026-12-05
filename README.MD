# MarineLens AI

**An AI-Based Marine Heatwave Detection and Forecasting System**

MarineLens AI is a B.Tech major project for studying marine heatwaves in the northern Indian Ocean, with an initial focus on the **Arabian Sea** and the **Bay of Bengal**. The project combines historical sea surface temperature (SST) analysis, percentile-based event detection, and experimental machine learning forecasts. An interactive dashboard is planned for exploring regional temperatures, detected events, and forecast performance.

**Project status — In development.** The sections below describe the planned research workflow and application architecture.

## Table of Contents

- [Project Scope](#project-scope)
- [Scientific Method](#scientific-method)
- [Data Sources](#data-sources)
- [System Architecture](#system-architecture)
- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure)
- [Local Development](#local-development)
- [Model Evaluation](#model-evaluation)
- [Limitations and Future Work](#limitations-and-future-work)
- [Contributing](#contributing)
- [Major Project Team](#major-project-team)
- [References](#references)
- [License](#license)

## Project Scope

A fixed temperature threshold can miss unusual warming in cooler waters or flag routine seasonal warmth in warmer waters. MarineLens AI will use local seasonal thresholds so historical events can be evaluated in their regional and seasonal context.

| Component | Planned capability |
| --- | --- |
| SST analysis | Inspect daily SST and anomalies by location, region, and date. |
| Heatwave detection | Identify historical events and report their frequency, duration, and intensity. |
| Experimental forecasting | Compare XGBoost with a persistence baseline at 7-, 14-, and 30-day horizons. |
| Geospatial dashboard | Present maps, time series, event summaries, and forecast evaluation by basin and horizon. |

## Scientific Method

1. **Prepare observations.** Subset daily gridded SST, check units and timestamps, and retain land masks and missing-data flags. Record region boundaries, source version, valid dates, and processing settings.
2. **Calculate the seasonal reference.** Estimate the seasonal mean and 90th-percentile threshold from a documented climatology period. Calculate each SST anomaly as the difference between observed SST and the corresponding seasonal mean.
3. **Detect historical events.** Apply the method described by Hobday et al. [1]. Identify runs in which daily SST exceeds the seasonal 90th-percentile threshold for at least five consecutive days. Document leap-day, missing-data, and short-gap merging rules. Calculate mean, peak, and cumulative intensity relative to the seasonal mean.
4. **Evaluate forecasts.** Use past observations and calendar features to forecast SST anomalies, with the latest available anomaly as the persistence baseline. A single forecast value can indicate threshold exceedance on its valid date. Estimating event risk requires a forecast trajectory or an explicitly defined event classifier to account for duration.

## Data Sources

| Source | Intended use |
| --- | --- |
| [NOAA OISST v2.1][oisst] | Primary dataset for daily gridded SST at 0.25° resolution [2]. |
| [Copernicus Marine Data Store][copernicus] | Potential supplementary oceanographic products. |
| [ERA5 reanalysis][era5] | Potential atmospheric predictors [4]. |
| [NASA Ocean Color][ocean-color] | Potential chlorophyll-a data for exploratory analysis. |
| [NOAA Coral Reef Watch][coral-reef] | Potential coral thermal-stress indicators. |

Supplementary integrations depend on data coverage, resolution, and validation requirements.

## System Architecture

The proposed system processes historical detection and experimental forecasts through separate workflows. The API serves their outputs to a common dashboard.

```mermaid
flowchart TD
    S["Daily SST data"] --> P["Validation and climatology"]
    P --> D["Historical event detection"]
    P --> F["Forecasting and evaluation"]
    D --> A["FastAPI service"]
    F --> A
    A --> W["Next.js dashboard"]
```

## Technology Stack

| Layer | Proposed technologies |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS, shadcn/ui |
| Backend | Python, FastAPI |
| Scientific processing | Xarray, NumPy, Pandas, NetCDF |
| Forecasting and evaluation | XGBoost, scikit-learn |
| Maps and charts | React Leaflet, OpenStreetMap, Plotly or Recharts |

## Repository Structure

The following layout reflects the project design. Confirm paths against your checkout before running setup commands.

```text
MarineLens-AI/
├── frontend/    # Dashboard and visualization components
├── backend/     # API, request schemas, and services
├── ml/          # Ingestion, detection, forecasting, and evaluation
├── data/        # Local raw inputs, processed outputs, and samples
├── notebooks/   # Exploratory analysis and experiments
├── scripts/     # Data preparation and workflow commands
├── tests/       # Scientific and application checks
├── docs/        # Project documentation
└── README.md
```

## Local Development

The commands below assume the proposed structure, an npm-based frontend, and a FastAPI entry point at `backend/app/main.py`. Use the dependency manifests and environment examples from your checkout as the source of truth.

### Prerequisites

- Git
- Node.js and npm compatible with the frontend manifest
- Python 3.11 or a version supported by the backend dependencies

### Clone the Repository

```bash
git clone https://github.com/Ashwinchauhan89/MarineLens-AI.git
cd MarineLens-AI
```

### Start the Backend

From the repository root, create a virtual environment.

```bash
cd backend
python -m venv .venv
```

Activate it with `source .venv/bin/activate` on macOS or Linux, or `.\.venv\Scripts\Activate.ps1` in Windows PowerShell. Then install dependencies and start the API.

```bash
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

The API documentation is available at [localhost:8000/docs](http://localhost:8000/docs) when interactive documentation is enabled.

### Start the Frontend

In a second terminal, switch to the `frontend` directory and install dependencies. Use `npm ci` when a compatible lockfile is available.

```bash
cd frontend
npm install
```

If the frontend uses `NEXT_PUBLIC_API_BASE_URL`, set it in `frontend/.env.local` to the API URL and route prefix configured by the backend. For example, `http://localhost:8000/api/v1` applies when the API exposes that prefix. Keep credentials in server-only configuration.

```bash
npm run dev
```

Open the development URL printed in the terminal, typically [localhost:3000](http://localhost:3000).

### Prepare the Data

Obtain a daily NOAA OISST NetCDF subset for the study regions and date range. Store it in the raw-data directory configured for your checkout. Keep input files, region bounds, and processing settings available locally so results can be reproduced. Exclude large datasets and generated artifacts from version control.

## Model Evaluation

Use chronological training, validation, and test periods. Fit preprocessing and select model settings without using the held-out test period. Exclude examples whose forecast targets cross a split boundary, and score XGBoost and persistence on the same issue dates and observations.

| Output | Evaluation |
| --- | --- |
| Historical detection | Compare event boundaries and intensity with the reference implementation [3] using identical settings. |
| SST anomaly forecasts | Report mean absolute error (MAE) and root mean square error (RMSE) in °C for each basin and horizon. |
| Heatwave-risk classification | Report precision, recall, F1-score, and event counts using a documented matching rule. |

Record the evaluation period, data coverage, model settings, and baseline results with each experiment. Measured forecast performance is pending.

## Limitations and Future Work

- The 0.25° OISST grid supports regional analysis. Nearshore and subsurface conditions require observations or products with appropriate coverage.
- Event counts and intensities depend on the climatology period and missing-data rules. Report those settings alongside each analysis.
- Forecasts are experimental and intended for research and education. Longer horizons require separate validation.
- Future work includes evaluating supplementary predictors, testing LSTM models, quantifying forecast uncertainty, and exploring ecological indicators where compatible datasets are available.

## Contributing

Create a focused feature branch, verify the affected workflow, and describe the change and its validation in the pull request. For scientific changes, record the dataset version, evaluation dates, and any changes to detection or scoring rules.

## Major Project Team

| Role | Name |
| --- | --- |
| Student | Ashwin Chauhan |
| Student | Sagar Panchal |
| Student | Rani Kankhi |
| Project guide | Prof. Priyanka Rathod |

**Department of Computer Science & Engineering**  
**Prashanti Institute of Technology & Science, Ujjain, Madhya Pradesh**  
B.Tech Major Project, Session 2026–2027

## References

1. Hobday, A. J., et al. (2016). *A hierarchical approach to defining marine heatwaves*. Progress in Oceanography, 141, 227–238. [DOI](https://doi.org/10.1016/j.pocean.2015.12.014)
2. NOAA National Centers for Environmental Information. *Optimum Interpolation Sea Surface Temperature, Version 2.1*. [Dataset documentation][oisst]
3. Oliver, E. C. J., et al. *marineHeatWaves: Python implementation for detecting and analyzing marine heatwaves*. [GitHub repository](https://github.com/ecjoliver/marineHeatWaves)
4. Hersbach, H., et al. (2020). *The ERA5 global reanalysis*. Quarterly Journal of the Royal Meteorological Society, 146, 1999–2049. [DOI](https://doi.org/10.1002/qj.3803)
5. Chen, T., and Guestrin, C. (2016). *XGBoost: A scalable tree boosting system*. Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining, 785–794. [DOI](https://doi.org/10.1145/2939672.2939785)

## License

Consult the repository's license file or contact the maintainers for reuse permissions. External datasets are governed by their providers' terms.

[oisst]: https://www.ncei.noaa.gov/products/optimum-interpolation-sst
[copernicus]: https://data.marine.copernicus.eu/
[era5]: https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels
[ocean-color]: https://oceancolor.gsfc.nasa.gov/
[coral-reef]: https://coralreefwatch.noaa.gov/
