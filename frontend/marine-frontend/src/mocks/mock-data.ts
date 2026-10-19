import {
  KpiMetrics,
  MhwEvent,
  DailyObservation,
  ForecastResponse,
  HistoricalYearStats,
  DurationDistributionBin,
  SeasonalMonthlyStat,
  RegionalComparisonStat,
  EcologicalPoint,
  PointInspectionData,
} from '@/types/marine';
import { FORECAST_MODELS } from '@/constants/models';

export const MOCK_KPI_METRICS: KpiMetrics = {
  currentSst: {
    value: 29.84,
    unit: '°C',
    diffClimatology: 1.42,
    date: '2026-10-18',
    source: 'NOAA OISST v2.1 (AVHRR+In-situ)',
    anomalyPercentile: 92.4,
  },
  sstAnomaly: {
    value: 1.42,
    unit: '°C',
    status: 'Heatwave',
    percentile: 92.4,
    referencePeriod: '1991–2020 Baseline',
  },
  activeMhwCount: {
    count: 3,
    severeCount: 1,
    affectedAreaKm2: 142500,
    trend: 'increasing',
  },
  maxIntensity: {
    value: 2.85,
    unit: '°C',
    category: 'Severe',
    locationName: 'Central Arabian Sea Basin',
    coordinates: [17.5, 65.2],
  },
  forecastHorizon: {
    days: 14,
    peakDate: '2026-10-24',
    expectedAnomaly: 2.15,
    modelName: 'Ocean-ConvLSTM v2.4',
    confidence: 0.88,
  },
};

