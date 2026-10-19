export type MhwCategory = 'Moderate' | 'Strong' | 'Severe' | 'Extreme';

export interface RegionInfo {
  id: string;
  name: string;
  code: string;
  description: string;
  bounds: [[number, number], [number, number]]; // [[south, west], [north, east]]
  center: [number, number]; // [lat, lon]
  zoom: number;
}

export interface KpiMetrics {
  currentSst: {
    value: number;
    unit: string;
    diffClimatology: number;
    date: string;
    source: string;
    anomalyPercentile: number;
  };
  sstAnomaly: {
    value: number;
    unit: string;
    status: 'Normal' | 'Elevated' | 'Heatwave';
    percentile: number;
    referencePeriod: string;
  };
  activeMhwCount: {
    count: number;
    severeCount: number;
    affectedAreaKm2: number;
    trend: 'increasing' | 'stable' | 'decreasing';
  };
  maxIntensity: {
    value: number;
    unit: string;
    category: MhwCategory;
    locationName: string;
    coordinates: [number, number];
  };
  forecastHorizon: {
    days: number;
    peakDate: string;
    expectedAnomaly: number;
    modelName: string;
    confidence: number;
  };
}

export interface MhwEvent {
  id: string;
  name: string;
  region: string;
  regionCode: string;
  startDate: string;
  endDate: string | null;
  isOngoing: boolean;
  durationDays: number;
  meanIntensity: number; // °C above climatology
  maxIntensity: number; // °C above climatology
  cumulativeIntensity: number; // °C·days
  category: MhwCategory;
  categoryMultiplier: number; // e.g. 1.8x threshold
  centerLat: number;
  centerLon: number;
  footprintRadiusKm: number;
  affectedAreaKm2: number;
  impactedReefs?: string[];
  description?: string;
}

export interface DailyObservation {
  date: string;
  sst: number;
  climatology: number;
  threshold90: number;
  threshold95?: number;
  anomaly: number;
  isMhw: boolean;
  category?: MhwCategory | null;
}

export interface PointInspectionData {
  lat: number;
  lon: number;
  sst: number;
  climatology: number;
  threshold90: number;
  anomaly: number;
  mhwStatus: 'Normal' | 'Above Threshold' | 'Active Heatwave';
  category: MhwCategory | null;
  depthMeters: number;
  distanceToCoastKm: number;
  nearestReefDistanceKm: number;
  observationDate: string;
  sparkline: Array<{ date: string; sst: number; anomaly: number }>;
}

export interface ForecastPoint {
  date: string;
  predictedSst: number;
  predictedAnomaly: number;
  lowerBound: number; // 95% Confidence Interval lower
  upperBound: number; // 95% Confidence Interval upper
  climatology: number;
  threshold90: number;
  isMhwPredicted: boolean;
  mhwProbability: number; // 0.0 - 1.0
}

export interface ForecastModelInfo {
  id: string;
  name: string;
  architecture: string;
  version: string;
  description: string;
  trainingPeriod: string;
  validationPeriod: string;
  inputVariables: string[];
  supportedHorizons: number[];
  metrics: {
    mae: number;
    rmse: number;
    precision: number;
    recall: number;
    f1Score: number;
  };
}

export interface ForecastResponse {
  model: ForecastModelInfo;
  initializationDate: string;
  targetRegion: string;
  horizonDays: number;
  predictions: ForecastPoint[];
  disclaimer: string;
}

export interface HistoricalYearStats {
  year: number;
  eventCount: number;
  totalMhwDays: number;
  meanIntensity: number;
  maxIntensity: number;
  cumulativeIntensity: number;
  annualMeanSstAnomaly: number;
  strongOrHigherPercent: number;
}

export interface DurationDistributionBin {
  range: string;
  count: number;
  percentage: number;
}

export interface SeasonalMonthlyStat {
  month: string;
  monthNum: number;
  meanAnomaly: number;
  historicalMhwDays: number;
  peakIntensity: number;
}

export interface RegionalComparisonStat {
  regionName: string;
  annualEvents: number;
  meanDuration: number;
  meanIntensity: number;
  warmingRatePerDecade: number;
}

export interface EcologicalPoint {
  date: string;
  sstAnomaly: number;
  chlorophyllA: number; // mg/m³
  degreeHeatingWeeks: number; // °C-weeks
  bleachingAlertLevel: 0 | 1 | 2; // 0=No Stress, 1=Bleaching Likely, 2=Mortality Likely
  salinityPsu: number;
}

export interface DataSourceItem {
  id: string;
  name: string;
  provider: string;
  variable: string;
  spatialResolution: string;
  temporalResolution: string;
  dateCoverage: string;
  lastUpdate: string;
  status: 'Operational' | 'Delayed' | 'Maintenance' | 'Cached';
  latencyHours: number;
  accessMethod: string;
  url: string;
  citation: string;
  license: string;
}

export interface DetectionParams {
  region: string;
  startDate: string;
  endDate: string;
  climatologyPeriod: '1991-2020' | '1982-2011';
  percentileThreshold: 90 | 95 | 98;
  minDurationDays: number;
  maxGapDays: number;
}

export interface DetectionRunResult {
  params: DetectionParams;
  runTimestamp: string;
  executionTimeMs: number;
  totalEventsDetected: number;
  totalMhwDays: number;
  meanDurationDays: number;
  maxIntensityCelsius: number;
  cumulativeIntensitySum: number;
  categoryBreakdown: {
    moderate: number;
    strong: number;
    severe: number;
    extreme: number;
  };
  events: MhwEvent[];
}

export interface ReportConfig {
  title: string;
  region: string;
  dateRange: { start: string; end: string };
  sections: {
    executiveSummary: boolean;
    kpiOverview: boolean;
    activeEvents: boolean;
    climatologyAnalysis: boolean;
    forecastOutlook: boolean;
    ecologicalStress: boolean;
    dataSourcesAndMethodology: boolean;
  };
  author: string;
  institution: string;
}
