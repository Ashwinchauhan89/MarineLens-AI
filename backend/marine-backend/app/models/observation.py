"""SST observation and aggregated summaries."""
from sqlalchemy import Column, String, Float, Date, Boolean, Index
from app.models.base import TimeStampedModel


class SSTObservation(TimeStampedModel):
    """Regional daily SST observation and anomaly."""
    __tablename__ = "sst_observations"

    region = Column(String(32), index=True, nullable=False)  # nio, as, bob, eio, lak, and
    date = Column(Date, index=True, nullable=False)
    sst = Column(Float, nullable=False)
    climatology = Column(Float, nullable=False)
    threshold90 = Column(Float, nullable=False)
    threshold95 = Column(Float, nullable=True)
    anomaly = Column(Float, nullable=False)
    is_mhw = Column(Boolean, default=False, index=True)
    category = Column(String(32), nullable=True)  # Moderate, Strong, Severe, Extreme

    __table_args__ = (
        Index("idx_region_date", "region", "date", unique=True),
    )


class SSTSummary(TimeStampedModel):
    """Monthly / Annual aggregated SST statistics."""
    __tablename__ = "sst_summaries"

    region = Column(String(32), index=True, nullable=False)
    period_type = Column(String(16), nullable=False)  # monthly, annual
    period_value = Column(String(16), nullable=False)  # e.g. "2024-05", "2024"
    mean_sst = Column(Float, nullable=False)
    min_sst = Column(Float, nullable=False)
    max_sst = Column(Float, nullable=False)
    mean_anomaly = Column(Float, nullable=False)
    mhw_days_count = Column(Float, default=0)