export const MOCK_MHW_EVENTS: MhwEvent[] = [
  {
    id: 'MHW-2026-AS-04',
    name: 'Central Arabian Sea Thermal Surge',
    region: 'Arabian Sea',
    regionCode: 'AS',
    startDate: '2026-10-03',
    endDate: null,
    isOngoing: true,
    durationDays: 16,
    meanIntensity: 2.18,
    maxIntensity: 2.85,
    cumulativeIntensity: 34.88,
    category: 'Severe',
    categoryMultiplier: 2.3,
    centerLat: 17.5,
    centerLon: 65.2,
    footprintRadiusKm: 280,
    affectedAreaKm2: 78500,
    impactedReefs: ['West Indian Shelf Banks'],
    description: 'Intense warming episode driven by suppressed south-westerly wind stress and elevated anticyclonic eddy trapping heat in the upper 40m mixed layer.',
  },
  {
    id: 'MHW-2026-BOB-02',
    name: 'South-Central Bay of Bengal Marine Heatwave',
    region: 'Bay of Bengal',
    regionCode: 'BoB',
    startDate: '2026-10-08',
    endDate: null,
    isOngoing: true,
    durationDays: 11,
    meanIntensity: 1.74,
    maxIntensity: 2.15,
    cumulativeIntensity: 19.14,
    category: 'Strong',
    categoryMultiplier: 1.8,
    centerLat: 13.8,
    centerLon: 86.4,
    footprintRadiusKm: 220,
    affectedAreaKm2: 48200,
    impactedReefs: ['North Andaman Ridge'],
    description: 'Post-monsoon surface stratification amplified by lower salinity surface lens preventing vertical heat dissipation.',
  },
  {
    id: 'MHW-2026-LAK-01',
    name: 'Lakshadweep Coral Barrier Thermal Anomaly',
    region: 'Lakshadweep Sea',
    regionCode: 'LAK',
    startDate: '2026-10-10',
    endDate: null,
    isOngoing: true,
    durationDays: 9,
    meanIntensity: 1.62,
    maxIntensity: 1.95,
    cumulativeIntensity: 14.58,
    category: 'Strong',
    categoryMultiplier: 1.7,
    centerLat: 10.8,
    centerLon: 72.8,
    footprintRadiusKm: 150,
    affectedAreaKm2: 15800,
    impactedReefs: ['Kavaratti Atoll', 'Agatti Reef', 'Kadmat Atoll'],
    description: 'Prolonged thermal stress triggering NOAA Coral Reef Watch Bleaching Watch / Alert Level 1 conditions over shallow atoll lagoons.',
  },
  {
    id: 'MHW-2026-AND-01',
    name: 'Andaman Sea Marginal Warming',
    region: 'Andaman & Nicobar Sea',
    regionCode: 'AND',
    startDate: '2026-09-18',
    endDate: '2026-09-27',
    isOngoing: false,
    durationDays: 9,
    meanIntensity: 1.45,
    maxIntensity: 1.72,
    cumulativeIntensity: 13.05,
    category: 'Moderate',
    categoryMultiplier: 1.3,
    centerLat: 11.4,
    centerLon: 93.6,
    footprintRadiusKm: 180,
    affectedAreaKm2: 24500,
    impactedReefs: ['Port Blair Fringe Reefs'],
    description: 'Moderate duration warming associated with equatorial wave propagation and reduced cloud cover during late monsoon transition.',
  },
  {
    id: 'MHW-2026-EIO-01',
    name: 'Equatorial Indian Ocean Warm Pool Expansion',
    region: 'Equatorial Indian Ocean',
    regionCode: 'EIO',
    startDate: '2026-08-12',
    endDate: '2026-08-25',
    isOngoing: false,
    durationDays: 13,
    meanIntensity: 1.58,
    maxIntensity: 2.05,
    cumulativeIntensity: 20.54,
    category: 'Strong',
    categoryMultiplier: 1.6,
    centerLat: 1.2,
    centerLon: 78.5,
    footprintRadiusKm: 320,
    affectedAreaKm2: 102000,
    description: 'Broad equatorial thermal surge co-occurring with positive phase of the Indian Ocean Dipole.',
  },
  {
    id: 'MHW-2025-BOB-05',
    name: 'North Bay of Bengal Pre-Monsoon Super-Event',
    region: 'Bay of Bengal',
    regionCode: 'BoB',
    startDate: '2025-05-02',
    endDate: '2025-05-31',
    isOngoing: false,
    durationDays: 29,
    meanIntensity: 2.76,
    maxIntensity: 3.82,
    cumulativeIntensity: 80.04,
    category: 'Extreme',
    categoryMultiplier: 3.4,
    centerLat: 19.2,
    centerLon: 89.5,
    footprintRadiusKm: 410,
    affectedAreaKm2: 185000,
    impactedReefs: ['Sundarbans Marine Transition', 'Saint Martin Island'],
    description: 'Historic extreme pre-monsoon heatwave recording the highest cumulative intensity in the northern Bay since satellite records began in 1982.',
  },
  {
    id: 'MHW-2025-AS-08',
    name: 'North Arabian Sea Late Autumn Heatwave',
    region: 'Arabian Sea',
    regionCode: 'AS',
    startDate: '2025-10-15',
    endDate: '2025-11-06',
    isOngoing: false,
    durationDays: 22,
    meanIntensity: 2.35,
    maxIntensity: 2.95,
    cumulativeIntensity: 51.70,
    category: 'Severe',
    categoryMultiplier: 2.4,
    centerLat: 21.0,
    centerLon: 64.0,
    footprintRadiusKm: 260,
    affectedAreaKm2: 67000,
    description: 'Post-monsoon atmospheric high-pressure ridge with low wind shear maintaining elevated temperatures across the Gulf of Oman approach.',
  },
];

