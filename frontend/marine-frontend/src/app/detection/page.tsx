'use client';

import React, { useState, useEffect } from 'react';
import { useRegion } from '@/context/RegionContext';
import { marineService } from '@/services/marine-service';
import { DetectionParams, DetectionRunResult, MhwEvent } from '@/types/marine';
import { EventTable } from '@/components/dashboard/EventTable';
import { DynamicOceanMap } from '@/components/maps/DynamicOceanMap';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import {
  Flame,
  Play,
  RotateCcw,
  Sliders,
  ShieldCheck,
  Download,
  Layers,
  Clock,
  Activity,
  CheckCircle2,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { toast } from 'sonner';
import { downloadCsv } from '@/lib/export-csv';

export default function DetectionPage() {
  const { selectedRegion, selectedRegionId } = useRegion();

  const [params, setParams] = useState<Omit<DetectionParams, 'region'>>({
    startDate: '2026-01-01',
    endDate: '2026-10-18',
    climatologyPeriod: '1991-2020',
    percentileThreshold: 90,
    minDurationDays: 5,
    maxGapDays: 2,
  });

  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<DetectionRunResult | null>(null);

  const handleRunDetection = async () => {
    try {
      setIsRunning(true);
      const res = await marineService.runDetection({
        ...params,
        region: selectedRegionId,
      });
      setResult(res);
      toast.success(`Detection executed: ${res.totalEventsDetected} MHW events detected across ${selectedRegion.name}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Detection failed';
      toast.error(msg);
    } finally {
      setIsRunning(false);
    }
  };

  // Run on mount or region change
  useEffect(() => {
    let ignore = false;
    const run = async () => {
      try {
        const res = await marineService.runDetection({
          ...params,
          region: selectedRegionId,
        });
        if (!ignore) {
          setResult(res);
        }
      } catch (err: unknown) {
        if (!ignore) {
          const msg = err instanceof Error ? err.message : 'Detection failed';
          toast.error(msg);
        }
      }
    };
    run();
    return () => {
      ignore = true;
    };
  }, [selectedRegionId]);

  const handleExportSummary = () => {
    if (!result) return;
    downloadCsv(
      `detection_run_${selectedRegionId}_${params.climatologyPeriod}.csv`,
      ['Parameter', 'Value'],
      [
        ['Region', selectedRegionId],
        ['Start Date', params.startDate],
        ['End Date', params.endDate],
        ['Climatology Period', params.climatologyPeriod],
        ['Percentile Threshold', `${params.percentileThreshold}th %ile`],
        ['Min Duration Days', `${params.minDurationDays} days`],
        ['Total Events Detected', result.totalEventsDetected],
        ['Total MHW Days', result.totalMhwDays],
        ['Mean Duration (Days)', result.meanDurationDays],
        ['Max Peak Intensity (°C)', result.maxIntensityCelsius],
        ['Cumulative Intensity Sum (°C*days)', result.cumulativeIntensitySum],
        ['Moderate (Cat I) Count', result.categoryBreakdown.moderate],
        ['Strong (Cat II) Count', result.categoryBreakdown.strong],
        ['Severe (Cat III) Count', result.categoryBreakdown.severe],
        ['Extreme (Cat IV) Count', result.categoryBreakdown.extreme],
      ]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/5 pb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#FF795B]" />
              Heatwave Detection Engine
            </h1>
            <Badge variant="coral" dot>
              Hobday et al. (2016) Standard
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Configure threshold percentiles, climatological baselines, and execute scientific event identification
          </p>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Current Region:</span>
          <span className="font-semibold text-cyan-300 bg-[#0B2239] px-3 py-1.5 rounded-xl border border-white/10">
            {selectedRegion.name}
          </span>
        </div>
      </div>

      {/* Detection Configuration Panel */}
      <Card className="p-5 border-cyan-500/20 bg-[#0B2239]/90">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#00C2D1]" />
            <h3 className="text-sm font-semibold text-white">Algorithm Parameters</h3>
          </div>
          <span className="text-[11px] text-slate-400">
            Compliant with WMO & Ocean Heatwave Standards
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {/* Baseline Climatology */}
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">Baseline Climatology Period</label>
            <select
              value={params.climatologyPeriod}
              onChange={e =>
                setParams(prev => ({
                  ...prev,
                  climatologyPeriod: e.target.value as '1991-2020' | '1982-2011',
                }))
              }
              className="w-full p-2.5 rounded-xl bg-[#071521] border border-white/10 text-slate-200 outline-none focus:border-cyan-500/40"
            >
              <option value="1991-2020">1991–2020 (WMO Standard 30-Year)</option>
              <option value="1982-2011">1982–2011 (Satellite Era Base)</option>
            </select>
            <span className="text-[10px] text-slate-400 block">Seasonally varying 11-day moving window</span>
          </div>

          {/* Percentile Threshold */}
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">Threshold Percentile</label>
            <select
              value={params.percentileThreshold}
              onChange={e =>
                setParams(prev => ({
                  ...prev,
                  percentileThreshold: Number(e.target.value) as 90 | 95 | 98,
                }))
              }
              className="w-full p-2.5 rounded-xl bg-[#071521] border border-white/10 text-slate-200 outline-none focus:border-cyan-500/40"
            >
              <option value="90">90th Percentile (Hobday Standard)</option>
              <option value="95">95th Percentile (Extreme Anomaly)</option>
              <option value="98">98th Percentile (Super Severe)</option>
            </select>
            <span className="text-[10px] text-slate-400 block">Relative to DOY distribution</span>
          </div>

          {/* Minimum Duration */}
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">Minimum Duration</label>
            <select
              value={params.minDurationDays}
              onChange={e =>
                setParams(prev => ({
                  ...prev,
                  minDurationDays: Number(e.target.value),
                }))
              }
              className="w-full p-2.5 rounded-xl bg-[#071521] border border-white/10 text-slate-200 outline-none focus:border-cyan-500/40"
            >
              <option value="5">≥ 5 Consecutive Days (Standard)</option>
              <option value="7">≥ 7 Consecutive Days (Prolonged)</option>
              <option value="10">≥ 10 Consecutive Days (Extensive)</option>
            </select>
            <span className="text-[10px] text-slate-400 block">Max gap between days: {params.maxGapDays}d</span>
          </div>

          {/* Date Range & Run */}
          <div className="space-y-1.5 flex flex-col justify-end">
            <button
              type="button"
              onClick={handleRunDetection}
              disabled={isRunning}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#00C2D1] to-[#0EA5E9] text-navy-950 font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 shadow-lg shadow-cyan-900/30"
            >
              <Play className={`w-4 h-4 fill-current ${isRunning ? 'animate-spin' : ''}`} />
              <span>{isRunning ? 'Executing Algorithm...' : 'Run Detection Engine'}</span>
            </button>
            <span className="text-[10px] text-slate-400 text-center block">
              Vectorized daily threshold evaluation
            </span>
          </div>
        </div>
      </Card>

      {/* Detection Results Metrics Summary */}
      {result && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Detection Results Summary
            </h3>
            <button
              type="button"
              onClick={handleExportSummary}
              className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Detection Run CSV</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="p-3.5 rounded-xl bg-[#0B2239] border border-white/10">
              <span className="text-[11px] text-slate-400 block mb-1">Total Events</span>
              <span className="text-2xl font-bold text-white">{result.totalEventsDetected}</span>
              <span className="text-[10px] text-slate-400 block mt-1">Cataloged episodes</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0B2239] border border-white/10">
              <span className="text-[11px] text-slate-400 block mb-1">Total MHW Days</span>
              <span className="text-2xl font-bold text-[#FF795B]">{result.totalMhwDays}d</span>
              <span className="text-[10px] text-slate-400 block mt-1">Cumulative duration</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0B2239] border border-white/10">
              <span className="text-[11px] text-slate-400 block mb-1">Mean Duration</span>
              <span className="text-2xl font-bold text-cyan-300">{result.meanDurationDays}d</span>
              <span className="text-[10px] text-slate-400 block mt-1">Days per event</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0B2239] border border-white/10">
              <span className="text-[11px] text-slate-400 block mb-1">Max Intensity</span>
              <span className="text-2xl font-bold text-rose-400">+{result.maxIntensityCelsius}°C</span>
              <span className="text-[10px] text-slate-400 block mt-1">Peak threshold exceed</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0B2239] border border-white/10">
              <span className="text-[11px] text-slate-400 block mb-1">Cumulative Heat</span>
              <span className="text-2xl font-bold text-amber-300">{result.cumulativeIntensitySum}</span>
              <span className="text-[10px] text-slate-400 block mt-1">°C·days basin total</span>
            </div>
          </div>

          {/* Category Breakdown Bar */}
          <Card className="p-4 bg-[#0B2239]/90 border-white/10">
            <span className="text-xs font-semibold text-slate-300 block mb-2">
              Hobday et al. (2018) Category Breakdown
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-amber-300 block">Cat I: Moderate (1–2×)</span>
                  <span className="text-base font-bold text-white">{result.categoryBreakdown.moderate} Events</span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              </div>

              <div className="p-2.5 rounded-xl bg-orange-950/30 border border-orange-500/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-orange-300 block">Cat II: Strong (2–3×)</span>
                  <span className="text-base font-bold text-white">{result.categoryBreakdown.strong} Events</span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-orange-400" />
              </div>

              <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-rose-300 block">Cat III: Severe (3–4×)</span>
                  <span className="text-base font-bold text-white">{result.categoryBreakdown.severe} Events</span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              </div>

              <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-500/40 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-red-300 block">Cat IV: Extreme (&gt;4×)</span>
                  <span className="text-base font-bold text-white">{result.categoryBreakdown.extreme} Events</span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
              </div>
            </div>
          </Card>

          {/* Spatial Event Footprints Map */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              Detected Event Spatial Envelopes
            </h3>
            <DynamicOceanMap
              region={selectedRegion}
              events={result.events}
              height="440px"
              showInspector={true}
            />
          </div>

          {/* Detailed Detected Events Table */}
          <EventTable
            events={result.events}
            title={`Detected Event Records (${result.events.length} Events)`}
            subtitle="Sorted by occurrence date and duration"
          />
        </div>
      )}
    </div>
  );
}
