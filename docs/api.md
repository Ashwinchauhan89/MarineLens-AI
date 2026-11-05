# Backend API Documentation

## Status
The routes below are proposed API targets, not verified existing endpoints. Update this document to match implemented FastAPI routes and schemas.

## Proposed service
- Framework option: FastAPI
- Local base URL example: `http://localhost:8000`
- Interactive docs: `/docs`
- Health route: `/health`

## Proposed endpoints

| Method | Route | Purpose |
|---|---|---|
| GET | `/health` | Service health check |
| GET | `/api/temperature` | Retrieve SST for a region/time range |
| GET | `/api/temperature/anomaly` | Retrieve SST anomalies |
| GET | `/api/heatwaves` | List detected MHW events |
| GET | `/api/heatwaves/{event_id}` | Retrieve one event and its metrics |
| GET | `/api/forecast` | Retrieve forecast output |
| GET | `/api/dashboard/summary` | Retrieve dashboard summary |

## Suggested query parameters
- `region`: documented region identifier
- `start_date`, `end_date`: requested date range
- `bbox`: optional geographic bounding box
- `resolution`: optional output resolution, if supported

Validate date ranges, coordinate bounds, and maximum response sizes.

## Example health response

```json
{
  "status": "healthy"
}
```

Illustrative response only.

## Response principles
- Include units for physical quantities.
- Include timestamps and calendar conventions.
- Include dataset source/version where relevant.
- Include region and coordinate metadata.
- Distinguish missing data from zero.
- Identify model, initialization time, and lead time for forecasts.

## Frontend configuration

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Configure production URLs separately. Never put private backend credentials in `NEXT_PUBLIC_` variables.

## Implementation checklist
- [ ] Confirm actual routes and methods.
- [ ] Define request/response schemas.
- [ ] Add parameter validation.
- [ ] Configure CORS for approved origins.
- [ ] Test success and error cases.
- [ ] Document units, provenance, and timestamps.
- [ ] Verify deployed health-check behavior.
