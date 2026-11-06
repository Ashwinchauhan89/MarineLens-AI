# MarineLens AI — Backend

The official backend implementation for MarineLens AI is located in:

📁 [`marine-backend/`](./marine-backend/)

For full architectural documentation, API contracts, scientific methodology, installation instructions, and testing details, please refer directly to the [MarineLens Backend Documentation](./marine-backend/README.md).

### Quick Start

```bash
cd backend/marine-backend
pip install -r requirements.txt
python -m alembic upgrade head
uvicorn app.main:app --reload
```

- API Documentation: [http://localhost:8000/docs](http://localhost:8000/docs)
- Test Suite: `python -m pytest tests -v`
