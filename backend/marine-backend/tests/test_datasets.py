"""Unit and integration tests for Datasets and Data Sources."""


def test_get_data_sources(client):
    response = client.get("/api/v1/data-sources")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) >= 3

    sources = [s["id"] for s in data]
    assert "noaa-oisst-v21" in sources


def test_get_dataset_status(client):
    response = client.get("/api/v1/datasets/status")
    assert response.status_code == 200
    data = response.json()
    assert "status" in data
    assert "regions_supported" in data

