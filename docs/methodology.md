# Scientific Methodology

## 1. Overview
This document describes the planned SST processing, anomaly calculation, MHW detection, and forecasting evaluation workflow. Record final parameter choices with every experiment.

## 2. Data ingestion
1. Obtain SST files from a documented source and product version.
2. Preserve original files as immutable raw inputs.
3. Inspect metadata, coordinates, units, calendar, time coverage, and missing values.
4. Validate timestamps and check for duplicate or missing days.
5. Record source URLs, download dates, filenames, and checksums where practical.

## 3. Spatial subset
Select the Arabian Sea and Bay of Bengal using documented geographic bounds. Confirm latitude ordering before slicing. Inspect coastlines and land masks so invalid grid cells are not treated as ocean observations.

## 4. Quality control
- Confirm SST units and conversions.
- Decode fill values and missing observations correctly.
- Check time continuity and coordinate consistency.
- Retain metadata and source provenance.
- Document any interpolation or filtering.

## 5. Climatology and threshold
A commonly used Hobday-style definition identifies an MHW when daily SST exceeds a seasonally varying 90th-percentile threshold for at least five consecutive days.

Document:
- Climatological reference period
- Day-of-year window and smoothing
- Percentile calculation method
- Leap-day treatment
- Missing-data policy
- Event-joining or gap allowance, if used

The 90th-percentile threshold is seasonally varying, not a single fixed annual value.

## 6. Anomalies
Calculate `SST anomaly = observed SST - seasonal climatological SST`. State whether values are absolute temperature differences or standardized anomalies, and always report units.

## 7. Event detection
1. Compare daily SST with the seasonal threshold.
2. Identify consecutive exceedance periods.
3. Apply the minimum-duration criterion.
4. Apply any documented event-joining rule.
5. Calculate start/end dates, duration, maximum intensity, mean intensity, and cumulative intensity.

Specify whether events are detected independently at each grid cell or from an area-averaged regional time series; these answer different scientific questions.

## 8. Validation
Compare against an independent implementation or reference product where appropriate. Test sensitivity to baseline and climatology settings. Inspect representative events and check edge effects, missing days, and spatial masks.

## 9. Forecasting
Define the target (future SST, SST anomaly, or MHW probability) and forecast horizon before training. Use chronological train/validation/test splits. Fit preprocessing on training data only and compare candidate models against persistence and climatology baselines.

## 10. Reproducibility
Record dataset/version, geographic bounds, time range, climatology settings, preprocessing, code revision, package versions, output paths, and run date.