// Generate 90 days of daily time series ending at current date
export function generateDailyTimeSeries(): DailyObservation[] {
  const data: DailyObservation[] = [];
  const baseDate = new Date('2026-10-18T12:00:00Z');

  for (let i = 89; i >= 0; i--) {
    const d = new Date(baseDate);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];

    // Seasonal climatology trajectory (cooling slightly from summer into post-monsoon)
    const dayOfYear = Math.floor((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 86400000);
    const climatology = 28.2 + 0.8 * Math.sin(((dayOfYear - 80) / 365) * 2 * Math.PI);
    const threshold90 = climatology + 1.15; // 90th percentile threshold ~1.15°C above mean

    // Inject realistic anomalies, with an active MHW in the last 16 days
    let anomaly = 0.2 + 0.3 * Math.sin(i / 8);
    if (i <= 16) {
      // Active MHW event
      const ramp = Math.min(1.0, (17 - i) / 5);
      anomaly = 1.35 + 1.25 * ramp * Math.sin(((16 - i) / 16) * Math.PI * 0.9);
    } else if (i >= 50 && i <= 62) {
      // Past event in mid-August
      anomaly = 1.3 + 0.6 * Math.sin(((62 - i) / 12) * Math.PI);
    }

    const sst = Number((climatology + anomaly).toFixed(2));
    const isMhw = sst >= threshold90;
    let category: 'Moderate' | 'Strong' | 'Severe' | 'Extreme' | null = null;

    if (isMhw) {
      const excess = sst - threshold90;
      const thresholdDiff = threshold90 - climatology;
      const ratio = excess / thresholdDiff;
      if (ratio >= 3.0) category = 'Extreme';
      else if (ratio >= 2.0) category = 'Severe';
      else if (ratio >= 1.0) category = 'Strong';
      else category = 'Moderate';
    }

    data.push({
      date: dateStr,
      sst,
      climatology: Number(climatology.toFixed(2)),
      threshold90: Number(threshold90.toFixed(2)),
      anomaly: Number(anomaly.toFixed(2)),
      isMhw,
      category,
    });
  }

  return data;
}

export const MOCK_DAILY_TIME_SERIES = generateDailyTimeSeries();

export function generateForecastResponse(horizonDays = 14, modelId = 'ocean-convlstm-v2'): ForecastResponse {
  const model = FORECAST_MODELS.find(m => m.id === modelId) || FORECAST_MODELS[0];
  const predictions: ForecastResponse['predictions'] = [];
  const baseDate = new Date('2026-10-18T12:00:00Z');

  let currentSst = 29.84;
  let currentAnomaly = 1.42;

  for (let step = 1; step <= horizonDays; step++) {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + step);
    const dateStr = d.toISOString().split('T')[0];

    const climatology = Number((28.1 + 0.3 * Math.cos(step / 10)).toFixed(2));
    const threshold90 = Number((climatology + 1.15).toFixed(2));

    // Forecast anomaly trajectory peaking at day 6 then slowly decaying
    const decay = Math.exp(-step / 20);
    const peakBoost = step <= 6 ? (step / 6) * 0.7 : Math.max(0, (1 - (step - 6) / 15)) * 0.7;
    const predictedAnomaly = Number((currentAnomaly * decay + peakBoost).toFixed(2));
    const predictedSst = Number((climatology + predictedAnomaly).toFixed(2));

    // Uncertainty increases with forecast lead time (±0.25°C at day 1 to ±0.75°C at day 30)
    const uncertainty = Number((0.22 + 0.02 * step).toFixed(2));
    const lowerBound = Number((predictedSst - uncertainty).toFixed(2));
    const upperBound = Number((predictedSst + uncertainty).toFixed(2));

    const isMhwPredicted = predictedSst >= threshold90;
    const mhwProbability = Number(Math.min(0.98, Math.max(0.05, 0.5 + (predictedSst - threshold90) * 0.4)).toFixed(2));

    predictions.push({
      date: dateStr,
      predictedSst,
      predictedAnomaly,
      lowerBound,
      upperBound,
      climatology,
      threshold90,
      isMhwPredicted,
      mhwProbability,
    });
  }

  return {
    model,
    initializationDate: '2026-10-18T18:00:00Z',
    targetRegion: 'Northern Indian Ocean (Arabian Sea & Bay of Bengal)',
    horizonDays,
    predictions,
    disclaimer: 'EXPERIMENTAL SHORT-TERM RESEARCH FORECAST — NOT AN OPERATIONAL MARINE WARNING. Model outputs are subject to boundary condition uncertainty and atmospheric wind shear variations.',
  };
}

