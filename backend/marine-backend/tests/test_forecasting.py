"""Unit and integration tests for AI-based Forecasting module."""


def test_get_forecast_models(client):
    response = client.get("/api/v1/forecast/history")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) >= 4

    model_ids = [m["id"] for m in data]
    assert "ocean-convlstm-v2" in model_ids
    assert "marine-transformer-v1" in model_ids
    assert "xgboost-baseline" in model_ids


def test_run_forecast_endpoint(client):
    payload = {
        "region": "as",
        "horizonDays": 14,
        "modelId": "ocean-convlstm-v2",
    }
    response = client.post("/api/v1/forecasts", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "model" in data
    assert "predictions" in data
    assert len(data["predictions"]) == 14

    first_pred = data["predictions"][0]
    assert "predictedSst" in first_pred
    assert "predictedAnomaly" in first_pred
    assert "lowerBound" in first_pred
    assert "upperBound" in first_pred
    assert "mhwProbability" in first_pred
    assert first_pred["lowerBound"] <= first_pred["predictedSst"] <= first_pred["upperBound"]


def test_train_model_endpoint(client):
    payload = {
        "region": "as",
        "modelType": "linear",
        "trainStartDate": "1990-01-01",
        "trainEndDate": "2015-12-31",
        "validationStartDate": "2016-01-01",
        "validationEndDate": "2024-12-31",
    }
    response = client.post("/api/v1/forecast/train", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "trained_and_persisted"
    assert "metrics" in data
    assert data["metrics"]["mae"] > 0.0
    assert data["metrics"]["rmse"] > 0.0

