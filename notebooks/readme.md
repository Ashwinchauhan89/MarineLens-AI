# MarineLens AI — Notebooks

This directory contains Jupyter notebooks for exploring marine and oceanographic datasets, preparing sea-surface temperature (SST) data, investigating marine heatwaves (MHWs), and experimenting with forecasting models.

> **Project status:** This README describes the intended notebook workflow. Update notebook names, dataset paths, and commands to match the files actually present in this directory.

## Purpose

The notebooks support research and experimentation for **MarineLens AI**, a marine heatwave detection and forecasting project with an initial focus on the Indian Ocean, Arabian Sea, and Bay of Bengal.

Typical notebook tasks include:

- Inspecting and understanding source datasets.
- Cleaning and preprocessing SST time series and gridded data.
- Exploring seasonal and spatial temperature patterns.
- Identifying potential marine heatwave events.
- Building and evaluating baseline forecasting models.
- Visualizing results and exporting reusable outputs for the backend or dashboard.

## Suggested Directory Structure

```text
notebooks/
├── README.md
├── 01_data_exploration.ipynb
├── 02_sst_preprocessing.ipynb
├── 03_mhw_detection.ipynb
├── 04_feature_engineering.ipynb
├── 05_baseline_forecasting.ipynb
├── 06_model_evaluation.ipynb
└── outputs/
    ├── figures/
    └── processed/
```

The filenames above are **suggestions**, not a claim that these notebooks already exist. Keep only the entries that match the repository.

## Data Sources

Choose sources based on the research question, spatial coverage, time range, and licensing/usage conditions. Check each provider's documentation before downloading or redistributing data.

