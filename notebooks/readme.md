# MarineLens AI --- Jupyter Notebooks

This directory contains the notebook-based workflow for exploring NOAA
OISST sea-surface-temperature (SST) data, preparing regional datasets,
analyzing SST patterns, calculating climatology, detecting marine
heatwaves, and developing forecasting models.

The notebooks support the MarineLens AI research and development
workflow, with a focus on the Arabian Sea, Bay of Bengal, and wider
North Indian Ocean.

> **Important:** These notebooks are a development workflow, not
> evidence of validated scientific results. Use actual source data,
> record dataset periods and processing choices, and never present
> illustrative or synthetic values as observations or model predictions.

## 1. Notebook workflow

Run notebooks in sequence because later stages may depend on earlier
outputs and decisions.

  --------------------------------------------------------------------------
  Notebook                               Purpose
  -------------------------------------- -----------------------------------
  `01_data_exploration.ipynb`            Inspect NetCDF files, dimensions,
                                         coordinates, variables, units, time
                                         coverage, and missing values.

  `02_sst_preprocessing.ipynb`           Validate and preprocess SST data,
                                         handle missing values, and extract
                                         study regions.

  `03_exploratory_data_analysis.ipynb`   Explore SST distributions,
                                         descriptive statistics, temporal
                                         patterns, and regional differences.

  `04_sst_visualization.ipynb`           Create plots and visual summaries
                                         of SST observations and trends.

  `05_sst_climatology.ipynb`             Develop historical SST climatology
                                         and percentile-threshold
                                         calculations.

  `06_marine_heatwave_analysis.ipynb`    Analyze candidate marine heatwave
                                         events using documented detection
                                         settings.

  `07_feature_engineering.ipynb`         Prepare time-aware and spatial
                                         features for forecasting
                                         experiments.

  `08_model_training_evaluation.ipynb`   Train baseline forecasting models
                                         and evaluate predictions on
                                         chronological holdout data.
  --------------------------------------------------------------------------

Update this table if the actual notebook filenames differ.

## 2. Requirements

-   Python 3.11+ (or a compatible version supported by the installed
    packages)
-   JupyterLab or Jupyter Notebook
-   NOAA OISST v2.1 daily SST data in NetCDF format
-   Sufficient disk space for raw and processed data

Notebook dependencies are listed in
[`requirements-notebooks.txt`](requirements-notebooks.txt).

## 3. Set up an isolated notebook environment

Create the virtual environment inside this directory so notebook
dependencies remain separate from backend and other project
environments.

### Windows PowerShell

Run from the repository root:

``` powershell
cd notebooks
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements-notebooks.txt
python -m ipykernel install --user --name marinelens-notebooks --display-name "MarineLens AI Notebooks"
```

### macOS / Linux

Run from the repository root:

``` bash
cd notebooks
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements-notebooks.txt
python -m ipykernel install --user --name marinelens-notebooks --display-name "MarineLens AI Notebooks"
```

Start Jupyter:

``` bash
jupyter lab
```

Select the **MarineLens AI Notebooks** kernel in each notebook. To leave
the environment, run `deactivate`.

## 4. Dataset source and organization

### Primary dataset: NOAA OISST v2.1

-   Product information:
    https://www.ncei.noaa.gov/products/optimum-interpolation-sst
-   Daily AVHRR NetCDF directory:
    https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/

NOAA OISST v2.1 provides daily, global SST data on a 0.25° grid. Check
the official product documentation and each file's metadata for exact
coverage, variables, units, and processing details relevant to your
download.

### Suggested directory layout

``` text
MarineLens-AI/
├── datasets/
│   ├── raw/             # Original NOAA NetCDF files
│   └── processed/       # Regional and analysis-ready datasets
├── notebooks/
│   ├── .venv/
│   ├── requirements-notebooks.txt
│   ├── README.md
│   ├── 01_data_exploration.ipynb
│   ├── 02_sst_preprocessing.ipynb
│   ├── 03_exploratory_data_analysis.ipynb
│   ├── 04_sst_visualization.ipynb
│   ├── 05_sst_climatology.ipynb
│   ├── 06_marine_heatwave_analysis.ipynb
│   ├── 07_feature_engineering.ipynb
│   └── 08_model_training_evaluation.ipynb
└── ...
```

Keep large raw datasets out of Git unless the repository has an explicit
data-storage policy. Add `.venv/` and local data directories to the
appropriate `.gitignore`.

## 5. Study regions

