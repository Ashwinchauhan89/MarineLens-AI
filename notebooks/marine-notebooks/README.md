# MarineLens AI Notebooks

Run these starter notebooks in numerical order. They are scaffolding and have not been executed against a complete historical time series.

| Notebook | Purpose |
|---|---|
| 01_data_exploration | Inspect NetCDF variables, dimensions, coordinates, and metadata |
| 02_sst_preprocessing | Combine files, validate time, and subset the study regions |
| 03_exploratory_data_analysis | Summary statistics and temporal exploration |
| 04_sst_visualization | SST maps, time series, and monthly patterns |
| 05_marine_heatwave_analysis | Educational threshold and event-detection prototype |
| 06_feature_engineering | Lag and seasonal forecasting features |
| 07_model_training | Persistence, linear regression, and random forest baselines |
| 08_model_evaluation | Chronological holdout evaluation |

## Setup

```bash
python -m venv .venv
# Windows PowerShell: .venv\\Scripts\\Activate.ps1
# macOS/Linux: source .venv/bin/activate


.venv\\Scripts\\activate.bat


pip install -r requirements.txt


jupyter lab
```

Place raw NetCDF files in `data/raw/` and keep them unchanged. Notebook 01 defaults to `data/raw/oisst-avhrr-v02r01.19810901.nc`. Update paths if your repository layout differs.

A single daily file only supports file-inspection and plotting tests. Climatology, long-term trends, and MHW detection require a sufficiently long, continuous time series.

Scientific note: the commonly used Hobday-style MHW definition uses a seasonally varying 90th-percentile threshold and at least five consecutive days. A robust implementation must document baseline period, day-of-year window, smoothing, leap-day handling, missing-data policy, and event-joining rules. Notebook 05 is an educational regional-mean prototype, not a complete validated scientific implementation.

Use chronological splits for forecasting, avoid leakage, and fit preprocessing only on training data. No results or model performance are claimed until the notebooks are run on verified data.
