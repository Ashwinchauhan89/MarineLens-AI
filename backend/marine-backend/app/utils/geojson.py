"""GeoJSON utility functions for spatial oceanographic data representation."""
from typing import Dict, Any, List


def create_polygon_feature(
    bounds: List[List[float]],
    properties: Dict[str, Any],
) -> Dict[str, Any]:
    """Builds a GeoJSON polygon feature from [[south, west], [north, east]] bounds."""
    south, west = bounds[0]
    north, east = bounds[1]

    coordinates = [[
        [west, south],
        [east, south],
        [east, north],
        [west, north],
        [west, south],
    ]]

    return {
        "type": "Feature",
        "geometry": {
            "type": "Polygon",
            "coordinates": coordinates,
        },
        "properties": properties,
    }


def create_point_feature(
    lat: float,
    lon: float,
    properties: Dict[str, Any],
) -> Dict[str, Any]:
    """Builds a GeoJSON point feature."""
    return {
        "type": "Feature",
        "geometry": {
            "type": "Point",
            "coordinates": [lon, lat],  # GeoJSON is [longitude, latitude]
        },
        "properties": properties,
    }


def create_feature_collection(features: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Wraps features into a valid GeoJSON FeatureCollection."""
    return {
        "type": "FeatureCollection",
        "features": features,
    }

