'use client';

import React, { useState, useEffect } from 'react';
import { useRegion } from '@/context/RegionContext';
import { marineService } from '@/services/marine-service';
import {
  HistoricalYearStats,
  DurationDistributionBin,
  SeasonalMonthlyStat,
  RegionalComparisonStat,
} from '@/types/marine';
import { HistoricalTrendsChart } from '@/components/charts/HistoricalTrendsChart';
import { DurationHistogram } from '@/components/charts/DurationHistogram';
import { SeasonalClimatologyChart } from '@/components/charts/SeasonalClimatologyChart';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import {
  History,
  TrendingUp,
  Download,
  Calendar,
  Layers,
  Compass,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { downloadCsv } from '@/lib/export-csv';

export default function HistoricalAnalysisPage() {
  const { selectedRegion } = useRegion();

  const [stats, setStats] = useState<{
    annualStats: HistoricalYearStats[];
    durationDistribution: DurationDistributionBin[];
    seasonalStats: SeasonalMonthlyStat[];
    regionalComparison: RegionalComparisonStat[];
  } | null>(null);

  useEffect(() => {
    marineService.getHistoricalStats(selectedRegion.id).then(setStats);
  }, [selectedRegion]);

  const handleDownloadHistoricalCsv = () => {
    if (!stats) return;
    downloadCsv(
      `historical_mhw_trends_1995_2025_${selectedRegion.code}.csv`,
      [
        'Year',
        'Annual Event Count',
        'Total MHW Days',
        'Mean Intensity (°C)',
        'Max Intensity (°C)',
        'Cumulative Intensity (°C*days)',
        'Annual Mean SST Anomaly (°C)',
        'Strong/Severe/Extreme (%)',
      ],
      stats.annualStats.map(s => [
        s.year,
        s.eventCount,
        s.totalMhwDays,
        s.meanIntensity,
        s.maxIntensity,
        s.cumulativeIntensity,
        s.annualMeanSstAnomaly,
        s.strongOrHigherPercent,
      ])
    );
  };

  if (!stats) {
    return (
      <div className="py-20 text-center text-slate-400">
        Loading historical oceanographic archives...
      </div>
    );
  }

  // Summary statistics calculation
  const totalHistoricEvents = stats.annualStats.reduce((sum, s) => sum + s.eventCount, 0);
  const totalHistoricDays = stats.annualStats.reduce((sum, s) => sum + s.totalMhwDays, 0);
  const maxRecordedPeak = Math.max(...stats.annualStats.map(s => s.maxIntensity));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/5 pb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <History className="w-5 h-5 text-[#00C2D1]" />
              Historical Analysis (1995–2025)
            </h1>
            <Badge variant="cyan" dot>
              30-Year Decadal Trends
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Long-term decadal marine heatwave frequency, duration distributions, and seasonal climatology
          </p>
        </div>

        {/* Export action */}
        <button
          type="button"
          onClick={handleDownloadHistoricalCsv}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#123B56] hover:bg-[#1a496b] border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition-colors shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download 30-Yr Dataset (CSV)</span>
        </button>
      </div>

      {/* 4 Summary Highlight Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-[#0B2239] border border-white/10">
          <span className="text-[11px] text-slate-400 block mb-1">Cataloged Events (1995–2025)</span>
          <span className="text-2xl font-bold text-white">{totalHistoricEvents}</span>
          <span className="text-[10px] text-slate-400 block mt-1">Over 3 decades</span>
        </div>

        <div className="p-4 rounded-xl bg-[#0B2239] border border-white/10">
          <span className="text-[11px] text-slate-400 block mb-1">Total MHW Days</span>
          <span className="text-2xl font-bold text-[#FF795B]">{totalHistoricDays} Days</span>
          <span className="text-[10px] text-slate-400 block mt-1">+2.4x frequency since 2000</span>
        </div>

        <div className="p-4 rounded-xl bg-[#0B2239] border border-white/10">
          <span className="text-[11px] text-slate-400 block mb-1">Historical Max Intensity</span>
          <span className="text-2xl font-bold text-rose-400">+{maxRecordedPeak}°C</span>
          <span className="text-[10px] text-slate-400 block mt-1">May 2024 North Bay record</span>
        </div>

        <div className="p-4 rounded-xl bg-[#0B2239] border border-white/10">
          <span className="text-[11px] text-slate-400 block mb-1">Warming Rate</span>
          <span className="text-2xl font-bold text-[#39D5C8]">+0.21°C</span>
          <span className="text-[10px] text-slate-400 block mt-1">Per decade basin acceleration</span>
        </div>
      </div>

      {/* Long-term Trends Chart */}
      <HistoricalTrendsChart data={stats.annualStats} />

      {/* Duration Distribution & Seasonal Pattern Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DurationHistogram data={stats.durationDistribution} />
        <SeasonalClimatologyChart data={stats.seasonalStats} />
      </div>

      {/* Regional Comparison Table */}
      <Card className="w-full">
        <CardHeader>
          <div>
            <CardTitle className="text-base font-semibold text-slate-100 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#00C2D1]" />
              Inter-Basin Regional Comparison
            </CardTitle>
            <CardDescription>
              Comparing Arabian Sea, Bay of Bengal, and Equatorial Indian Ocean thermal vulnerability
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 border-collapse">
              <thead>
                <tr className="bg-[#071521]/70 border-b border-white/10 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="p-3.5 pl-5">Region</th>
                  <th className="p-3.5 text-right">Annual Events (Mean)</th>
                  <th className="p-3.5 text-right">Mean Duration</th>
                  <th className="p-3.5 text-right">Mean Intensity</th>
                  <th className="p-3.5 text-right pr-5">Decadal Warming Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {stats.regionalComparison.map((reg, idx) => (
                  <tr key={idx} className="hover:bg-[#123B56]/30 transition-colors">
                    <td className="p-3.5 pl-5 font-semibold text-slate-200">
                      {reg.regionName}
                    </td>
                    <td className="p-3.5 text-right font-mono text-cyan-300">
                      {reg.annualEvents} events/yr
                    </td>
                    <td className="p-3.5 text-right font-mono text-white">
                      {reg.meanDuration} days
                    </td>
                    <td className="p-3.5 text-right font-mono text-[#FF795B]">
                      +{reg.meanIntensity}°C
                    </td>
                    <td className="p-3.5 text-right pr-5 font-mono text-[#39D5C8]">
                      +{reg.warmingRatePerDecade}°C / decade
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
