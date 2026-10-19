import { apiClient } from '@/lib/api-client';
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
  DataSourceItem,
  DetectionParams,
  DetectionRunResult,
  PointInspectionData,
  ReportConfig,
} from '@/types/marine';
import {
  MOCK_KPI_METRICS,
  MOCK_MHW_EVENTS,
  MOCK_DAILY_TIME_SERIES,
  MOCK_HISTORICAL_STATS,
  MOCK_DURATION_DISTRIBUTION,
  MOCK_SEASONAL_MONTHLY_STATS,
  MOCK_REGIONAL_COMPARISON,
  MOCK_ECOLOGICAL_DATA,
  generateForecastResponse,
  getMockPointInspection,
} from '@/mocks/mock-data';
import { DATA_SOURCES } from '@/constants/sources';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class MarineService {
  /**
   * Fetches Overview KPIs
   */
  async getOverviewMetrics(region = 'nio'): Promise<KpiMetrics> {
    if (apiClient.isDemoMode()) {
      await sleep(120);
      return {
        ...MOCK_KPI_METRICS,
        currentSst: {
          ...MOCK_KPI_METRICS.currentSst,
          value: region === 'as' ? 30.12 : region === 'bob' ? 29.65 : 29.84,
        },
      };
    }
    return apiClient.fetch<KpiMetrics>('/overview', { params: { region } });
  }

  /**
   * Fetches Daily SST & Anomaly observations time series
   */
  async getDailyObservations(region = 'nio', days = 90): Promise<DailyObservation[]> {
    if (apiClient.isDemoMode()) {
      await sleep(150);
      return MOCK_DAILY_TIME_SERIES.slice(-days);
    }
    return apiClient.fetch<DailyObservation[]>('/observations/sst', { params: { region, days } });
  }

  /**
   * Fetches detected MHW events list
   */
  async getEvents(region?: string): Promise<MhwEvent[]> {
    if (apiClient.isDemoMode()) {
      await sleep(100);
      if (!region || region === 'nio') return MOCK_MHW_EVENTS;
      return MOCK_MHW_EVENTS.filter(
        e => e.regionCode.toLowerCase() === region.toLowerCase() || e.region.toLowerCase().includes(region.toLowerCase())
      );
    }
    return apiClient.fetch<MhwEvent[]>('/events', { params: { region } });
  }

  /**
   * Runs scientific MHW event detection algorithm
   */
  async runDetection(params: DetectionParams): Promise<DetectionRunResult> {
    if (apiClient.isDemoMode()) {
      await sleep(400); // Simulate scientific detection run
      const filteredEvents = MOCK_MHW_EVENTS.filter(e => {
        if (params.region && params.region !== 'nio' && e.regionCode.toLowerCase() !== params.region.toLowerCase()) {
          return false;
        }
        return e.durationDays >= params.minDurationDays;
      });

      const totalMhwDays = filteredEvents.reduce((acc, e) => acc + e.durationDays, 0);
      const maxIntensity = Math.max(...filteredEvents.map(e => e.maxIntensity), 0);
      const meanDuration = filteredEvents.length > 0 ? totalMhwDays / filteredEvents.length : 0;
      const cumulativeSum = filteredEvents.reduce((acc, e) => acc + e.cumulativeIntensity, 0);

      return {
        params,
        runTimestamp: new Date().toISOString(),
        executionTimeMs: 382,
        totalEventsDetected: filteredEvents.length,
        totalMhwDays,
        meanDurationDays: Number(meanDuration.toFixed(1)),
        maxIntensityCelsius: Number(maxIntensity.toFixed(2)),
        cumulativeIntensitySum: Number(cumulativeSum.toFixed(1)),
        categoryBreakdown: {
          moderate: filteredEvents.filter(e => e.category === 'Moderate').length,
          strong: filteredEvents.filter(e => e.category === 'Strong').length,
          severe: filteredEvents.filter(e => e.category === 'Severe').length,
          extreme: filteredEvents.filter(e => e.category === 'Extreme').length,
        },
        events: filteredEvents,
      };
    }

    return apiClient.fetch<DetectionRunResult>('/events/detect', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  /**
   * Runs or retrieves experimental forecasting model predictions
   */
  async runForecast(params: {
    region: string;
    horizonDays: number;
    modelId: string;
    coordinates?: [number, number];
  }): Promise<ForecastResponse> {
    if (apiClient.isDemoMode()) {
      await sleep(350);
      return generateForecastResponse(params.horizonDays, params.modelId);
    }

    return apiClient.fetch<ForecastResponse>('/forecasts', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  /**
   * Fetches historical research statistics (1995-2025)
   */
  async getHistoricalStats(region = 'nio'): Promise<{
    annualStats: HistoricalYearStats[];
    durationDistribution: DurationDistributionBin[];
    seasonalStats: SeasonalMonthlyStat[];
    regionalComparison: RegionalComparisonStat[];
  }> {
    if (apiClient.isDemoMode()) {
      await sleep(150);
      return {
        annualStats: MOCK_HISTORICAL_STATS,
        durationDistribution: MOCK_DURATION_DISTRIBUTION,
        seasonalStats: MOCK_SEASONAL_MONTHLY_STATS,
        regionalComparison: MOCK_REGIONAL_COMPARISON,
      };
    }

    return apiClient.fetch('/analysis/historical', { params: { region } });
  }

  /**
   * Fetches ecological indicator time series
   */
  async getEcologicalIndicators(region = 'nio'): Promise<EcologicalPoint[]> {
    if (apiClient.isDemoMode()) {
      await sleep(120);
      return MOCK_ECOLOGICAL_DATA;
    }
    return apiClient.fetch<EcologicalPoint[]>('/indicators', { params: { region } });
  }

  /**
   * Fetches data sources catalog
   */
  async getDataSources(): Promise<DataSourceItem[]> {
    if (apiClient.isDemoMode()) {
      await sleep(80);
      return DATA_SOURCES;
    }
    return apiClient.fetch<DataSourceItem[]>('/data-sources');
  }

  /**
   * Inspects a specific ocean coordinate
   */
  async inspectPoint(lat: number, lon: number): Promise<PointInspectionData> {
    if (apiClient.isDemoMode()) {
      await sleep(100);
      return getMockPointInspection(lat, lon);
    }
    return apiClient.fetch<PointInspectionData>('/observations/point', {
      params: { lat, lon },
    });
  }

  /**
   * Generates a scientific research report
   */
  async generateReport(config: ReportConfig): Promise<{
    reportId: string;
    generatedAt: string;
    summary: string;
    metrics: KpiMetrics;
    events: MhwEvent[];
  }> {
    if (apiClient.isDemoMode()) {
      await sleep(500);
      return {
        reportId: `REP-${Date.now().toString(36).toUpperCase()}`,
        generatedAt: new Date().toISOString(),
        summary: `Marine Heatwave Diagnostic Report for ${config.region.toUpperCase()} covering period ${config.dateRange.start} to ${config.dateRange.end}. Prepared for ${config.institution}.`,
        metrics: MOCK_KPI_METRICS,
        events: MOCK_MHW_EVENTS,
      };
    }

    return apiClient.fetch('/reports', {
      method: 'POST',
      body: JSON.stringify(config),
    });
  }
}

export const marineService = new MarineService();
