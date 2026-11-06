"""Schemas package initialization."""
from app.schemas.common import (
    HealthResponse,
    DatabaseHealthResponse,
    SystemHealthResponse,
    ErrorDetail,
)
from app.schemas.dataset import (
    DataSourceItem,
    DatasetMetadata,
    DatasetValidationResponse,
)
from app.schemas.sst import (
    MhwCategory,
    DailyObservation,
    PointSparklineItem,
    PointInspectionData,
    SSTStatistics,
)
from app.schemas.heatwave import (
    MhwEvent,
    DetectionParams,
    DetectionRunResult,
    HistoricalYearStats,
    DurationDistributionBin,
    SeasonalMonthlyStat,
    RegionalComparisonStat,
)
from app.schemas.forecast import (
    ForecastModelInfo,
    ForecastPoint,
    ForecastRequest,
    ForecastResponse,
    TrainModelRequest,
    TrainModelResponse,
    ModelMetrics,
)
from app.schemas.indicator import EcologicalPoint
from app.schemas.dashboard import (
    KpiMetrics,
    DashboardSummaryResponse,
)
from app.schemas.report import (
    ReportConfig,
    ReportResponse,
)

__all__ = [
    "HealthResponse",
    "DatabaseHealthResponse",
    "SystemHealthResponse",
    "ErrorDetail",
    "DataSourceItem",
    "DatasetMetadata",
    "DatasetValidationResponse",
    "MhwCategory",
    "DailyObservation",
    "PointSparklineItem",
    "PointInspectionData",
    "SSTStatistics",
    "MhwEvent",
    "DetectionParams",
    "DetectionRunResult",
    "HistoricalYearStats",
    "DurationDistributionBin",
    "SeasonalMonthlyStat",
    "RegionalComparisonStat",
    "ForecastModelInfo",
    "ForecastPoint",
    "ForecastRequest",
    "ForecastResponse",
    "TrainModelRequest",
    "TrainModelResponse",
    "ModelMetrics",
    "EcologicalPoint",
    "KpiMetrics",
    "DashboardSummaryResponse",
    "ReportConfig",
    "ReportResponse",
]

