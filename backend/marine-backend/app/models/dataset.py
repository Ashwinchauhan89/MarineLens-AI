"""Dataset and DatasetProcessingJob models."""
from sqlalchemy import Column, String, Float, DateTime, Text, JSON, Integer, ForeignKey
from sqlalchemy.orm import relationship
from app.models.base import TimeStampedModel


class Dataset(TimeStampedModel):
    """Metadata record for an oceanographic dataset (e.g. NOAA OISST v2.1)."""
    __tablename__ = "datasets"

    name = Column(String(128), unique=True, index=True, nullable=False)
    provider = Column(String(128), nullable=False)
    version = Column(String(32), default="v2.1")
    description = Column(Text, nullable=True)
    file_path = Column(String(512), nullable=True)
    spatial_resolution_deg = Column(Float, default=0.25)
    temporal_resolution = Column(String(32), default="daily")
    lat_min = Column(Float, nullable=True)
    lat_max = Column(Float, nullable=True)
    lon_min = Column(Float, nullable=True)
    lon_max = Column(Float, nullable=True)
    start_date = Column(String(32), nullable=True)
    end_date = Column(String(32), nullable=True)
    status = Column(String(32), default="available")  # available, downloading, error
    metadata_json = Column(JSON, nullable=True)

    jobs = relationship("DatasetProcessingJob", back_populates="dataset", cascade="all, delete-orphan")


class DatasetProcessingJob(TimeStampedModel):
    """Job status tracker for dataset ingestion, slicing, and validation."""
    __tablename__ = "dataset_processing_jobs"

    dataset_id = Column(Integer, ForeignKey("datasets.id"), nullable=True)
    job_type = Column(String(64), nullable=False)  # ingestion, validation, climatology_calc
    status = Column(String(32), default="pending")  # pending, in_progress, completed, failed
    progress_percent = Column(Float, default=0.0)
    error_message = Column(Text, nullable=True)
    result_metadata = Column(JSON, nullable=True)

    dataset = relationship("Dataset", back_populates="jobs")

