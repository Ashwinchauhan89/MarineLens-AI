"""Unit and integration tests for Hobday et al. (2016) MHW Detection Engine."""
import numpy as np
import pandas as pd
import pytest

from app.services.mhw_detection_service import mhw_detection_service
from app.schemas.heatwave import DetectionParams


def test_hobday_5_day_criterion():
    """Verifies that an exceedance lasting < 5 days is rejected, while >= 5 days is detected."""
    dates = pd.date_range("2020-01-01", "2020-03-31", freq="D")
    base_sst = pd.Series(28.0, index=dates)

    # Inject a 4-day spike at day 10..13 (Should NOT be detected as an MHW)
    spike_4days = base_sst.copy()
    spike_4days.iloc[10:14] = 31.0

    # Inject a 5-day spike at day 30..34 (MUST be detected as an MHW)
    spike_5days = base_sst.copy()
    spike_5days.iloc[30:35] = 31.0

    params = DetectionParams(
        region="nio",
        startDate="2020-01-01",
        endDate="2020-03-31",
        minDurationDays=5,
        maxGapDays=2,
    )

    result_4days = mhw_detection_service.detect_events_from_series(spike_4days, params)
    assert result_4days.totalEventsDetected == 0

    result_5days = mhw_detection_service.detect_events_from_series(spike_5days, params)
    assert result_5days.totalEventsDetected == 1
    event = result_5days.events[0]
    assert event.durationDays == 5.0
    assert event.maxIntensity > 0.0


def test_hobday_gap_allowance_joining():
    """Verifies that two consecutive exceedances separated by <= maxGapDays are joined into one event."""
    dates = pd.date_range("2020-01-01", "2020-03-31", freq="D")
    base_sst = pd.Series(28.0, index=dates)

    # Day 10..15 (6 days high), day 16 (1 day gap below threshold), day 17..22 (6 days high)
    # Gap is 1 day <= maxGapDays (2 days). Hobday methodology states they must be merged.
    series = base_sst.copy()
    series.iloc[10:16] = 31.0
    series.iloc[16] = 28.0  # 1 day dip
    series.iloc[17:23] = 31.0

    params = DetectionParams(
        region="nio",
        startDate="2020-01-01",
        endDate="2020-03-31",
        minDurationDays=5,
        maxGapDays=2,
    )

    result = mhw_detection_service.detect_events_from_series(series, params)
    assert result.totalEventsDetected == 1
    # Joined duration: 10 to 22 inclusive = 13 days
    assert result.events[0].durationDays == 13.0


def test_hobday_category_classification():
    """Verifies Hobday et al. (2018) categorization multipliers."""
    # clim=28.0, thresh=29.0 -> diff=1.0°C
    # Moderate: anomaly in [1.0, 2.0)
    cat_mod, mult_mod = mhw_detection_service.classify_category(max_sst=29.5, clim=28.0, thresh=29.0)
    assert cat_mod == "Moderate"
    assert 1.0 <= mult_mod < 2.0

    # Strong: anomaly in [2.0, 3.0)
    cat_str, mult_str = mhw_detection_service.classify_category(max_sst=30.5, clim=28.0, thresh=29.0)
    assert cat_str == "Strong"
    assert 2.0 <= mult_str < 3.0

    # Severe: anomaly in [3.0, 4.0)
    cat_sev, mult_sev = mhw_detection_service.classify_category(max_sst=31.5, clim=28.0, thresh=29.0)
    assert cat_sev == "Severe"
    assert 3.0 <= mult_sev < 4.0

    # Extreme: anomaly >= 4.0
    cat_ext, mult_ext = mhw_detection_service.classify_category(max_sst=32.5, clim=28.0, thresh=29.0)
    assert cat_ext == "Extreme"
    assert mult_ext >= 4.0


def test_mhw_detection_endpoint(client):
    """Tests the /api/v1/events/detect API endpoint."""
    payload = {
        "region": "as",
        "startDate": "2023-01-01",
        "endDate": "2024-12-31",
        "climatologyPeriod": "1991-2020",
        "percentileThreshold": 90.0,
        "minDurationDays": 5,
        "maxGapDays": 2,
    }
    response = client.post("/api/v1/events/detect", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "totalEventsDetected" in data
    assert "events" in data
    assert "executionTimeMs" in data
    assert "categoryBreakdown" in data

