"""Forecast, MLModel, and ModelEvaluation models."""
from sqlalchemy import Column, String, Float, Date, JSON, Text, ForeignKey, Integer
from sqlalchemy.orm import relationship
from app.models.base import TimeStampedModel


class MLModel(TimeStampedModel):
    """Metadata and persistence registry for machine learning forecasting models."""
    __tablename__ = "ml_models"

    model_id = Column(String(64), unique=True, index=True, nullable=False)
    name = Column(String(128), nullable=False)
    architecture = Column(String(128), nullable=False)
    version = Column(String(32), nullable=False)
    description = Column(Text, nullable=True)
    training_period = Column(String(128), nullable=True)
    validation_period = Column(String(128), nullable=True)
    input_variables = Column(JSON, nullable=True)
    supported_horizons = Column(JSON, nullable=True)  # [7, 14, 30]
    artifact_path = Column(String(512), nullable=True)
    metrics = Column(JSON, nullable=True)  # {mae, rmse, r2, precision, recall, f1Score}

    evaluations = relationship("ModelEvaluation", back_populates="model", cascade="all, delete-orphan")
    forecasts = relationship("Forecast", back_populates="model")


class ModelEvaluation(TimeStampedModel):
    """Chronological out-of-sample evaluation record."""
    __tablename__ = "model_evaluations"

    model_id = Column(Integer, ForeignKey("ml_models.id"), nullable=False)
    evaluation_date = Column(Date, nullable=False)
    dataset_period = Column(String(128), nullable=False)
    mae = Column(Float, nullable=False)
    rmse = Column(Float, nullable=False)
    r2 = Column(Float, nullable=True)
    precision = Column(Float, nullable=True)
    recall = Column(Float, nullable=True)
    f1_score = Column(Float, nullable=True)
    notes = Column(Text, nullable=True)

    model = relationship("MLModel", back_populates="evaluations")


class Forecast(TimeStampedModel):
    """Forecast generation run record."""
    __tablename__ = "forecasts"

    model_id = Column(Integer, ForeignKey("ml_models.id"), nullable=True)
    model_name = Column(String(64), nullable=False)
    target_region = Column(String(32), nullable=False)
    initialization_date = Column(Date, nullable=False)
    horizon_days = Column(Integer, nullable=False)
    predictions_json = Column(JSON, nullable=False)
    disclaimer = Column(Text, nullable=True)

    model = relationship("MLModel", back_populates="forecasts")

