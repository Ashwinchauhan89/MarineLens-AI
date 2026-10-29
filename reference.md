# MarineLens AI — Research References

This document collects GitHub repositories identified as technical references for **MarineLens AI**, a marine heatwave (MHW) detection, analysis, and forecasting project focused on the Arabian Sea, Bay of Bengal, and wider North Indian Ocean.

> **Note:** These repositories are research and implementation references, not verified dependencies of MarineLens AI. Review each repository's current code, documentation, license, data sources, and maintenance status before reusing code.

## 1. Core GitHub repositories

### 1.1 Marine Heatwaves — Gulf of Naples
- **Repository:** https://github.com/LoreVass/marine-heatwaves-gulf-of-naples
- **Relevance:** Regional marine heatwave analysis using NOAA OISST v2.1.
- **Study:** SST data processing, climatology and threshold calculation, MHW event analysis, and visualization.
- **Potential use:** Reference the notebook workflow for loading SST data, performing regional analysis, and presenting event statistics.
- **Adaptation:** Its Gulf of Naples study region differs from MarineLens AI's target regions. Adapt geographic bounds and validate the workflow for the Arabian Sea and Bay of Bengal.

### 1.2 marineHeatWaves — Python implementation
- **Repository:** https://github.com/ecjoliver/marineHeatWaves
- **Relevance:** Python implementation of the marine heatwave event-detection approach associated with Hobday et al.
- **Study:** Event identification and event-level statistics.
- **Potential use:** Understand the scientific detection workflow and use it as a methodological reference when implementing and testing MHW detection.
- **Adaptation:** Verify assumptions, input format, baseline period, climatology settings, and compatibility with the project's data pipeline.

### 1.3 MHWapp
- **Repository:** https://github.com/robwschlegel/MHWapp
- **Relevance:** Marine heatwave tracking and visualization reference using NOAA OISST v2.1.
- **Study:** SST data processing, MHW products, and visualization.
- **Potential use:** Review how a marine heatwave workflow can be organized around data ingestion and user-facing visual outputs.
- **Adaptation:** Confirm current dependencies and processing steps before adopting any approach.

### 1.4 XMHW
- **Repository:** https://github.com/coecms/xmhw
- **Relevance:** Xarray-oriented marine heatwave analysis.
- **Study:** Gridded SST time series, event detection, and Xarray data structures.
- **Potential use:** Evaluate its approach for processing multidimensional NetCDF and gridded ocean-temperature datasets.
- **Adaptation:** Check supported Xarray versions, input requirements, computational limitations, and output structure.

### 1.5 OceanEmbed
- **Repository:** https://github.com/ShaunakKumar/OceanEmbed
- **Relevance:** Ocean-temperature forecasting and visualization reference with a North Indian Ocean focus.
- **Study:** Regional ocean data, interactive maps, forecast presentation, and NetCDF outputs.
- **Potential use:** Review regional dashboard design and how forecast information can be exposed through interactive visualizations.
- **Adaptation:** Do not assume its data, models, or forecast skill are suitable for MHW prediction. Inspect its methodology and evaluate independently.

## 2. Additional scientific and implementation references

| Repository | Main area to investigate | Link |
|---|---|---|
| RmarineHeatWaves | R-based marine heatwave event analysis | https://github.com/ajsmit/RmarineHeatWaves |
| heatwaveR | Marine heatwave detection, classification, and visualization | https://github.com/robwschlegel/heatwaveR |
| MHW_Forecasts | Research code related to marine heatwave forecasting | https://github.com/mjacox/MHW_Forecasts |

## 3. Suggested reading order

1. **marineHeatWaves** — understand the scientific event-detection implementation.
2. **marine-heatwaves-gulf-of-naples** — study an SST-to-MHW analysis workflow using NOAA OISST.
3. **xmhw** — investigate gridded NetCDF processing with Xarray.
4. **MHWapp** — review MHW data products and visualization.
5. **OceanEmbed** — examine regional ocean dashboard and forecasting presentation ideas.
6. **heatwaveR and RmarineHeatWaves** — compare independent implementations and event-analysis conventions.
7. **MHW_Forecasts** — investigate forecasting research and evaluation approaches.

## 4. Mapping references to MarineLens AI

| MarineLens AI workstream | References to inspect | What to learn |
|---|---|---|
| SST data analysis | Gulf of Naples repository, MHWapp | Data loading, quality checks, regional subsets, and SST plots |
| MHW methodology | marineHeatWaves, heatwaveR, RmarineHeatWaves | Event definition, threshold calculation, duration, and intensity |
| NetCDF and gridded processing | XMHW | Xarray data structures and multidimensional processing |
| Regional dashboard | OceanEmbed, MHWapp | Interactive maps, time-series views, and data presentation |
| Forecasting research | MHW_Forecasts, OceanEmbed | Forecast workflow, prediction horizons, and evaluation design |

## 5. Suggested project workflow

1. Obtain and document the source SST dataset and its version.
2. Inspect timestamps, coordinates, units, missing values, and spatial coverage.
3. Select the Arabian Sea and Bay of Bengal using documented geographic bounds.
4. Build reproducible notebooks for exploration, preprocessing, analysis, and visualization.
5. Implement MHW detection using a clearly documented scientific definition and climatology configuration.
6. Validate detected events against an independent implementation or suitable reference product where possible.
7. Develop forecasting models only after establishing reliable data splits and baseline results.
8. Evaluate forecasts with appropriate metrics and report limitations.
9. Expose validated results through the backend API and interactive dashboard.

## 6. Scientific methodology reference

Hobday, A. J., et al. (2016). *A hierarchical approach to defining marine heatwaves.* Progress in Oceanography.

- DOI: https://doi.org/10.1016/j.pocean.2015.12.014

A commonly used definition identifies an event when daily sea-surface temperature exceeds a seasonally varying 90th-percentile threshold for at least five consecutive days. Confirm and document the baseline period, climatology window, percentile method, and event-merging rules used in MarineLens AI.

## 7. Data source references

- **NOAA OISST:** https://www.ncei.noaa.gov/products/optimum-interpolation-sst
- **NOAA OISST v2.1 daily AVHRR data directory:** https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/
- **Copernicus Marine data catalogue:** https://data.marine.copernicus.eu/products
- **ERA5 single-level reanalysis:** https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels
- **NOAA Coral Reef Watch:** https://coralreefwatch.noaa.gov/

## 8. Review and reuse checklist

- [ ] Read the repository README and inspect the source code.
- [ ] Check its license and attribution requirements.
- [ ] Record the repository URL, access date, and commit/version reviewed.
- [ ] Confirm dataset source, version, spatial resolution, temporal coverage, and units.
- [ ] Check assumptions about climatology, baseline period, and MHW event detection.
- [ ] Test the workflow on a small subset of MarineLens AI data.
- [ ] Compare outputs against an independent method or reference where possible.
- [ ] Cite reused methods and code in project documentation and academic reports.
- [ ] Distinguish reproduced results from newly developed MarineLens AI methods.

---

**Project:** MarineLens AI  
**Focus:** Marine heatwave detection, analysis, and forecasting  
**Target regions:** Arabian Sea, Bay of Bengal, and North Indian Ocean