These are initial approximate bounding boxes for regional exploration.
Confirm coordinate conventions, latitude ordering, and the final
scientific study-area definition before analysis.

  Region               Latitude       Longitude
  --------------- ------------- ---------------
  Arabian Sea       5°N to 25°N    50°E to 80°E
  Bay of Bengal     5°N to 25°N   80°E to 100°E

For Xarray slicing, inspect whether latitude coordinates are ascending
or descending. Reverse the latitude slice when necessary.

## 6. Suggested analysis process

1.  **Explore:** inspect NetCDF metadata, dimensions, coordinates,
    variables, units, and time coverage.
2.  **Preprocess:** validate values, handle missing data transparently,
    and subset the study regions.
3.  **Analyze:** calculate descriptive statistics and examine spatial
    and temporal SST patterns.
4.  **Visualize:** plot SST time series, distributions, maps, and
    regional comparisons.
5.  **Calculate climatology:** define and document a baseline period,
    day-of-year window, smoothing, and percentile method.
6.  **Analyze marine heatwaves:** document the detection method, minimum
    duration, event-joining rule, missing-data policy, and intensity
    calculations.
7.  **Engineer features:** create time-aware features without using
    future information.
8.  **Train and evaluate:** compare against simple baselines, use
    chronological splits, and report metrics on held-out data.

## 7. Marine heatwave methodology

The project may use Hobday et al. (2016) as its scientific reference:

Hobday, A. J., et al. (2016). *A hierarchical approach to defining
marine heatwaves*. Progress in Oceanography.
https://doi.org/10.1016/j.pocean.2015.12.014

The commonly used definition identifies an event when daily SST exceeds
a seasonally varying 90th-percentile threshold for at least five
consecutive days. A reproducible implementation must also specify the
climatology baseline, percentile calculation window and smoothing,
leap-day treatment, missing-data policy, event-joining rules, and event
metrics.

Do not describe a prototype as fully compliant with the complete
methodology until these choices have been implemented, tested, and
documented.

## 8. Forecasting and model evaluation

For SST forecasting experiments:

-   Start with a persistence baseline before evaluating more complex
    models.
-   Use chronological train, validation, and test splits.
-   Fit preprocessing steps using training data only.
-   Ensure lagged features and target timestamps are aligned correctly.
-   Prevent temporal and spatial leakage.
-   Evaluate each forecast horizon independently.
-   Report appropriate metrics such as MAE and RMSE; use R² where
    meaningful.
-   Record the model, features, data period, split dates, and
    configuration for every experiment.

A notebook result is an experiment, not automatically a production
forecast. Deploy a model only after checking its performance against
baselines and on data not used for fitting or model selection.

## 9. Reproducibility and good practices

-   Run notebooks from top to bottom after changing code or inputs.
-   Keep raw source data unchanged; write processed outputs to a
    separate directory.
-   Record source URLs, download dates, file names, dataset versions,
    and time coverage.
-   Document units, coordinate reference, missing-value handling, and
    scientific parameters.
-   Set random seeds where applicable.
-   Avoid committing `.venv/`, large NetCDF files, credentials, or
    generated artifacts unless explicitly required.
-   Use clear plot titles, axis labels, units, legends, and date ranges.
-   Distinguish observations, derived quantities, synthetic test data,
    and model predictions.
-   Avoid machine-specific absolute paths.

## 10. Troubleshooting

**Jupyter cannot find the kernel**

Activate the notebook environment and run:

``` bash
python -m ipykernel install --user --name marinelens-notebooks --display-name "MarineLens AI Notebooks"
```

**NetCDF file cannot be opened**

Check that the file downloaded completely, confirm its format, and
verify that the required NetCDF backend is installed.

**Regional subset is empty**

Inspect latitude and longitude coordinate values and their ordering.
Confirm that the selected bounds overlap the dataset.

**Notebook runs out of memory**

Start with a shorter date range or smaller spatial subset. Load only the
variables and time periods needed, and consider chunked Xarray
operations for larger datasets.

## 11. References

-   NOAA OISST product:
    https://www.ncei.noaa.gov/products/optimum-interpolation-sst
-   NOAA OISST v2.1 daily AVHRR files:
    https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/
-   Hobday et al. (2016): https://doi.org/10.1016/j.pocean.2015.12.014
-   Copernicus Marine data catalogue:
    https://data.marine.copernicus.eu/products
-   ERA5 reanalysis:
    https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels

------------------------------------------------------------------------

**MarineLens AI** --- Notebook workflows for SST data exploration,
marine heatwave analysis, and forecasting research.