| Dataset | Potential use | Provider |
|---|---|---|
| NOAA Optimum Interpolation SST (OISST) | Daily SST analysis and historical baseline development | [NOAA PSL — OISST](https://psl.noaa.gov/data/gridded/data.noaa.oisst.v2.html) |
| Copernicus Marine products | Ocean temperature and related ocean variables | [Copernicus Marine Data Store](https://data.marine.copernicus.eu/) |
| ERA5 reanalysis | Atmospheric and environmental context, where relevant | [Copernicus Climate Data Store](https://cds.climate.copernicus.eu/) |
| NOAA Coral Reef Watch | Coral-reef heat-stress products for relevant study areas | [NOAA Coral Reef Watch](https://coralreefwatch.noaa.gov/) |

These are possible sources, not a statement that all are currently used by the project. Record the exact product, version, temporal resolution, spatial resolution, units, and download date for every dataset used.

## Environment Setup

Use the environment configured for the repository when one is available. Otherwise, a basic Python environment for common data-science notebooks can be created as follows:

```bash
python -m venv .venv
```

Activate it:

**Windows PowerShell**
```powershell
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux**
```bash
source .venv/bin/activate
```

Install the dependencies actually required by your notebooks. A possible starting set is:

```bash
python -m pip install --upgrade pip
python -m pip install jupyterlab notebook numpy pandas xarray matplotlib seaborn scikit-learn
```

Depending on the file formats and methods used, you may also need packages such as `netCDF4`, `h5netcdf`, `scipy`, `cartopy`, or a project-specific machine-learning library. Install only what is needed and record pinned versions in the project's dependency file.

Start JupyterLab:

```bash
jupyter lab
```

Or start the classic notebook interface:

```bash
jupyter notebook
```

Then open the required `.ipynb` file in the `notebooks/` directory.

## Recommended Workflow

1. **Explore the data** — inspect dimensions, coordinates, timestamps, units, missing values, and spatial coverage.
2. **Preprocess SST** — standardize time and coordinate formats, handle missing observations appropriately, and select the study region.
3. **Establish a baseline** — document the reference period and calculate the seasonal climatology and percentile threshold required by the chosen MHW method.
4. **Detect candidate events** — apply the documented detection method and verify duration, threshold exceedance, and event-merging rules.
5. **Create features** — construct time-based and oceanographic features without leaking future information into training data.
6. **Train baseline models** — begin with simple baselines before testing more complex models.
7. **Evaluate chronologically** — split data by time, compare predictions against held-out observations, and report suitable metrics.
8. **Export reproducible outputs** — save figures, tables, model artifacts, and configuration details to clearly named output directories.

## Marine Heatwave Methodology

A commonly used marine heatwave definition is based on the Hobday et al. framework: daily SST exceeds a seasonally varying 90th-percentile threshold for at least five consecutive days. If this project uses that definition, document the exact implementation details, including:

- The climatological reference period.
- The seasonal window used to estimate the percentile threshold.
- Leap-day handling and missing-data rules.
- Event-duration and gap-joining rules.
- Units, spatial mask, and study-region boundaries.

Do not label results as scientifically validated until the implementation has been checked against the selected methodology and relevant reference data.

Reference: Hobday et al., *A hierarchical approach to defining marine heatwaves*, Progress in Oceanography (2016). [https://doi.org/10.1016/j.pocean.2015.12.014](https://doi.org/10.1016/j.pocean.2015.12.014)

## Reproducibility and Data Management

- Keep raw downloaded datasets outside version control unless repository policy explicitly permits them.
- Do not commit API keys, credentials, personal access tokens, or private dataset links.
- Record data source, product/version, download date, selected geographic bounds, and preprocessing parameters.
- Set random seeds for stochastic experiments where applicable.
- Prefer time-based train/validation/test splits for forecasting.
- Avoid data leakage: fit scalers, imputers, feature selectors, and other learned preprocessing steps on training data only.
- Save generated files to `outputs/` or another documented location.
- Clear large notebook outputs before committing if they unnecessarily inflate repository size.
- Restart the kernel and run notebooks from top to bottom before treating results as reproducible.

## Expected Outputs

Depending on the notebooks implemented, outputs may include:

- SST time-series plots and spatial maps.
- Seasonal climatology and percentile-threshold visualizations.
- Marine heatwave event tables and duration/intensity summaries.
- Processed feature datasets.
- Forecast-versus-observation plots and evaluation metrics.
- Exported artifacts consumed by the application backend.

Only document an output as available after the corresponding notebook generates it successfully.

## Troubleshooting

**Jupyter command not found**
- Confirm the virtual environment is activated.
- Install JupyterLab or Notebook in that environment.

**NetCDF files fail to open**
- Check the file integrity and required engine (`netCDF4` or `h5netcdf`).
- Inspect the dataset format and install the matching dependency.

**Memory usage is too high**
- Load only the required variables and time range.
- Subset the geographic region before expensive computations.
- Process data in chunks where supported.

**Plots or maps look incorrect**
- Verify coordinate names, longitude convention, latitude ordering, units, and map projection.
- Confirm that missing values and land masks are handled correctly.

**Results differ between runs**
- Check package versions, input data versions, random seeds, and preprocessing parameters.
- Run notebooks in order from a clean kernel.

## Contributing

1. Create a branch for your experiment or notebook improvement.
2. Use descriptive notebook names and Markdown headings.
3. Explain assumptions, units, data sources, and methodology in the notebook.
4. Keep data preparation and model evaluation steps easy to reproduce.
5. Run the notebook from top to bottom before opening a pull request.
6. Do not commit large raw datasets or secrets.

## References

- [NOAA OISST documentation](https://psl.noaa.gov/data/gridded/data.noaa.oisst.v2.html)
- [Copernicus Marine Data Store](https://data.marine.copernicus.eu/)
- [Copernicus Climate Data Store](https://cds.climate.copernicus.eu/)
- [NOAA Coral Reef Watch](https://coralreefwatch.noaa.gov/)
- [Hobday et al. (2016), marine heatwave definition](https://doi.org/10.1016/j.pocean.2015.12.014)

---

**Maintainers:** MarineLens AI project team  
**Institution:** Prashanti Institute of Technology & Science, Ujjain, Madhya Pradesh, India
