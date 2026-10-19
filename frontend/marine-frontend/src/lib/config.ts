export const APP_CONFIG = {
  appName: 'MarineLens AI',
  tagline: 'An AI-Based Marine Heatwave Detection & Forecasting System',
  version: '1.0.0-rc.1',
  academicInstitution: 'Oceanographic AI Research Initiative',
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1',
  defaultDemoMode: process.env.NEXT_PUBLIC_DEMO_MODE !== 'false', // Default to true for presentation/testing when backend is unlaunched
  defaultClimatologyPeriod: '1991-2020',
  defaultPercentileThreshold: 90,
  defaultMinDurationDays: 5,
  defaultMaxGapDays: 2,
  cacheTtlMs: 60 * 1000,
};
