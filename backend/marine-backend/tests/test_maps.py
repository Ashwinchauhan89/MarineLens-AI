"""Unit and integration tests for Geographic and Map endpoints."""


def test_get_map_regions(client):
    response = client.get("/api/v1/maps/regions")
    assert response.status_code == 200
    data = response.json()
    assert data["type"] == "FeatureCollection"
    assert "features" in data
    assert len(data["features"]) >= 3

    first_feat = data["features"][0]
    assert first_feat["type"] == "Feature"
    assert first_feat["geometry"]["type"] == "Polygon"
    assert "properties" in first_feat
    assert "name" in first_feat["properties"]


def test_get_map_sst(client):
    response = client.get("/api/v1/maps/sst?region=as")
    assert response.status_code == 200
    data = response.json()
    assert data["type"] == "FeatureCollection"
    assert len(data["features"]) > 0

    first_feat = data["features"][0]
    assert first_feat["geometry"]["type"] == "Point"
    assert "sst" in first_feat["properties"]
    assert "anomaly" in first_feat["properties"]


def test_get_map_heatwaves(client):
    response = client.get("/api/v1/maps/heatwaves?region=as")
    assert response.status_code == 200
    data = response.json()
    assert data["type"] == "FeatureCollection"

