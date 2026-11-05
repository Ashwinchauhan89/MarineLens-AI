# Research Overview

## Project
**MarineLens AI — Marine Heatwave Detection, Analysis, and Forecasting System**

## Background
Marine heatwaves (MHWs) are periods of unusually high ocean temperatures that can affect marine ecosystems, fisheries, coral reefs, and ocean–atmosphere interactions. Their analysis requires consistent sea-surface temperature (SST) observations and a documented detection method.

## Problem statement
The project aims to establish a reproducible workflow to inspect SST observations, identify anomalously warm events, summarize their characteristics, and investigate forecasting approaches for the Arabian Sea, Bay of Bengal, and wider North Indian Ocean.

## Objectives
1. Acquire and inspect historical SST datasets.
2. Prepare quality-controlled regional SST time series.
3. Calculate climatology and SST anomalies.
4. Detect MHW events using a documented scientific definition.
5. Summarize event duration, intensity, and spatial distribution.
6. Establish forecasting baselines and evaluate candidate models.
7. Present validated outputs through an interactive application.

## Research questions
- How does SST vary over time in the selected regions?
- Where and when do SST anomalies occur?
- What events are detected under the selected climatology and threshold settings?
- How do event duration and intensity vary by region and season?
- Do forecasting models outperform persistence or climatology baselines?

## Study area
Initial target regions are the Arabian Sea and Bay of Bengal, with possible extension to the wider North Indian Ocean. Record exact geographic bounds and coordinate conventions in each analysis.

## Scope and limitations
The initial scope is SST analysis and MHW detection. Forecasting remains experimental until evaluated on temporally held-out data. Do not report model accuracy, event counts, or live conditions until calculated from verified data and reproducible code.

## Expected deliverables
- Dataset inventory and provenance
- Reproducible analysis notebooks
- SST preprocessing and visualization
- MHW detection implementation and event catalogue
- Forecasting baselines and evaluation report
- Backend API and frontend visualizations, if implemented

## Primary scientific reference
Hobday, A. J., et al. (2016). *A hierarchical approach to defining marine heatwaves*. Progress in Oceanography. https://doi.org/10.1016/j.pocean.2015.12.014
