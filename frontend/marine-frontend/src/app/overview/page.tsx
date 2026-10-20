'use client';

import React, { useState, useEffect } from 'react';
import { useRegion } from '@/context/RegionContext';
import { marineService } from '@/services/marine-service';
import {
  KpiMetrics,
  MhwEvent,
  DailyObservation,
  ForecastResponse,
  PointInspectionData,
} from '@/types/marine';
import { KpiCard } from '@/components/dashboard/KpiCard';
import { DynamicOceanMap } from '@/components/maps/DynamicOceanMap';
import { SstTimeSeriesChart } from '@/components/charts/SstTimeSeriesChart';
import { EventTable } from '@/components/dashboard/EventTable';
import { ForecastPreviewCard } from '@/components/dashboard/ForecastPreviewCard';
import {
  Thermometer,
  Flame,
  Activity,
  Layers,
  BrainCircuit,
  Calendar,
  Compass,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { toast } from 'sonner';

export default function OverviewPage() {
  const { selectedRegion, selectedRegionId } = useRegion();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [metrics, setMetrics] = useState<KpiMetrics | null>(null);
  const [observations, setObservations] = useState<DailyObservation[]>([]);
  const [events, setEvents] = useState<MhwEvent[]>([]);
  const [forecast, setForecast] = useState<ForecastResponse | null>(null);
  const [inspectedPoint, setInspectedPoint] = useState<PointInspectionData | null>(null);

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      const [kpiRes, obsRes, evRes, fcRes] = await Promise.all([
        marineService.getOverviewMetrics(selectedRegionId),
        marineService.getDailyObservations(selectedRegionId, 90),
        marineService.getEvents(selectedRegionId),
        marineService.runForecast({
          region: selectedRegionId,
          horizonDays: 14,
          modelId: 'ocean-convlstm-v2',
        }),
      ]);

      setMetrics(kpiRes);
      setObservations(obsRes);
      setEvents(evRes);
      setForecast(fcRes);
      toast.success(`Data synchronized for ${selectedRegion.name}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch marine data';
      toast.error(msg);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    const fetchData = async () => {
      try {
        const [kpiRes, obsRes, evRes, fcRes] = await Promise.all([
          marineService.getOverviewMetrics(selectedRegionId),
          marineService.getDailyObservations(selectedRegionId, 90),
          marineService.getEvents(selectedRegionId),
          marineService.runForecast({
            region: selectedRegionId,
            horizonDays: 14,
            modelId: 'ocean-convlstm-v2',
          }),
        ]);

        if (!ignore) {
          setMetrics(kpiRes);
          setObservations(obsRes);
          setEvents(evRes);
          setForecast(fcRes);
        }
      } catch (err: unknown) {
        if (!ignore) {
          const msg = err instanceof Error ? err.message : 'Failed to fetch marine data';
          toast.error(msg);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => {
      ignore = true;
    };
  }, [selectedRegionId]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Marine Heatwave Intelligence
            </h1>
            <Badge variant="cyan" dot>
              {selectedRegion.code}
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Monitor ocean temperature anomalies, investigate historical events, and explore experimental forecasts.
          </p>
        </div>

        {/* Action / Refresh controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="px-3 py-1.5 rounded-xl bg-[#0B2239] border border-white/10 text-xs text-slate-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00C2D1]" />
            <span>Region: <strong>{selectedRegion.name}</strong></span>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#123B56] hover:bg-[#1a496b] border border-cyan-500/30 text-cyan-300 text-xs font-medium transition-colors disabled:opacity-50"
            title="Refresh active swath observations"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh Data</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {loading || !metrics ? (
          Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-36 w-full rounded-xl" />
          ))
        ) : (
          <>
            {/* KPI 1: Current SST */}
            <KpiCard
              title="Sea Surface Temp"
              value={metrics.currentSst.value}
              unit="°C"
              subtitle={`Clim: ${(metrics.currentSst.value - metrics.currentSst.diffClimatology).toFixed(1)}°C (1991–2020)`}
              trend={`+${metrics.currentSst.diffClimatology}°C vs Mean`}
              trendPositive={metrics.currentSst.diffClimatology > 0}
              timeReference="24h Observation Mean"
              dataAvailability="NOAA OISST v2.1 (Daily 0.25°)"
              tooltipText="Daily Mean Sea Surface Temperature derived from satellite infrared sensors (AVHRR) and calibrated against in-situ buoys."
              icon={Thermometer}
              variant="cyan"
              badge={<span className="text-[10px] text-cyan-400 font-mono">0.25° Grid</span>}
            />

            {/* KPI 2: SST Anomaly */}
            <KpiCard
              title="SST Thermal Anomaly"
              value={`+${metrics.sstAnomaly.value}`}
              unit="°C"
              subtitle={`${metrics.sstAnomaly.percentile}th Percentile Rank`}
              trend={metrics.sstAnomaly.status}
              trendPositive={metrics.sstAnomaly.status === 'Heatwave'}
              timeReference="Climatological Offset"
              dataAvailability={metrics.sstAnomaly.referencePeriod}
              tooltipText="Difference between observed daily SST and the 30-year climatological average for this calendar day. Values above 90th percentile represent candidate heatwave days."
              icon={Activity}
              variant="coral"
              badge={
                <Badge variant="coral">
                  {metrics.sstAnomaly.status}
                </Badge>
              }
            />

            {/* KPI 3: Active MHW Events */}
            <KpiCard
              title="Active MHW Events"
              value={metrics.activeMhwCount.count}
              subtitle={`${metrics.activeMhwCount.severeCount} Severe / Extreme`}
              trend="Expanding footprint"
              trendPositive={true}
              timeReference="Basin Current Status"
              dataAvailability={`~${(metrics.activeMhwCount.affectedAreaKm2 / 1000).toFixed(0)}k km² spatial extent`}
              tooltipText="Count of currently active marine heatwave events within the selected geographic boundary meeting the 5-day minimum duration criteria."
              icon={Flame}
              variant="amber"
              badge={
                <span className="text-[10px] text-amber-300 font-mono">
                  {metrics.activeMhwCount.severeCount} Critical
                </span>
              }
            />

            {/* KPI 4: Maximum Intensity */}
            <KpiCard
              title="Max Event Intensity"
              value={`+${metrics.maxIntensity.value}`}
              unit="°C"
              subtitle={metrics.maxIntensity.locationName}
              trend={metrics.maxIntensity.category}
              trendPositive={true}
              timeReference="Above 90th %ile Threshold"
              dataAvailability="Central Arabian Basin"
              tooltipText="Highest recorded temperature anomaly above the seasonal climatological mean among all active marine heatwave footprints."
              icon={Layers}
              variant="coral"
              badge={
                <Badge variant="coral">
                  {metrics.maxIntensity.category}
                </Badge>
              }
            />

            {/* KPI 5: Forecast Horizon */}
            <KpiCard
              title="Forecast Horizon"
              value={`${metrics.forecastHorizon.days}d`}
              subtitle={`Peak: +${metrics.forecastHorizon.expectedAnomaly}°C on ${metrics.forecastHorizon.peakDate.slice(5)}`}
              trend={`${(metrics.forecastHorizon.confidence * 100).toFixed(0)}% Confidence`}
              trendPositive={false}
              timeReference="Forward Projection"
              dataAvailability={metrics.forecastHorizon.modelName}
              tooltipText="Short-term experimental ML forecast lead time estimating sea surface temperature progression over 7 to 30 days."
              icon={BrainCircuit}
              variant="emerald"
              badge={<Badge variant="teal">AI Experimental</Badge>}
            />
          </>
        )}
      </div>

      {/* Main Ocean Map & Geospatial Layer */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#00C2D1]" />
            <h2 className="text-base font-semibold text-slate-100">
              Interactive Geospatial Ocean Basin Explorer
            </h2>
          </div>
          <span className="text-xs text-slate-400 font-mono hidden sm:inline">
            Lat: {selectedRegion.center[0]}°N, Lon: {selectedRegion.center[1]}°E
          </span>
        </div>

        <DynamicOceanMap
          region={selectedRegion}
          events={events}
          height="520px"
          onPointSelected={setInspectedPoint}
          showInspector={true}
        />
      </div>

      {/* Forecast Preview Card */}
      {forecast && <ForecastPreviewCard forecast={forecast} />}

      {/* Temperature Time Series Chart */}
      {observations.length > 0 && (
        <SstTimeSeriesChart
          data={observations}
          title={`Daily Sea Surface Temperature & Anomaly Trajectory — ${selectedRegion.name}`}
        />
      )}

      {/* Recent Marine Heatwave Events Table */}
      <EventTable
        events={events}
        title={`Cataloged Marine Heatwave Events (${selectedRegion.code})`}
      />
    </div>
  );
}
