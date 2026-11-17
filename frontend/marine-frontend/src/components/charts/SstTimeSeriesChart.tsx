'use client';

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { DailyObservation } from '@/types/marine';
import { formatTemp, formatAnomaly, formatDate } from '@/lib/formatters';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { LineChart, Calendar, HelpCircle } from 'lucide-react';
import { Tooltip as UiTooltip } from '@/components/ui/Tooltip';

interface SstTimeSeriesChartProps {
  data: DailyObservation[];
  title?: string;
  subtitle?: string;
}

export function SstTimeSeriesChart({
  data,
  title = 'Sea Surface Temperature & Marine Heatwave Trajectory',
  subtitle = 'Daily observed SST vs. 1991–2020 seasonal climatology and 90th percentile threshold (Hobday et al. 2016)',
}: SstTimeSeriesChartProps) {
  const [timeRange, setTimeRange] = useState<30 | 60 | 90>(90);

  const filteredData = data.slice(-timeRange).map(d => ({
    ...d,
    // When SST > threshold90, calculate excess for shaded area
    heatwaveExcess: d.sst > d.threshold90 ? Number((d.sst - d.threshold90).toFixed(2)) : 0,
    mhwLowerBase: d.threshold90,
  }));




  
  // Min and max Y values for auto-scaling
  const minSst = Math.min(...filteredData.map(d => Math.min(d.sst, d.climatology))) - 0.5;
  const maxSst = Math.max(...filteredData.map(d => Math.max(d.sst, d.threshold90))) + 0.6;

  return (
    <Card className="w-full">
      <CardHeader className="flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <CardTitle className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <LineChart className="w-4 h-4 text-[#00C2D1]" />
            {title}
            <UiTooltip content="A Marine Heatwave occurs when daily SST exceeds the 90th percentile seasonally-varying threshold for at least 5 consecutive days. Shaded coral area indicates heatwave exceedance." />
          </CardTitle>
          <CardDescription>{subtitle}</CardDescription>
        </div>

        {/* Time range buttons */}
        <div className="flex items-center gap-1 bg-[#071521] p-1 rounded-xl border border-white/5 text-xs">
          <button
            type="button"
            onClick={() => setTimeRange(30)}
            className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
              timeRange === 30 ? 'bg-[#00C2D1] text-navy-950 font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            30 Days
          </button>
          <button
            type="button"
            onClick={() => setTimeRange(60)}
            className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
              timeRange === 60 ? 'bg-[#00C2D1] text-navy-950 font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            60 Days
          </button>
          <button
            type="button"
            onClick={() => setTimeRange(90)}
            className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
              timeRange === 90 ? 'bg-[#00C2D1] text-navy-950 font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            90 Days
          </button>
        </div>
      </CardHeader>

      <CardContent className="pt-4 pb-2">
        <div className="h-[360px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={filteredData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#123B56" vertical={false} opacity={0.6} />
              
              <XAxis
                dataKey="date"
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                tickFormatter={(val: string) => {
                  const parts = val.split('-');
                  return `${parts[1]}/${parts[2]}`;
                }}
                minTickGap={25}
              />

              <YAxis
                stroke="#64748b"
                domain={[Number(minSst.toFixed(1)), Number(maxSst.toFixed(1))]}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                tickFormatter={(val: number) => `${val.toFixed(1)}°C`}
                width={50}
              />

              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const item = payload[0].payload as DailyObservation;
                  return (
                    <div className="bg-[#0B2239]/95 backdrop-blur-md border border-cyan-500/30 rounded-xl p-3 shadow-xl text-xs space-y-1.5 min-w-[200px]">
                      <div className="font-semibold text-white border-b border-white/10 pb-1 flex items-center justify-between">
                        <span>{formatDate(item.date)}</span>
                        {item.isMhw && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] bg-rose-500/20 text-[#FF795B] border border-rose-500/40 font-bold">
                            MHW ACTIVE
                          </span>
                        )}
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Observed SST:</span>
                        <strong className="text-white">{formatTemp(item.sst)}</strong>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Climatology Mean:</span>
                        <span>{formatTemp(item.climatology)}</span>
                      </div>
                      <div className="flex justify-between text-amber-400/90">
                        <span>90th %ile Threshold:</span>
                        <span>{formatTemp(item.threshold90)}</span>
                      </div>
                      <div className="flex justify-between text-cyan-400 pt-1 border-t border-white/10 font-medium">
                        <span>SST Anomaly:</span>
                        <span>{formatAnomaly(item.anomaly)}</span>
                      </div>
                    </div>
                  );
                }}
              />

              <Legend
                verticalAlign="top"
                height={36}
                wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }}
              />

              {/* Climatology baseline line */}
              <Line
                type="monotone"
                dataKey="climatology"
                name="Climatology Mean (1991–2020)"
                stroke="#38bdf8"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
              />

              {/* 90th percentile threshold line */}
              <Line
                type="monotone"
                dataKey="threshold90"
                name="90th Percentile Threshold"
                stroke="#FACC15"
                strokeWidth={1.8}
                strokeDasharray="5 3"
                dot={false}
              />

              {/* Observed SST line */}
              <Line
                type="monotone"
                dataKey="sst"
                name="Observed SST (°C)"
                stroke="#FF795B"
                strokeWidth={2.4}
                dot={false}
                activeDot={{ r: 5, fill: '#00C2D1', stroke: '#fff', strokeWidth: 1 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Scientific Footnote */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/5">
          <span>Data source: NOAA OISST v2.1 (Daily 0.25° Gridded Product)</span>
          <span className="font-mono text-cyan-400">Resolution: 24h Mean</span>
        </div>
      </CardContent>
    </Card>
  );
}
