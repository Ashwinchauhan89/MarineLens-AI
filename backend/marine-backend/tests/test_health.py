"""Unit and integration tests for Health monitoring endpoints."""


def test_root_health(client):
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "version" in data


def test_api_v1_health(client):
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["service"] == "MarineLens AI"


def test_database_health(client):
    response = client.get("/api/v1/health/database")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] in ["connected", "disconnected"]


def test_system_health(client):
    response = client.get("/api/v1/health/system")
    assert response.status_code == 200
    data = response.json()
    assert "api" in data
    assert "database" in data
    assert "dataset_storage" in data

