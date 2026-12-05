# MarineLens AI

### An AI-Based Marine Heatwave Detection and Forecasting System

**MarineLens AI** is an AI/ML-powered research platform designed to analyze Sea Surface Temperature (SST), detect Marine Heatwave (MHW) events, investigate historical ocean temperature patterns, and explore experimental short-term forecasts. The project focuses on the Indian Ocean, particularly the Arabian Sea and the Bay of Bengal.

The platform combines oceanographic datasets, scientific event-detection methods, machine learning, and interactive geospatial visualization to support marine climate research and data-driven analysis.

---

## Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Objectives](#objectives)
- [Key Features](#key-features)
- [Scientific Background](#scientific-background)
- [System Architecture](#system-architecture)
- [Technology Stack](#technology-stack)
- [Data Sources](#data-sources)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [Configuration](#configuration)
- [Model Evaluation](#model-evaluation)
- [Limitations](#limitations)
- [Future Scope](#future-scope)
- [Contributing](#contributing)
- [References](#references)
- [License](#license)

## Overview

Marine heatwaves are prolonged periods of unusually high sea surface temperatures that can affect marine ecosystems, fisheries, coral reefs, and oceanographic processes.

MarineLens AI aims to provide a unified environment for studying these events through historical temperature analysis, threshold-based detection, experimental forecasting, and interactive visualization.

The system is designed to support:

- Historical analysis of marine heatwave events.
- Visualization of SST and SST anomalies.
- Identification of event duration and intensity.
- Experimental forecasting of future SST conditions.
- Geospatial exploration of affected marine regions.
- Comparison of temperature patterns with selected ecological indicators, where data are available.

The initial geographical focus is the northern Indian Ocean, with particular attention to the Arabian Sea and Bay of Bengal.

## Problem Statement

Marine heatwave analysis requires access to reliable oceanographic observations, scientifically defined event-detection methods, and tools for examining spatial and temporal patterns.

Raw satellite and reanalysis datasets can be difficult to process and interpret without specialized workflows. In addition, forecasting marine heatwaves involves uncertainty arising from ocean dynamics, atmospheric variability, data limitations, and model performance.

MarineLens AI addresses these challenges by proposing an integrated platform for data preprocessing, event detection, historical analysis, experimental forecasting, and interactive presentation of results.

## Objectives

1. Collect and preprocess historical Sea Surface Temperature datasets.
2. Implement a scientifically established method for detecting marine heatwaves.
3. Analyze event frequency, duration, and intensity.
4. Develop and evaluate baseline machine learning models for experimental forecasting.
5. Visualize ocean temperature patterns using interactive maps and charts.
6. Support comparative analysis across selected marine regions.
7. Provide transparent information about data sources, model performance, and uncertainty.

## Key Features

### 1. Sea Surface Temperature Monitoring

- Visualize SST and SST anomaly data.
- Explore selected ocean regions and historical periods.
- Display temperature units, timestamps, and data availability.

### 2. Marine Heatwave Detection

- Identify candidate marine heatwave events.
- Calculate event duration and intensity metrics.
- Present detected events through timelines, tables, and maps.
- Support historical event analysis.

### 3. Experimental Forecasting

- Explore short-term SST or SST anomaly forecasts.
- Compare baseline models with machine learning approaches.
- Evaluate predictions using appropriate validation metrics.
- Display forecast uncertainty when supported by the model.

### 4. Historical Analytics

- Analyze annual event frequency.
- Examine marine heatwave duration and intensity.
- Compare temporal patterns across selected regions.
- Visualize historical SST anomalies.

### 5. Interactive Geospatial Dashboard

- Explore the Arabian Sea and Bay of Bengal.
- Display available temperature and event layers.
- Inspect selected locations and associated observations.
- Present charts and summary metrics through a unified interface.

### 6. Data Transparency

- Identify the datasets used in each analysis.
- Distinguish observed data from demonstration data.
- Display model limitations and validation information.
- Support export of analysis results where implemented.

## Scientific Background

### Sea Surface Temperature (SST)

Sea Surface Temperature represents the temperature of the ocean surface. Satellite-derived SST datasets are widely used in oceanographic and climate research.

### Sea Surface Temperature Anomaly

An SST anomaly is the difference between an observed temperature and a corresponding climatological reference value.

\[
\text{SST Anomaly} = \text{Observed SST} - \text{Climatological SST}
\]

### Marine Heatwave Definition

Following the widely used definition proposed by Hobday et al. (2016), a marine heatwave is generally identified when daily SST exceeds a seasonally varying 90th-percentile threshold for at least five consecutive days.

Implementation details, including the climatology period, treatment of short gaps, and event-merging rules, should be documented alongside the detection results.

## System Architecture

The proposed system follows a modular architecture.

```text
Oceanographic Data Sources
          |
          v
Data Ingestion and Validation
          |
          v
Preprocessing and Climatology
          |
          v
SST Time-Series Processing
          |
          +----------------------+
          |                      |
          v                      v
MHW Event Detection       Forecasting Models
          |                      |
          v                      v
Historical Metrics        Model Evaluation
          |                      |
          +-----------+----------+
                      |
                      v
              FastAPI Backend
                      |
                      v
             Next.js Frontend
                      |
                      v
       Interactive Maps and Analytics
```

The architecture separates scientific processing from API services and user-interface components to improve maintainability and testing.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| Backend | Python, FastAPI |
| Data Processing | Pandas, NumPy, Xarray |
| Machine Learning | Scikit-learn, XGBoost |
| Optional Deep Learning | TensorFlow/Keras, LSTM |
| Visualization | Plotly, Recharts |
| Geospatial Mapping | React-Leaflet, OpenStreetMap |
| Scientific Data | NetCDF, potentially Zarr |
| Data Sources | NOAA OISST, Copernicus Marine, ERA5 |
| Version Control | Git, GitHub |

The final stack may vary according to the implementation and available computational resources.

## Data Sources

The project may use the following public scientific datasets and platforms.

| Dataset | Purpose | Official Resource |
|---|---|---|
| NOAA OISST v2.1 | Primary daily SST observations | [NOAA OISST](https://www.ncei.noaa.gov/products/optimum-interpolation-sst) |
| Copernicus Marine | Oceanographic observations and products | [Copernicus Marine Data Store](https://data.marine.copernicus.eu/) |
| ERA5 | Atmospheric and reanalysis variables | [ERA5 Dataset](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels) |
| NASA Ocean Color | Chlorophyll-a and related ocean-color products | [NASA Ocean Color](https://oceancolor.gsfc.nasa.gov/) |
| NOAA Coral Reef Watch | Coral thermal-stress products | [NOAA Coral Reef Watch](https://coralreefwatch.noaa.gov/) |

**Primary dataset:** NOAA OISST v2.1 is the recommended starting point for historical SST analysis. Its daily, gridded observations provide a consistent foundation for developing and evaluating the detection pipeline.

Dataset selection, access requirements, spatial coverage, licensing, and temporal resolution should be verified before each integration. Not every listed source is necessarily implemented in the current version.

## Project Structure

The following is a proposed repository structure. Adapt it to the actual implementation.

```text
MarineLens-AI/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── services/
│   │   └── types/
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── routers/
│   │   ├── schemas/
│   │   └── services/
│   ├── requirements.txt
│   └── .env.example
├── ml/
│   ├── ingestion/
│   ├── preprocessing/
│   ├── detection/
│   ├── forecasting/
│   └── evaluation/
├── data/
│   ├── raw/
│   ├── interim/
│   ├── processed/
│   └── sample/
├── notebooks/
├── scripts/
├── tests/
├── docs/
├── .gitignore
└── README.md
```

Large datasets, generated model artifacts, credentials, and restricted data should not be committed to Git unless their distribution is explicitly permitted.

## Installation and Setup

### Prerequisites

Install the following tools:

- Node.js and npm
- Python 3.11 or a version supported by the selected dependencies
- Git
- A code editor such as Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/MarineLens-AI.git
cd MarineLens-AI
```

Replace `YOUR_USERNAME` with the appropriate GitHub username and repository URL.

### 2. Start the Frontend

```bash
cd frontend
npm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Start the Backend

Open a separate terminal:

```bash
cd backend
python -m venv .venv
```

Activate the environment.

**Windows PowerShell:**

```powershell
.venv\Scripts\Activate.ps1
```

**Linux/macOS:**

```bash
source .venv/bin/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload --port 8000
```

If the application entry point differs, update the command to match the repository structure.

The API documentation is generally available at [http://localhost:8000/docs](http://localhost:8000/docs) when FastAPI's interactive documentation is enabled.

### 4. Data Preparation

Download the required SST data from the official provider and place it in the configured raw-data directory.

The processing pipeline should:

1. Validate the downloaded files.
2. Inspect coordinate systems, timestamps, units, and missing values.
3. Select the intended study region.
4. Prepare the climatology and anomaly data.
5. Generate inputs for event detection and model evaluation.

Follow the selected dataset's terms and documentation when downloading or redistributing files.

## Configuration

Store environment-specific settings in environment files or the deployment platform's configuration.

Example frontend configuration:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
```

Example backend configuration:

```env
APP_ENV=development
DATA_DIR=../data
```

These are example settings; the backend must explicitly implement them before they have any effect.

Do not place API secrets, database credentials, or private tokens in variables prefixed with `NEXT_PUBLIC_`, because those values may be exposed to the browser.

## Model Evaluation

Forecasting performance must be evaluated using chronological train, validation, and test splits to reduce temporal leakage.

### Regression Metrics

- **MAE:** Mean Absolute Error
- **RMSE:** Root Mean Squared Error

These metrics are suitable for evaluating continuous predictions such as SST or SST anomaly.

### Event Classification Metrics

- Precision
- Recall
- F1-score

These metrics may be used when the model predicts whether a marine heatwave condition or event will occur.

The final evaluation should compare machine learning models with an appropriate baseline, such as persistence forecasting. Report the forecast horizon, evaluation period, target variable, and limitations alongside the metrics.

No performance values are claimed here; they should be added after experiments have been conducted.

## Limitations

- Forecast accuracy depends on the quality, coverage, and resolution of the input data.
- Marine heatwave detection depends on the selected climatology and implementation choices.
- Short-term forecasts are experimental and require independent validation.
- Ecological indicators may have different spatial and temporal resolutions.
- Associations between heatwaves and ecological variables do not, by themselves, establish causation.
- The platform is a research and educational project and is not an operational marine warning service.

## Future Scope

Potential future improvements include:

- Integration of additional oceanographic datasets.
- Evaluation of advanced forecasting architectures.
- Improved uncertainty quantification.
- Expanded spatial analysis of the Indian Ocean.
- Integration of additional ecological indicators.
- Automated scientific report generation.
- Model monitoring and reproducible experiment tracking.
- Deployment with scalable data processing and storage infrastructure.

## Contributing

Contributions that improve scientific correctness, data processing, software reliability, accessibility, or visualization are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make focused changes and add tests where appropriate.
4. Verify that the application builds and runs.
5. Submit a pull request with a clear description of the changes.

Suggested branch naming:

```bash
git checkout -b feature/your-feature-name
```

## References

1. Hobday, A. J., et al. (2016). *A hierarchical approach to defining marine heatwaves*. Progress in Oceanography, 141, 227–238. [https://doi.org/10.1016/j.pocean.2015.12.014](https://doi.org/10.1016/j.pocean.2015.12.014)
2. NOAA National Centers for Environmental Information. *Optimum Interpolation Sea Surface Temperature*. [Official Dataset](https://www.ncei.noaa.gov/products/optimum-interpolation-sst)
3. Copernicus Marine Service. [Data Store](https://data.marine.copernicus.eu/)
4. Hersbach, H., et al. (2020). *The ERA5 global reanalysis*. Quarterly Journal of the Royal Meteorological Society, 146, 1999–2049. [https://doi.org/10.1002/qj.3803](https://doi.org/10.1002/qj.3803)
5. Oliver, E. C. J., et al. *marineHeatWaves: A Python package for detecting and analysing marine heatwaves*. [GitHub Repository](https://github.com/ecjoliver/marineHeatWaves)

## License

Select and add an appropriate open-source license before distributing the project. Until a license is included, the repository's reuse and redistribution permissions should not be assumed.

## Major Project Team

**Project Title:** MarineLens AI — An AI-Based Marine Heatwave Detection and Forecasting System

### Submitted By

1. **Ashwin Chauhan** — Enrollment No. `0715CS231010`
2. **Sagar Panchal** — Enrollment No. `0715CS231047`
3. **Rani Kankhi** — Enrollment No. `0715CS231044`

### Under the Guidance of

**Prof. Priyanka Rathod**  
Head of Department (HOD)  
Department of Computer Science and Engineering (CSE) and Artificial Intelligence & Data Science (AI&DS)

### Institution

**Prashanti Institute of Technology & Science**  
Ujjain, Madhya Pradesh, India

---

**MarineLens AI**  
*An AI-driven approach to marine heatwave research, historical analysis, and experimental forecasting.*