export const MOCK_HISTORICAL_STATS: HistoricalYearStats[] = [
  { year: 1995, eventCount: 2, totalMhwDays: 14, meanIntensity: 1.35, maxIntensity: 1.72, cumulativeIntensity: 18.9, annualMeanSstAnomaly: 0.12, strongOrHigherPercent: 15 },
  { year: 1998, eventCount: 6, totalMhwDays: 48, meanIntensity: 2.15, maxIntensity: 3.12, cumulativeIntensity: 103.2, annualMeanSstAnomaly: 0.78, strongOrHigherPercent: 65 },
  { year: 2000, eventCount: 3, totalMhwDays: 18, meanIntensity: 1.41, maxIntensity: 1.85, cumulativeIntensity: 25.4, annualMeanSstAnomaly: 0.18, strongOrHigherPercent: 20 },
  { year: 2003, eventCount: 4, totalMhwDays: 24, meanIntensity: 1.52, maxIntensity: 2.10, cumulativeIntensity: 36.5, annualMeanSstAnomaly: 0.32, strongOrHigherPercent: 25 },
  { year: 2005, eventCount: 4, totalMhwDays: 29, meanIntensity: 1.68, maxIntensity: 2.30, cumulativeIntensity: 48.7, annualMeanSstAnomaly: 0.41, strongOrHigherPercent: 30 },
  { year: 2008, eventCount: 3, totalMhwDays: 21, meanIntensity: 1.48, maxIntensity: 1.95, cumulativeIntensity: 31.1, annualMeanSstAnomaly: 0.25, strongOrHigherPercent: 22 },
  { year: 2010, eventCount: 7, totalMhwDays: 52, meanIntensity: 2.22, maxIntensity: 3.25, cumulativeIntensity: 115.4, annualMeanSstAnomaly: 0.82, strongOrHigherPercent: 70 },
  { year: 2012, eventCount: 5, totalMhwDays: 32, meanIntensity: 1.62, maxIntensity: 2.25, cumulativeIntensity: 51.8, annualMeanSstAnomaly: 0.38, strongOrHigherPercent: 35 },
  { year: 2014, eventCount: 5, totalMhwDays: 35, meanIntensity: 1.74, maxIntensity: 2.45, cumulativeIntensity: 60.9, annualMeanSstAnomaly: 0.45, strongOrHigherPercent: 40 },
  { year: 2015, eventCount: 8, totalMhwDays: 61, meanIntensity: 2.31, maxIntensity: 3.42, cumulativeIntensity: 140.9, annualMeanSstAnomaly: 0.89, strongOrHigherPercent: 72 },
  { year: 2016, eventCount: 9, totalMhwDays: 68, meanIntensity: 2.38, maxIntensity: 3.55, cumulativeIntensity: 161.8, annualMeanSstAnomaly: 0.94, strongOrHigherPercent: 75 },
  { year: 2018, eventCount: 7, totalMhwDays: 46, meanIntensity: 1.85, maxIntensity: 2.65, cumulativeIntensity: 85.1, annualMeanSstAnomaly: 0.58, strongOrHigherPercent: 45 },
  { year: 2019, eventCount: 9, totalMhwDays: 64, meanIntensity: 2.25, maxIntensity: 3.15, cumulativeIntensity: 144.0, annualMeanSstAnomaly: 0.85, strongOrHigherPercent: 68 },
  { year: 2020, eventCount: 11, totalMhwDays: 78, meanIntensity: 2.45, maxIntensity: 3.65, cumulativeIntensity: 191.1, annualMeanSstAnomaly: 1.02, strongOrHigherPercent: 78 },
  { year: 2021, eventCount: 8, totalMhwDays: 54, meanIntensity: 1.92, maxIntensity: 2.78, cumulativeIntensity: 103.7, annualMeanSstAnomaly: 0.65, strongOrHigherPercent: 52 },
  { year: 2022, eventCount: 10, totalMhwDays: 72, meanIntensity: 2.32, maxIntensity: 3.40, cumulativeIntensity: 167.0, annualMeanSstAnomaly: 0.91, strongOrHigherPercent: 74 },
  { year: 2023, eventCount: 13, totalMhwDays: 92, meanIntensity: 2.58, maxIntensity: 3.78, cumulativeIntensity: 237.4, annualMeanSstAnomaly: 1.15, strongOrHigherPercent: 82 },
  { year: 2024, eventCount: 14, totalMhwDays: 104, meanIntensity: 2.64, maxIntensity: 3.82, cumulativeIntensity: 274.6, annualMeanSstAnomaly: 1.28, strongOrHigherPercent: 85 },
  { year: 2025, eventCount: 12, totalMhwDays: 88, meanIntensity: 2.51, maxIntensity: 3.62, cumulativeIntensity: 220.9, annualMeanSstAnomaly: 1.18, strongOrHigherPercent: 80 },
];

