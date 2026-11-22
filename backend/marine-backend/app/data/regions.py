"""Canonical ocean region definitions for the North Indian Ocean basin.
Directly aligned with frontend src/constants/regions.ts.
"""
from typing import Dict, Any, List

OCEAN_REGIONS: List[Dict[str, Any]] = [
    {
        "id": "nio",
        "name": "Northern Indian Ocean (Basin)",
        "code": "NIO",
        "description": "Comprehensive tropical basin covering Arabian Sea, Bay of Bengal, and north of equator",
        "bounds": [[0.0, 45.0], [26.0, 100.0]],  # [[south, west], [north, east]]
        "center": [14.0, 76.0],  # [lat, lon]
        "zoom": 5,
        "lat_min": 0.0,
        "lat_max": 26.0,
        "lon_min": 45.0,
        "lon_max": 100.0,
    },
    {
        "id": "as",
        "name": "Arabian Sea",
        "code": "AS",
        "description": "North-western Indian Ocean bounded by Indian subcontinent, Arabian Peninsula, and Horn of Africa",
        "bounds": [[8.0, 50.0], [25.0, 77.0]],
        "center": [17.5, 65.0],
        "zoom": 6,
        "lat_min": 8.0,
        "lat_max": 25.0,
        "lon_min": 50.0,
        "lon_max": 77.0,
    },
    {
        "id": "bob",
        "name": "Bay of Bengal",
        "code": "BoB",
        "description": "North-eastern Indian Ocean characterized by massive freshwater influx from Ganges-Brahmaputra and high thermal stratification",
        "bounds": [[5.0, 78.0], [23.0, 98.0]],
        "center": [15.0, 88.0],
        "zoom": 6,
        "lat_min": 5.0,
        "lat_max": 23.0,
        "lon_min": 78.0,
        "lon_max": 98.0,
    },
    {
        "id": "eio",
        "name": "Equatorial Indian Ocean",
        "code": "EIO",
        "description": "Tropical inter-basin corridor strongly influenced by Indian Ocean Dipole (IOD) and Madden-Julian Oscillation",
        "bounds": [[-5.0, 55.0], [5.0, 95.0]],
        "center": [0.0, 75.0],
        "zoom": 6,
        "lat_min": -5.0,
        "lat_max": 5.0,
        "lon_min": 55.0,
        "lon_max": 95.0,
    },
    {
        "id": "lak",
        "name": "Lakshadweep Sea",
        "code": "LAK",
        "description": "Marginal sea bordering southwest India and Maldives, high density of coral atolls vulnerable to thermal bleaching",
        "bounds": [[7.0, 71.0], [14.0, 76.0]],
        "center": [10.5, 73.0],
        "zoom": 7,
        "lat_min": 7.0,
        "lat_max": 14.0,
        "lon_min": 71.0,
        "lon_max": 76.0,
    },
    {
        "id": "and",
        "name": "Andaman & Nicobar Sea",
        "code": "AND",
        "description": "Eastern marginal basin enclosed by Andaman-Nicobar archipelago and Malay peninsula",
        "bounds": [[6.0, 91.0], [15.0, 97.0]],
        "center": [11.0, 94.0],
        "zoom": 7,
        "lat_min": 6.0,
        "lat_max": 15.0,
        "lon_min": 91.0,
        "lon_max": 97.0,
    },
]

REGIONS_BY_ID: Dict[str, Dict[str, Any]] = {r["id"]: r for r in OCEAN_REGIONS}
REGIONS_BY_CODE: Dict[str, Dict[str, Any]] = {r["code"].lower(): r for r in OCEAN_REGIONS}





# def get_region_info(region_identifier: str) -> Dict[str, Any]:
#     """Retrieves region metadata by ID or code, defaulting to NIO."""
#     clean_id = region_identifier.lower().strip()
#     if clean_id in REGIONS_BY_ID:
#         return REGIONS_BY_ID[clean_id]
#     if clean_id in REGIONS_BY_CODE:
#         return REGIONS_BY_CODE[clean_id]
#     return REGIONS_BY_ID["nio"]



def get_region_info(region_identifier: str) -> Dict[str, Any]:
    """Retrieves region metadata by ID or code, defaulting to NIO."""
    clean_id = region_identifier.lower().strip()
    if clean_id in REGIONS_BY_ID:
        return REGIONS_BY_ID[clean_id]
    if clean_id in REGIONS_BY_CODE:
        return REGIONS_BY_CODE[clean_id]
    return REGIONS_BY_ID["nio"]
