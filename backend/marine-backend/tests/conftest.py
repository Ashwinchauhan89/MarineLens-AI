"""Pytest test configuration and fixtures."""
import sys
from pathlib import Path
import pytest
from fastapi.testclient import TestClient

# Add marine-backend to sys.path
backend_root = Path(__file__).resolve().parent.parent
if str(backend_root) not in sys.path:
    sys.path.insert(0, str(backend_root))

from app.main import app
from app.core.database import init_db
from app.services.dataset_service import dataset_service


@pytest.fixture(scope="session", autouse=True)
def setup_test_environment():
    """Initializes tables and ensures benchmark dataset exists for testing."""
    init_db()
    # Ensure benchmark dataset exists
    dataset_service.generate_synthetic_benchmark_dataset()
    yield


@pytest.fixture
def client():
    """FastAPI TestClient fixture."""
    with TestClient(app) as test_client:
        yield test_client

