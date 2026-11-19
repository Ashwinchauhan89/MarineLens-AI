# MarineLens AI --- Jupyter Notebooks

This directory contains the research and development notebooks for
**MarineLens AI**, a platform for Sea Surface Temperature (SST)
analysis, marine heatwave research, and SST forecasting.

The workflow uses NOAA OISST v2.1 daily SST data and focuses on the
**Arabian Sea**, **Bay of Bengal**, and wider **North Indian Ocean**.

> **Research integrity:** These notebooks are an experimental workflow.
> Record the source data, date range, preprocessing decisions, and model
> configuration for every experiment. Do not present illustrative
> values, synthetic test data, or unvalidated model outputs as real
> ocean observations or reliable forecasts.

------------------------------------------------------------------------

## Table of contents

-   [Notebook workflow](#1-notebook-workflow)
-   [Requirements](#2-requirements)
-   [Environment setup](#3-environment-setup)
-   [Dataset](#4-dataset)
-   [Project and data structure](#5-project-and-data-structure)
-   [Study regions](#6-study-regions)
-   [How to run the notebooks](#7-how-to-run-the-notebooks)
-   [Analysis methodology](#8-analysis-methodology)
-   [Forecasting and model
    evaluation](#9-forecasting-and-model-evaluation)
-   [Reproducibility and best
    practices](#10-reproducibility-and-best-practices)
-   [Troubleshooting](#11-troubleshooting)
-   [References](#12-references)

## 1. Notebook workflow

Run the notebooks in sequence. Each notebook should have a clear
objective, documented inputs, and reproducible outputs.

  ------------------------------------------------------------------------------------------
                            \# Notebook                               Purpose
  ---------------------------- -------------------------------------- ----------------------
                            01 `01_data_exploration.ipynb`            Inspect NetCDF files,
                                                                      dimensions,
                                                                      coordinates,
                                                                      variables, units, time
                                                                      coverage, and missing
                                                                      values.

                            02 `02_sst_preprocessing.ipynb`           Validate and
                                                                      preprocess SST data,
                                                                      handle missing values,
                                                                      and extract the study
                                                                      regions.

                            03 `03_exploratory_data_analysis.ipynb`   Explore SST
                                                                      distributions,
                                                                      descriptive
                                                                      statistics, temporal
                                                                      patterns, and regional
                                                                      differences.

                            04 `04_sst_visualization.ipynb`           Create visual
                                                                      summaries of SST
                                                                      observations, spatial
                                                                      patterns, and trends.

                            05 `05_sst_climatology.ipynb`             Develop historical SST
                                                                      climatology and
                                                                      percentile-threshold
                                                                      calculations.

                            06 `06_marine_heatwave_analysis.ipynb`    Analyze marine
                                                                      heatwave events using
                                                                      documented detection
                                                                      settings.

                            07 `07_feature_engineering.ipynb`         Prepare time-aware and
                                                                      spatial features for
                                                                      forecasting
                                                                      experiments.

                            08 `08_model_training_evaluation.ipynb`   Train baseline
                                                                      forecasting models and
                                                                      evaluate predictions
                                                                      on chronological
                                                                      holdout data.
  ------------------------------------------------------------------------------------------

If notebook filenames change, update this table to match the repository.

## 2. Requirements

-   Python 3.11 or a compatible version supported by the installed
    dependencies
-   JupyterLab or Jupyter Notebook
-   NOAA OISST v2.1 daily SST data in NetCDF format
-   Sufficient disk space for raw and processed datasets

Notebook-specific dependencies are listed in
[`requirements-notebooks.txt`](requirements-notebooks.txt).

## 3. Environment setup

Create a dedicated virtual environment inside the `notebooks/`
directory. This keeps notebook dependencies isolated from the backend
and other project environments.

### Windows PowerShell

Run these commands from the repository root:

``` powershell
cd notebooks
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements-notebooks.txt
python -m ipykernel install --user --name marinelens-notebooks --display-name "MarineLens AI Notebooks"
```

If PowerShell blocks environment activation, use the appropriate
execution-policy setting for your machine or activate the environment
through the VS Code interpreter selector.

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

### Launch Jupyter

``` bash
jupyter lab
```

In Jupyter or VS Code, select the **MarineLens AI Notebooks** kernel.

To leave the virtual environment:

``` bash
deactivate
```

## 4. Dataset

### Primary source: NOAA OISST v2.1

MarineLens AI uses NOAA's Optimum Interpolation Sea Surface Temperature
(OISST) v2.1 as its primary SST data source.

-   **Product information:**
    https://www.ncei.noaa.gov/products/optimum-interpolation-sst
-   **Daily AVHRR NetCDF files:**
    https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/

OISST v2.1 provides daily, global SST data on a 0.25° grid. Consult the
official product documentation and each downloaded file's metadata for
the exact coverage, variables, units, and processing details.

### Download strategy

Do not download the entire historical archive before testing the
workflow.

1.  Download one daily NetCDF file to verify the download and loading
    process.
2.  Test the notebooks on a small date range and a regional subset.
3.  Confirm the preprocessing and analysis outputs.
4.  Expand to the historical period required by the climatology and
    forecasting experiments.

A single daily file is useful for data inspection, but it is **not
sufficient** to calculate a multi-year climatology, identify historical
marine heatwave events, or train a meaningful forecasting model.

## 5. Project and data structure

Suggested repository layout:

``` text
MarineLens-AI/
├── datasets/
│   ├── raw/                 # Original downloaded NetCDF files
│   └── processed/           # Regional and analysis-ready datasets
├── notebooks/
│   ├── .venv/               # Local notebook environment (do not commit)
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
├── backend/
├── frontend/
└── ...
```

Keep original downloaded data unchanged in `datasets/raw/`. Write
cleaned, subsetted, and analysis-ready data to `datasets/processed/`.

Do not commit `.venv/`, large NetCDF files, credentials, or generated
model artifacts unless the repository has an explicit policy for storing
them. Add appropriate local data paths and `.venv/` to `.gitignore`.

## 6. Study regions

The following are initial approximate bounding boxes for regional
exploration. Confirm coordinate conventions, latitude ordering, and the
final scientific study-area definition before using them in research
outputs.

  Region               Latitude       Longitude
  --------------- ------------- ---------------
  Arabian Sea       5°N to 25°N    50°E to 80°E
  Bay of Bengal     5°N to 25°N   80°E to 100°E

**Xarray note:** Inspect the latitude coordinate order before applying
`.sel()` with a slice. If latitude is descending, reverse the latitude
slice bounds.

## 7. How to run the notebooks

1.  Clone or open the MarineLens AI repository.
2.  Follow the environment setup instructions in Section 3.
3.  Download a small sample of NOAA OISST data into `datasets/raw/`.
4.  Open the `notebooks/` directory in JupyterLab or VS Code.
5.  Select the **MarineLens AI Notebooks** kernel.
6.  Run `01_data_exploration.ipynb` first.
7.  Continue through the notebooks in order, checking outputs before
    moving to the next stage.

### Expected workflow outputs

The exact outputs depend on the code and data available in the
repository. Typical outputs may include:

-   NetCDF metadata and dataset summaries
-   Regional SST subsets
-   SST descriptive statistics and visualizations
-   Climatology and percentile-threshold arrays
-   Marine heatwave event tables and statistics
-   Model-ready feature datasets
-   Trained model artifacts and evaluation reports

Only describe an output as generated when the corresponding notebook has
successfully produced it.

## 8. Analysis methodology

### SST exploration and preprocessing

Inspect dataset dimensions, coordinate values, variable metadata, units,
time coverage, and missing values before analysis. Validate the data and
document any filtering, conversion, or missing-value treatment.

### Climatology

Before calculating climatology, define and record:

-   Baseline period
-   Day-of-year grouping method
-   Percentile calculation window
-   Smoothing method, if used
-   Leap-day treatment
-   Missing-data policy

### Marine heatwave analysis

The project uses Hobday et al. (2016) as a key scientific reference:

Hobday, A. J., et al. (2016). *A hierarchical approach to defining
marine heatwaves*. Progress in Oceanography.
https://doi.org/10.1016/j.pocean.2015.12.014

The commonly used definition identifies a marine heatwave when daily SST
exceeds a seasonally varying 90th-percentile threshold for at least five
consecutive days.

A reproducible implementation must also document the climatology
baseline, percentile window and smoothing, leap-day treatment,
missing-data policy, event-joining rules, and event metrics. Do not
claim full methodological compliance until the implementation has been
checked against the paper and validated with tests.

## 9. Forecasting and model evaluation

For SST forecasting experiments:

-   Establish a persistence baseline before evaluating more complex
    models.
-   Use chronological training, validation, and test splits.
-   Fit preprocessing transformations on training data only.
-   Align lagged features and target timestamps carefully.
-   Prevent temporal and spatial data leakage.
-   Evaluate each forecast horizon independently.
-   Report MAE and RMSE; use R² where it is meaningful for the
    evaluation design.
-   Record model type, features, data period, split dates, random seed,
    and configuration.

A notebook experiment is not automatically a production forecast. Before
deployment, compare the model against appropriate baselines and evaluate
it on data that was not used for fitting or model selection. Clearly
label forecasts as predictions and keep them distinct from observed SST.

## 10. Reproducibility and best practices

-   Run notebooks from top to bottom after changing code or inputs.
-   Keep raw source data unchanged; save processed outputs separately.
-   Record source URLs, download dates, file names, dataset versions,
    and time coverage.
-   Document units, coordinate conventions, missing-value handling, and
    scientific parameters.
-   Set random seeds where applicable.
-   Avoid machine-specific absolute paths.
-   Use clear plot titles, axis labels, units, legends, and date ranges.
-   Distinguish observations, derived quantities, synthetic test data,
    and model predictions.
-   Keep notebook outputs reasonably sized before committing.
-   Restart the kernel and run all cells to check notebook
    reproducibility before sharing results.

## 11. Troubleshooting

### Jupyter cannot find the kernel

Activate the notebook environment and register the kernel again:

``` bash
python -m ipykernel install --user --name marinelens-notebooks --display-name "MarineLens AI Notebooks"
```

### NetCDF file cannot be opened

Check that the file downloaded completely, confirm its format, and
verify that the required NetCDF backend is installed in the active
notebook environment.

### Regional subset is empty

Inspect latitude and longitude coordinate values and their ordering.
Confirm that the selected bounds overlap the dataset and use the correct
slice direction.

### Notebook runs out of memory

Start with a shorter date range or smaller spatial subset. Load only the
variables and time periods needed. For larger datasets, consider chunked
Xarray operations and an appropriate Dask configuration.

### Packages appear to install globally

Confirm that the notebook environment is activated before installing
packages. In Jupyter, check that the selected kernel is **MarineLens AI
Notebooks**, not the system or backend Python environment.

## 12. References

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

**MarineLens AI** --- Research notebooks for SST data exploration,
marine heatwave analysis, and forecasting.