export const MOCK_DURATION_DISTRIBUTION: DurationDistributionBin[] = [
  { range: '5–7 Days', count: 48, percentage: 38.4 },
  { range: '8–14 Days', count: 42, percentage: 33.6 },
  { range: '15–21 Days', count: 21, percentage: 16.8 },
  { range: '22–30 Days', count: 10, percentage: 8.0 },
  { range: '> 30 Days', count: 4, percentage: 3.2 },
];

export const MOCK_SEASONAL_MONTHLY_STATS: SeasonalMonthlyStat[] = [
  { month: 'Jan', monthNum: 1, meanAnomaly: 0.35, historicalMhwDays: 14, peakIntensity: 1.82 },
  { month: 'Feb', monthNum: 2, meanAnomaly: 0.42, historicalMhwDays: 18, peakIntensity: 1.95 },
  { month: 'Mar', monthNum: 3, meanAnomaly: 0.68, historicalMhwDays: 32, peakIntensity: 2.45 },
  { month: 'Apr', monthNum: 4, meanAnomaly: 1.15, historicalMhwDays: 68, peakIntensity: 3.48 },
  { month: 'May', monthNum: 5, meanAnomaly: 1.38, historicalMhwDays: 94, peakIntensity: 3.82 },
  { month: 'Jun', monthNum: 6, meanAnomaly: 0.55, historicalMhwDays: 24, peakIntensity: 2.10 },
  { month: 'Jul', monthNum: 7, meanAnomaly: 0.48, historicalMhwDays: 19, peakIntensity: 1.85 },
  { month: 'Aug', monthNum: 8, meanAnomaly: 0.52, historicalMhwDays: 22, peakIntensity: 1.98 },
  { month: 'Sep', monthNum: 9, meanAnomaly: 0.72, historicalMhwDays: 38, peakIntensity: 2.35 },
  { month: 'Oct', monthNum: 10, meanAnomaly: 1.12, historicalMhwDays: 74, peakIntensity: 3.15 },
  { month: 'Nov', monthNum: 11, meanAnomaly: 0.95, historicalMhwDays: 58, peakIntensity: 2.75 },
  { month: 'Dec', monthNum: 12, meanAnomaly: 0.45, historicalMhwDays: 21, peakIntensity: 1.88 },
];

export const MOCK_REGIONAL_COMPARISON: RegionalComparisonStat[] = [
  { regionName: 'Arabian Sea', annualEvents: 4.8, meanDuration: 13.5, meanIntensity: 2.24, warmingRatePerDecade: 0.18 },
  { regionName: 'Bay of Bengal', annualEvents: 5.4, meanDuration: 15.2, meanIntensity: 2.38, warmingRatePerDecade: 0.22 },
  { regionName: 'Equatorial Indian Ocean', annualEvents: 3.6, meanDuration: 11.8, meanIntensity: 1.85, warmingRatePerDecade: 0.15 },
  { regionName: 'Lakshadweep Sea', annualEvents: 4.2, meanDuration: 12.1, meanIntensity: 1.98, warmingRatePerDecade: 0.20 },
  { regionName: 'Andaman & Nicobar Sea', annualEvents: 4.5, meanDuration: 12.9, meanIntensity: 2.05, warmingRatePerDecade: 0.19 },
];

