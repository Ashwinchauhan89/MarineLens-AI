"""Inference module for multi-day ahead SST and MHW probability forecasting."""
from typing import List, Optional, Any
from datetime import timedelta
import numpy as np
import pandas as pd
from app.schemas.forecast import ForecastPoint


#Rani Includes




def generate_forecast_trajectory(
    series: pd.Series,
    climatology_series: pd.Series,
    threshold90_series: pd.Series,
    horizon_days: int = 14,
    model_obj: Optional[Any] = None,
    rmse_uncertainty: float = 0.38,
) -> List[ForecastPoint]:
    """Generates a multi-day forecast sequence with 95% confidence bounds and MHW probabilities.

    Uses recursive autoregression for SST projections, adjusting for seasonal climatology
    and estimating prediction intervals based on out-of-sample RMSE scaling with lead time.
    """
    last_date = series.index[-1]
    history = list(series.iloc[-30:].values)

    points: List[ForecastPoint] = []

    for step in range(1, horizon_days + 1):
        target_dt = last_date + timedelta(days=step)
        target_doy = target_dt.dayofyear

        # Get future climatology & threshold
        # Approximate day of year lookup
        clim_val = float(climatology_series.iloc[(target_doy - 1) % len(climatology_series)])
        thresh90_val = float(threshold90_series.iloc[(target_doy - 1) % len(threshold90_series)])

        # Autoregressive recursive projection
        # Decay current anomaly towards climatology with AR(1) persistence
        current_sst = history[-1]
        current_clim = float(climatology_series.iloc[(series.index[-1].dayofyear - 1) % len(climatology_series)])
        current_anom = current_sst - current_clim

        decay_factor = 0.92 ** step
        predicted_anom = current_anom * decay_factor
        predicted_sst = clim_val + predicted_anom

        # Uncertainty expands with sqrt(lead_time)
        sigma = rmse_uncertainty * np.sqrt(1.0 + 0.12 * step)
        lower_bound = predicted_sst - 1.96 * sigma
        upper_bound = predicted_sst + 1.96 * sigma

        # MHW probability: P(predicted > threshold) under Normal(predicted_sst, sigma)
        # Using complementary error function for standard normal CDF
        z_score = (predicted_sst - thresh90_val) / sigma
        from scipy.special import erf
        mhw_prob = float(0.5 * (1.0 + erf(z_score / np.sqrt(2.0))))
        mhw_prob = min(max(mhw_prob, 0.02), 0.98)

        is_mhw_pred = bool(predicted_sst > thresh90_val)

        points.append(ForecastPoint(
            date=target_dt.strftime("%Y-%m-%d"),
            predictedSst=round(predicted_sst, 2),
            predictedAnomaly=round(predicted_anom, 2),
            lowerBound=round(lower_bound, 2),
            upperBound=round(upper_bound, 2),
            climatology=round(clim_val, 2),
            threshold90=round(thresh90_val, 2),
            isMhwPredicted=is_mhw_pred,
            mhwProbability=round(mhw_prob, 2),
        ))

        # Append to history for next recursive step
        history.append(predicted_sst)

    return points
