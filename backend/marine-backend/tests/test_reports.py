"""Unit and integration tests for Report generation and CSV export."""


def test_generate_report(client):
    payload = {
        "title": "Arabian Sea Thermal Wave Diagnostic",
        "region": "as",
        "dateRange": {"start": "2023-01-01", "end": "2024-12-31"},
        "sections": {
            "executiveSummary": True,
            "kpiOverview": True,
            "activeEvents": True,
            "climatologyAnalysis": True,
            "forecastOutlook": True,
            "ecologicalStress": True,
            "dataSourcesAndMethodology": True,
        },
        "author": "Dr. Oceanographer",
        "institution": "Ocean Research Laboratory",
    }
    response = client.post("/api/v1/reports", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "reportId" in data
    assert "summary" in data
    assert "metrics" in data
    assert "events" in data


def test_export_report_csv(client):
    response = client.get("/api/v1/reports/export?region=as&format=csv")
    assert response.status_code == 200
    assert "text/csv" in response.headers["content-type"]
    assert "date,sst,climatology" in response.text

