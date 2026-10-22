# MarineLens AI — Frontend Dashboard 🌊

> **An AI-Based Marine Heatwave Detection, Monitoring, and Forecasting System**  
> Focused on the **Indian Ocean, Arabian Sea, and Bay of Bengal**.

---

## 1. Project Overview

MarineLens AI is a scientific research and operational oceanographic intelligence platform engineered to detect, monitor, analyze, and experimentally forecast **Marine Heatwaves (MHWs)**. It is tailored for university research, scientific presentations, and oceanographers investigating thermal stress across the northern Indian Ocean basin.

---

## 2. Technology Stack

- **Framework**: Next.js 16 (App Router) with React 19 and TypeScript 5
- **Styling**: Tailwind CSS v4 with custom oceanographic science tokens
- **Icons**: Lucide React
- **Geospatial Mapping**: Leaflet & React-Leaflet (dynamic client-side rendering with CartoDB Dark Matter tiles)
- **Time-Series & Charting**: Recharts (ComposedChart, Area uncertainty ribbons, Dual-axis lines, Histograms)
- **Notifications**: Sonner dark-themed scientific toasts
- **API Architecture**: Centralized `ApiClient` with timeout abort controllers, connection tester, and deterministic demo simulation fallback

---

## 3. Design System & Theme

- **Deep Navy Base**: `#071521` (Background), `#0B2239` (Glass card surface), `#123B56` (Elevated borders & controls)
- **Ocean Cyan & Teal**: `#00C2D1` (Primary accents), `#39D5C8` (Teal), `#0EA5E9` (Sky Blue)
- **Hobday et al. (2018) Category Palette**:
  - **Cat I: Moderate** (1–2× threshold): `#FACC15` (Amber)
  - **Cat II: Strong** (2–3× threshold): `#FB923C` (Orange)
  - **Cat III: Severe** (3–4× threshold): `#FF795B` (Coral Red)
  - **Cat IV: Extreme** (>4× threshold): `#DC2626` (Deep Crimson)

---

## 4. Implemented Pages & Features

| Route | Page | Key Features |
|---|---|---|
| `/` or `/overview` | **Overview Dashboard** | 5 scientific KPI cards, interactive northern Indian Ocean map with point telemetry inspector, 90-day SST & anomaly time series, MHW event table, experimental forecast preview. |
| `/monitor` | **Live Ocean Monitor** | Full-screen geospatial canvas, 30-day temporal animation scrubber with play/pause, bathymetric & coral distance telemetry panel, swath timestamping. |
| `/detection` | **Heatwave Detection** | Parameterized detection engine (Hobday 2016 90th %ile threshold, 5-day minimum duration), execution summary, category breakdown, footprint map, CSV export. |
| `/forecast` | **Forecast Lab** | 7, 14, and 30-day ML predictive outlooks (Ocean-ConvLSTM, MarineTransformer, U-Net, XGBoost), ±95% uncertainty CI ribbons, validation scorecard (MAE, RMSE, F1), ethical research disclaimer. |
| `/historical` | **Historical Analysis** | 30-year decadal trends (1995–2025), annual frequency & cumulative MHW days, duration histogram, monthly seasonal climatology cycle, inter-basin comparison. |
| `/indicators` | **Ecological Indicators** | Dual-axis comparison of SST anomalies with NASA MODIS-Aqua Chlorophyll-a and NOAA Coral Reef Watch Degree Heating Weeks (DHW) / Bleaching Alert Levels. |
| `/reports` | **Reports & Export** | Diagnostic briefing assembler, section checklist, printable PDF-optimized layout (`@media print`), CSV data bundle downloads. |
| `/data-sources` | **Data Sources Catalog** | NOAA OISST v2.1, Copernicus CMEMS, ECMWF ERA5, NASA Ocean Color, NOAA CRW with spatial resolutions, latencies, citations, and portal URLs. |
| `/settings` | **System Settings** | API endpoint configuration, live connection tester with ping latency measurement, demo mode toggle, baseline climatology preferences (1991–2020 vs 1982–2011). |

---

## 5. Backend API Integration Contracts

The frontend is completely decoupled from the backend. When `NEXT_PUBLIC_DEMO_MODE=false`, the client issues native JSON requests to `NEXT_PUBLIC_API_BASE_URL`.

### Proposed FastAPI Endpoints & JSON Schemas

```
GET  /overview?region={nio|as|bob|eio|lak|and}
GET  /observations/sst?region={id}&days={30|60|90}
GET  /events?region={id}
POST /events/detect
POST /forecasts
GET  /analysis/historical?region={id}
GET  /indicators?region={id}
GET  /data-sources
POST /reports
GET  /health
```

#### Example `POST /events/detect` Request:
```json
{
  "region": "nio",
  "startDate": "2026-01-01",
  "endDate": "2026-10-18",
  "climatologyPeriod": "1991-2020",
  "percentileThreshold": 90,
  "minDurationDays": 5,
  "maxGapDays": 2
}
```

#### Example `POST /forecasts` Request:
```json
{
  "region": "as",
  "horizonDays": 14,
  "modelId": "ocean-convlstm-v2"
}
```

---

## 6. Installation & Execution

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Clerk Authentication & Environment Variables

Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Populate your Clerk API credentials in `.env.local`:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Route redirection configuration
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/overview
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/overview
```

#### Clerk Dashboard Setup Steps:
1. Create or open your application in the [Clerk Dashboard](https://dashboard.clerk.com).
2. Under **Configure > User & Authentication > Email, Phone, & Username**, enable your desired sign-in methods (e.g. Email / Password or Email Code / Link).
3. Under **Developers > API Keys**, copy the **Publishable key** and **Secret key** into your `.env.local` file.
4. Restart your development server.

#### Route Protection Policy:
- **Public Routes**: Only the Home Page (`/`), `/sign-in(.*)`, and `/sign-up(.*)` are accessible without authentication.
- **Protected Routes**: All operational and analytical modules (`/overview`, `/monitor`, `/detection`, `/forecast`, `/historical`, `/indicators`, `/reports`, `/data-sources`, `/settings`, and API endpoints) enforce authentication via Next.js `clerkMiddleware`. Unauthenticated visitors are automatically redirected to `/sign-in` and returned to their destination route after signing in.

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build & Validation
```bash
npm run build
npm run start
```


---

## 7. Scientific Standards & Citations

1. **Hobday, A. J., et al. (2016).** *A hierarchical approach to defining marine heatwaves.* Progress in Oceanography, 141, 227-238.
2. **Hobday, A. J., et al. (2018).** *Categorizing analysis of marine heatwaves for science and management.* Oceanography, 31(2), 162-173.
3. **Huang, B., et al. (2021).** *Improvements of the Daily Optimum Interpolation Sea Surface Temperature (DOISST) Version 2.1.* J. Climate, 34(8), 2923-2939.
4. **Liu, G., et al. (2014).** *Reef-Scale Thermal Stress Monitoring of Coral Ecosystems.* Remote Sens., 6(11), 11579-11606.
