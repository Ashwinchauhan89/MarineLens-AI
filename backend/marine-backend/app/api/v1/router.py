"""Combined API v1 Router.
Includes all REST resources and direct aliases for the MarineLens AI frontend.
"""
from fastapi import APIRouter
from app.api.v1.endpoints import (
    health,
    dashboard,
    datasets,
    sst,
    heatwaves,
    forecasting,
    analytics,
    indicators,
    maps,
    reports,
)

api_router = APIRouter()

# Health endpoints
api_router.include_router(health.router, tags=["Health"])

# Dashboard & Overview
api_router.include_router(dashboard.router, tags=["Dashboard & Overview"])

# Datasets & Sources
api_router.include_router(datasets.router, tags=["Datasets"])

# Sea Surface Temperature
api_router.include_router(sst.router, tags=["Sea Surface Temperature"])

# Marine Heatwaves (Hobday et al. 2016)
api_router.include_router(heatwaves.router, tags=["Marine Heatwaves"])

# AI-Based Forecasting
api_router.include_router(forecasting.router, tags=["Forecasting"])

# Analytics & Historical Trends
api_router.include_router(analytics.router, tags=["Analytics"])

# Ecological Indicators
api_router.include_router(indicators.router, tags=["Ecological Indicators"])

# Maps & Spatial Services
api_router.include_router(maps.router, tags=["Maps & Spatial"])

# Reports & Export
api_router.include_router(reports.router, tags=["Reports & Export"])

