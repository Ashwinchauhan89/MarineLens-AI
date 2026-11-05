# Model Training and Evaluation Plan

## Purpose
This document defines an evaluation plan for SST forecasting and, if developed, MHW event prediction. No model performance is claimed here; populate results only after reproducible experiments.

## 1. Define the prediction task
Document:
- Target: future SST, SST anomaly, or MHW event probability
- Spatial scope: grid cell, regional average, or spatial field
- Forecast horizon
- Temporal frequency
- Intended use: research prototype or decision support

Do not combine different prediction targets in one metric table.

## 2. Candidate features
Potential inputs include historical SST, SST anomalies, seasonal indicators, lagged observations, and compatible atmospheric/ocean variables. Record source, units, temporal alignment, and missing-data treatment for each feature.

## 3. Baselines
1. **Persistence:** latest observed SST remains unchanged.
2. **Climatology:** predict the historical seasonal climatological value.
3. **Simple statistical model:** transparent regression baseline where appropriate.

Complex models should demonstrate improvement over relevant baselines on held-out periods.

## 4. Candidate models

| Model | Role | Notes |
|---|---|---|
| Linear Regression | Simple baseline | Initial comparison |
| Random Forest | Nonlinear tabular model | Requires temporal features |
| XGBoost | Gradient-boosted model | Tune on validation data only |
| LSTM | Sequence-model experiment | Requires sufficient data and careful evaluation |

## 5. Data splitting and leakage prevention
- Split observations chronologically.
- Keep the final test period untouched until model selection is complete.
- Fit scalers, imputers, and feature selectors on training data only.
- Prevent overlapping windows from leaking future information.
- Do not randomly shuffle time-series observations.
- Document spatial and temporal dependencies.

## 6. SST regression metrics
- **MAE:** mean absolute error
- **RMSE:** root mean squared error
- **Bias:** mean prediction error, with sign convention stated
- **R²:** coefficient of determination

Report units, horizon, sample count, region, and test period with every result.

## 7. MHW event metrics
Consider precision, recall, F1-score, false alarm rate, and event detection rate. Define temporal and spatial event matching explicitly.

## 8. Experiment tracking template

| Field | Value |
|---|---|
| Experiment ID / run date | TODO |
| Dataset/version | TODO |
| Target / forecast horizon | TODO |
| Train / validation / test periods | TODO |
| Features / preprocessing | TODO |
| Model / configuration | TODO |
| Metrics | TODO |
| Code revision / artifact location | TODO |

## 9. Reporting
Report baseline and model results together. Include limitations and uncertainty where possible. Do not present a single score as proof of operational forecasting skill.
