"""Analysis Report model."""
from sqlalchemy import Column, String, Date, JSON, Text
from app.models.base import TimeStampedModel


class AnalysisReport(TimeStampedModel):
    """Generated scientific research report."""
    __tablename__ = "analysis_reports"

    report_id = Column(String(64), unique=True, index=True, nullable=False)
    title = Column(String(256), nullable=False)
    region = Column(String(32), index=True, nullable=False)
    author = Column(String(128), nullable=True)
    institution = Column(String(128), nullable=True)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)
    summary = Column(Text, nullable=False)
    metrics_snapshot = Column(JSON, nullable=True)
    events_snapshot = Column(JSON, nullable=True)
    sections_config = Column(JSON, nullable=True)

