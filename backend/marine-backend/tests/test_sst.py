"""Unit and integration tests for Sea Surface Temperature (SST) endpoints."""


def test_get_daily_observations(client):
    response = client.get("/api/v1/observations/sst?region=as&days=30")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) == 30

    item = data[0]
    assert "date" in item
    assert "sst" in item
    assert "climatology" in item
    assert "threshold90" in item
    assert "anomaly" in item
    assert "isMhw" in item


def test_inspect_point(client):
    # Coordinate in Arabian Sea: 17.5°N, 65.0°E
    response = client.get("/api/v1/observations/point?lat=17.5&lon=65.0")
    assert response.status_code == 200
    data = response.json()
    assert data["lat"] == 17.5
    assert data["lon"] == 65.0
    assert "sst" in data
    assert "climatology" in data
    assert "anomaly" in data
    assert "sparkline" in data
    assert len(data["sparkline"]) == 14


def test_inspect_point_invalid_coordinates(client):
    # Invalid latitude > 90
    response = client.get("/api/v1/observations/point?lat=120.0&lon=65.0")
    assert response.status_code == 422


def test_sst_statistics(client):
    response = client.get("/api/v1/sst/statistics?region=bob")
    assert response.status_code == 200
    data = response.json()
    assert data["region"] == "BOB"
    assert "mean_sst" in data
    assert "min_sst" in data
    assert "max_sst" in data
    assert "mean_anomaly" in data

