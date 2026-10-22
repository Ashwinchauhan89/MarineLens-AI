## Environment Setup

Use the environment configured for the repository when one is available. Otherwise, a basic Python environment for common data-science notebooks can be created as follows:

```bash
python -m venv .venv
```

Activate it:

**Windows PowerShell**
```powershell
.\.venv\Scripts\activate.bat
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