export function generateEcologicalData(): EcologicalPoint[] {
  const points: EcologicalPoint[] = [];
  const baseDate = new Date('2026-10-18T12:00:00Z');

  for (let i = 89; i >= 0; i--) {
    const d = new Date(baseDate);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];

    // Correlate thermal anomaly with chlorophyll decline and DHW buildup
    let sstAnomaly = 0.3 + 0.3 * Math.sin(i / 10);
    if (i <= 20) {
      sstAnomaly = 1.2 + 1.1 * Math.sin(((20 - i) / 20) * Math.PI * 0.8);
    }

    // Chlorophyll-a drops as stratification suppresses nutrients
    const baseChl = 0.45;
    const chlSuppression = sstAnomaly > 1.0 ? (sstAnomaly - 1.0) * 0.18 : 0;
    const chlorophyllA = Number(Math.max(0.08, baseChl - chlSuppression + 0.04 * Math.sin(i / 5)).toFixed(3));

    // Degree Heating Weeks accumulates during warm anomalies > +1°C
    let degreeHeatingWeeks = 0;
    if (i <= 45) {
      degreeHeatingWeeks = Number(Math.min(8.5, (45 - i) * 0.12).toFixed(1));
    }

    let bleachingAlertLevel: 0 | 1 | 2 = 0;
    if (degreeHeatingWeeks >= 8.0) bleachingAlertLevel = 2; // Mortality likely
    else if (degreeHeatingWeeks >= 4.0) bleachingAlertLevel = 1; // Bleaching likely

    const salinityPsu = Number((35.2 + 0.4 * Math.cos(i / 15)).toFixed(2));

    points.push({
      date: dateStr,
      sstAnomaly: Number(sstAnomaly.toFixed(2)),
      chlorophyllA,
      degreeHeatingWeeks,
      bleachingAlertLevel,
      salinityPsu,
    });
  }

  return points;
}

export const MOCK_ECOLOGICAL_DATA = generateEcologicalData();

export function getMockPointInspection(lat: number, lon: number): PointInspectionData {
  // Deterministic calculation based on coordinates
  const latFactor = Math.sin((lat * Math.PI) / 180);
  const lonFactor = Math.cos((lon * Math.PI) / 180);

  const climatology = Number((28.0 + 1.2 * latFactor).toFixed(2));
  const baseThreshold = Number((climatology + 1.15).toFixed(2));

  // If point is near active event center (17.5, 65.2) or (13.8, 86.4)
  const distToAs = Math.hypot(lat - 17.5, lon - 65.2);
  const distToBob = Math.hypot(lat - 13.8, lon - 86.4);

  let anomaly = 0.4 + 0.3 * lonFactor;
  let mhwStatus: PointInspectionData['mhwStatus'] = 'Normal';
  let category: PointInspectionData['category'] = null;

  if (distToAs < 3.5) {
    anomaly = Number((2.85 - distToAs * 0.4).toFixed(2));
    mhwStatus = 'Active Heatwave';
    category = anomaly >= 2.5 ? 'Severe' : 'Strong';
  } else if (distToBob < 3.0) {
    anomaly = Number((2.15 - distToBob * 0.35).toFixed(2));
    mhwStatus = 'Active Heatwave';
    category = anomaly >= 1.8 ? 'Strong' : 'Moderate';
  } else if (anomaly >= 1.15) {
    mhwStatus = 'Above Threshold';
    category = 'Moderate';
  }

  const sst = Number((climatology + anomaly).toFixed(2));
  const depthMeters = Math.floor(800 + Math.abs(latFactor * lonFactor) * 3200);
  const distanceToCoastKm = Math.floor(120 + Math.abs(lat * 8 - lon * 2) % 400);
  const nearestReefDistanceKm = Math.floor(65 + (Math.abs(lat + lon) % 150));

  const sparkline: PointInspectionData['sparkline'] = [];
  for (let d = 29; d >= 0; d--) {
    const dayAnomaly = Number((anomaly * (1 - (d / 40) * 0.5) + (Math.sin(d / 4) * 0.2)).toFixed(2));
    sparkline.push({
      date: `Day -${d}`,
      sst: Number((climatology + dayAnomaly).toFixed(2)),
      anomaly: dayAnomaly,
    });
  }

  return {
    lat: Number(lat.toFixed(3)),
    lon: Number(lon.toFixed(3)),
    sst,
    climatology,
    threshold90: baseThreshold,
    anomaly,
    mhwStatus,
    category,
    depthMeters,
    distanceToCoastKm,
    nearestReefDistanceKm,
    observationDate: '2026-10-18 (NOAA OISST v2.1 Daily)',
    sparkline,
  };
}
