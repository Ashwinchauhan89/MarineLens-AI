"""Marine Heatwave Event model based on Hobday et al. (2016) framework."""
from sqlalchemy import Column, String, Float, Date, Boolean, JSON, Text, Index
from app.models.base import TimeStampedModel


class MarineHeatwaveEvent(TimeStampedModel):
    """Detected Marine Heatwave Event record."""
    __tablename__ = "mhw_events"

    event_id = Column(String(64), unique=True, index=True, nullable=False)
    name = Column(String(128), nullable=False)
    region = Column(String(64), index=True, nullable=False)
    region_code = Column(String(16), index=True, nullable=False)

    start_date = Column(Date, index=True, nullable=False)
    end_date = Column(Date, nullable=True)
    is_ongoing = Column(Boolean, default=False, index=True)
    duration_days = Column(Float, nullable=False)

    mean_intensity = Column(Float, nullable=False)  # °C above climatology
    max_intensity = Column(Float, nullable=False)   # °C above climatology
    cumulative_intensity = Column(Float, nullable=False)  # °C·days

    category = Column(String(32), index=True, nullable=False)  # Moderate, Strong, Severe, Extreme
    category_multiplier = Column(Float, default=1.0)  # Multiplier of (threshold - climatology)

    center_lat = Column(Float, nullable=False)
    center_lon = Column(Float, nullable=False)
    footprint_radius_km = Column(Float, default=150.0)
    affected_area_km2 = Column(Float, default=50000.0)

    impacted_reefs = Column(JSON, nullable=True)
    description = Column(Text, nullable=True)

    __table_args__ = (
        Index("idx_mhw_region_dates", "region_code", "start_date"),
    )

