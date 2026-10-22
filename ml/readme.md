# MarineLens AI — Machine Learning

This directory contains machine-learning experiments for **MarineLens AI**, a marine heatwave detection and forecasting project focused initially on the Indian Ocean, Arabian Sea, and Bay of Bengal.

> **Implementation note:** This README documents a recommended ML workflow. Confirm the actual scripts, model types, data paths, and outputs in the repository before treating them as implemented features.

## Objectives

- Prepare sea-surface temperature (SST) data for analysis and modelling.
- Support marine heatwave (MHW) detection using a documented scientific definition.
- Establish reproducible baseline forecasting models.
- Evaluate models on chronologically held-out observations.
- Export model artifacts and predictions for integration with the application backend.

## Suggested Directory Structure

```text
ml/
├── README.md
├── requirements.txt
├── configs/
│   └── baseline.yaml
├── data/
│   ├── raw/                 # Downloaded data; usually excluded from Git
│   ├── processed/           # Cleaned data; usually excluded from Git
│   └── interim/
├── notebooks/               # Exploratory work; may live at repository root instead
├── src/
│   ├── data/
│   │   ├── load_data.py
│   │   └── preprocess.py
│   ├── features/
│   │   └── build_features.py
│   ├── detection/
│   │   └── marine_heatwave.py
│   ├── models/
│   │   ├── baseline.py
│   │   └── train.py
│   ├── evaluation/
│   │   └── evaluate.py
│   └── inference/
│       └── predict.py
├── artifacts/               # Generated models; usually excluded from Git
├── reports/
│   └── figures/
└── tests/
```

The tree is illustrative. Keep the documentation aligned with the actual repository structure and avoid creating empty directories solely to match this example.

## Data Sources

Potential sources for SST and ocean-related features include:

