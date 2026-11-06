"""Application Configuration Module using Pydantic Settings v2.
"""
from typing import List, Union
from pathlib import Path
from pydantic import AnyHttpUrl, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Global configuration settings for MarineLens AI Backend."""

    PROJECT_NAME: str = "MarineLens AI"
    VERSION: str = "1.0.0"
    DESCRIPTION: str = (
        "AI-Powered Marine Heatwave Detection, Analysis, and Forecasting Platform "
        "for the Arabian Sea, Bay of Bengal, and North Indian Ocean."
    )
    API_V1_STR: str = "/api/v1"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True

    HOST: str = "0.0.0.0"
    PORT: int = 8000

    # CORS configuration
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8000",
        "https://marinelens.ai",
    ]

    @field_validator("CORS_ORIGINS", mode="before")
    @classmethod
    def assemble_cors_origins(cls, v: Union[str, List[str]]) -> List[str]:
        if isinstance(v, str) and not v.startswith("["):
            return [i.strip() for i in v.split(",") if i.strip()]
        elif isinstance(v, list):
            return v
        return ["http://localhost:3000", "http://127.0.0.1:3000"]

    # Database Configuration (Neon DB / PostgreSQL / SQLite fallback)
    DATABASE_URL: str = "sqlite:///./marinelens.db"
    DB_ECHO: bool = False

    # Clerk Authentication
    CLERK_SECRET_KEY: str = ""
    CLERK_ISSUER: str = ""
    CLERK_JWKS_URL: str = ""
    REQUIRE_AUTH: bool = False  # Set to True in production to enforce Clerk tokens on sensitive mutations

    # Storage paths
    BASE_DIR: Path = Path(__file__).resolve().parent.parent.parent
    DATA_RAW_DIR: Path = BASE_DIR / "data" / "raw"
    DATA_PROCESSED_DIR: Path = BASE_DIR / "data" / "processed"
    MODELS_DIR: Path = BASE_DIR / "models_store"
    REPORTS_DIR: Path = BASE_DIR / "generated_reports"

    # Default Scientific MHW Parameters (Hobday et al. 2016)
    DEFAULT_CLIMATOLOGY_PERIOD: str = "1991-2020"
    DEFAULT_PERCENTILE_THRESHOLD: float = 90.0
    DEFAULT_MIN_DURATION_DAYS: int = 5
    DEFAULT_MAX_GAP_DAYS: int = 2

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )


settings = Settings()

# Ensure runtime directories exist
settings.DATA_RAW_DIR.mkdir(parents=True, exist_ok=True)
settings.DATA_PROCESSED_DIR.mkdir(parents=True, exist_ok=True)
settings.MODELS_DIR.mkdir(parents=True, exist_ok=True)
settings.REPORTS_DIR.mkdir(parents=True, exist_ok=True)