| Dataset | Potential use | Provider |
|---|---|---|
| NOAA OISST | Daily historical SST and baseline development | [NOAA OISST](https://psl.noaa.gov/data/gridded/data.noaa.oisst.v2.html) |
| Copernicus Marine | Ocean temperature and other marine variables | [Copernicus Marine Data Store](https://data.marine.copernicus.eu/) |
| ERA5 | Atmospheric and environmental context, if needed | [Copernicus Climate Data Store](https://cds.climate.copernicus.eu/) |
| NOAA Coral Reef Watch | Coral reef heat-stress products for applicable regions | [NOAA Coral Reef Watch](https://coralreefwatch.noaa.gov/) |

These are candidate sources, not confirmation that all are used. For every dataset, record the exact product and version, time range, spatial coverage, resolution, units, download date, and applicable usage terms.

## Environment Setup

Use the root project's environment or dependency manager if one is already configured. Otherwise, create and activate a virtual environment.

```bash
python -m venv .venv
```

**Windows PowerShell**
```powershell
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux**
```bash
source .venv/bin/activate
```

Install dependencies from the project's actual dependency file when available:

```bash
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

If `ml/requirements.txt` does not yet exist, a possible starter set for SST data processing and baseline ML is:

```bash
python -m pip install numpy pandas xarray scipy scikit-learn matplotlib joblib
```

For NetCDF data, a compatible I/O engine such as `netCDF4` or `h5netcdf` may also be required. Install deep-learning frameworks or geospatial libraries only if the implementation needs them, and pin compatible versions for reproducibility.

## Configuration

Keep paths, date ranges, geographic bounds, model parameters, and output locations in configuration files or environment variables rather than hard-coding them throughout the codebase.

Example configuration fields:

```yaml
region:
  name: "Arabian Sea"
  # Set bounds only after defining the project's study region.
  latitude_min: null
  latitude_max: null
  longitude_min: null
  longitude_max: null

data:
  input_path: "data/raw/"
  processed_path: "data/processed/"

training:
  random_seed: 42
  # Configure dates and model parameters for the chosen experiment.
  train_start: null
  train_end: null
  validation_start: null
  validation_end: null
  test_start: null
  test_end: null

outputs:
  artifacts_dir: "artifacts/"
  reports_dir: "reports/"
```

This is an example only. Match configuration keys to the actual code and avoid committing credentials or private URLs.

## Recommended ML Workflow

### 1. Data ingestion and validation

- Load the selected SST product and inspect variables, coordinates, time coverage, units, and missing values.
- Verify latitude/longitude conventions and coordinate ordering.
- Check for duplicate timestamps, unexpected gaps, and invalid values.
- Preserve source metadata and document any transformations.

### 2. Preprocessing

- Select the defined study area and required time range.
- Handle missing values with a documented method appropriate to the dataset.
- Keep the time coordinate consistent and sort observations chronologically.
- Avoid filling gaps in ways that could create artificial heatwave events.

### 3. Marine heatwave detection

A commonly used definition from Hobday et al. (2016) identifies an MHW when daily SST exceeds a seasonally varying 90th-percentile threshold for at least five consecutive days.

If adopted, document the exact climatology reference period, percentile calculation, seasonal window, leap-day handling, missing-data policy, event-gap joining, and spatial mask. Validate the implementation against the chosen scientific method before describing detections as validated.

Reference: [Hobday et al. (2016), *A hierarchical approach to defining marine heatwaves*](https://doi.org/10.1016/j.pocean.2015.12.014).

### 4. Feature engineering

Potential features, subject to data availability and scientific justification:

- Lagged SST observations.
- Seasonal and calendar features.
- SST anomalies relative to a documented climatology.
- Spatial or regional summary statistics.
- Environmental variables from compatible external datasets.

Do not use future observations to construct features for a past prediction. Fit learned transformations only on the training split.

### 5. Baseline and model development

Start with transparent baselines before testing more complex approaches. Candidate methods might include persistence forecasts, linear regression, random forests, gradient-boosted trees, or sequence models. Select models according to the target, forecast horizon, data volume, and evaluation results; this README does not imply that any specific model is already implemented.

Keep training code, inference code, parameters, and evaluation logic separate where practical.

### 6. Evaluation

Use chronological train/validation/test splits for time-series forecasting. Avoid random shuffling when it would leak future information into training.

Choose metrics that match the task:

- **Continuous SST forecasts:** MAE, RMSE, and bias.
- **MHW event classification:** precision, recall, F1-score, and a confusion matrix.
- **Event-level detection:** onset error, duration error, and event overlap, where applicable.

Compare results against a simple baseline and report the test period, region, forecast horizon, missing-data treatment, and limitations. Report uncertainty when appropriate.

### 7. Export and inference

- Save the model, preprocessing configuration, feature order, and dependency versions together.
- Use versioned, reproducible artifact names.
- Check input schema and units before inference.
- Return clear errors for missing or invalid inputs.
- Document the interface expected by the backend before integrating the model.

## Running the Pipeline

The exact commands depend on the scripts present in this repository. If the project defines command-line entry points, document them here. For example, after implementing matching scripts, a workflow could resemble:

```bash
python -m src.data.preprocess
python -m src.models.train
python -m src.evaluation.evaluate
```

These commands are illustrative and will not work unless those modules and entry points exist. Replace them with the verified commands from the project.

## Artifacts and Git Hygiene

Usually exclude large or reproducible generated files from Git, unless project policy explicitly requires them:

```gitignore
# Example entries; merge carefully with the existing .gitignore
data/raw/
data/processed/
artifacts/
reports/figures/
__pycache__/
*.py[cod]
.venv/
.env
```

Keep small metadata files, experiment configurations, evaluation summaries, and documentation under version control where appropriate. Never commit API keys, access tokens, passwords, or confidential data.

## Testing and Quality Checks

Before sharing results or opening a pull request:

- Run data validation checks on representative inputs.
- Test detection logic on small, known examples and edge cases.
- Check for temporal leakage in feature engineering and splits.
- Re-run the pipeline from a clean environment where feasible.
- Record package versions and random seeds.
- Ensure plots and reported metrics can be regenerated.

Use the project's configured test runner. If tests use `pytest`, a common command is:

```bash
python -m pytest
```

## Troubleshooting

**NetCDF dataset will not load**
- Confirm the file is valid and install a compatible `netCDF4` or `h5netcdf` engine.
- Inspect variable names, dimensions, and coordinate metadata.

**Memory usage is too high**
- Subset time and geographic bounds early.
- Load only required variables.
- Use chunked processing where supported.

**Unexpected MHW detections**
- Verify SST units, percentile threshold, climatology period, missing-data handling, and consecutive-day rules.
- Plot the raw SST, threshold, and detected events for sample locations.

**Forecast performance looks unusually strong**
- Check for leakage from future observations, overlapping windows, target-derived features, or preprocessing fitted on the full dataset.

**Model results are not reproducible**
- Record data versions, dependency versions, random seeds, configuration, and code revision.

## Contributing

1. Create a focused branch for the change.
2. Document assumptions, units, and data provenance.
3. Keep experiments reproducible and avoid committing raw datasets or secrets.
4. Add tests for data processing and scientific logic where practical.
5. Report metrics and limitations honestly.
6. Update this README when the workflow, commands, or model interfaces change.

## References

- [NOAA OISST documentation](https://psl.noaa.gov/data/gridded/data.noaa.oisst.v2.html)
- [Copernicus Marine Data Store](https://data.marine.copernicus.eu/)
- [Copernicus Climate Data Store](https://cds.climate.copernicus.eu/)
- [NOAA Coral Reef Watch](https://coralreefwatch.noaa.gov/)
- [Hobday et al. (2016), marine heatwave definition](https://doi.org/10.1016/j.pocean.2015.12.014)

---

**Project:** MarineLens AI  
**Institution:** Prashanti Institute of Technology & Science, Ujjain, Madhya Pradesh, India
