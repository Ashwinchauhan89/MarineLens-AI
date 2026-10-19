'use client';

import React from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { HistoricalYearStats } from '@/types/marine';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { History, TrendingUp } from 'lucide-react';

interface HistoricalTrendsChartProps {
  data: HistoricalYearStats[];
}

export function HistoricalTrendsChart({ data }: HistoricalTrendsChartProps) {
  return (
    <Card className="w-full">
      <CardHeader className="flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div>
          <CardTitle className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#00C2D1]" />
            Long-Term Marine Heatwave Acceleration (1995–2025)
          </CardTitle>
          <CardDescription>
            Annual MHW event count (bars) and total cumulative MHW days per year (line) across the Northern Indian Ocean
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="pt-4 pb-2">
        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#123B56" vertical={false} opacity={0.6} />

              <XAxis dataKey="year" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />

              {/* Left Y Axis: Total MHW Days */}
              <YAxis
                yAxisId="left"
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                tickFormatter={(val: number) => `${val}d`}
                width={45}
              />

              {/* Right Y Axis: Event Count */}
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                width={35}
              />

              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const item = payload[0].payload as HistoricalYearStats;
                  return (
                    <div className="bg-[#0B2239]/95 backdrop-blur-md border border-cyan-500/30 rounded-xl p-3 shadow-xl text-xs space-y-1.5 min-w-[200px]">
                      <div className="font-bold text-white border-b border-white/10 pb-1">
                        Year {item.year}
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Total MHW Days:</span>
                        <strong className="text-[#FF795B]">{item.totalMhwDays} days</strong>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Annual Event Count:</span>
                        <strong className="text-cyan-400">{item.eventCount} events</strong>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Mean Intensity:</span>
                        <span>+{item.meanIntensity}°C</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Max Peak Intensity:</span>
                        <span className="text-rose-400 font-semibold">+{item.maxIntensity}°C</span>
                      </div>
                      <div className="flex justify-between text-slate-400 pt-1 border-t border-white/10 text-[11px]">
                        <span>Strong/Severe/Extreme:</span>
                        <span>{item.strongOrHigherPercent}%</span>
                      </div>
                    </div>
                  );
                }}
              />

              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />

              <Bar
                yAxisId="right"
                dataKey="eventCount"
                name="Annual Events (Count)"
                fill="#00C2D1"
                opacity={0.85}
                radius={[4, 4, 0, 0]}
              />

              <Line
                yAxisId="left"
                type="monotone"
                dataKey="totalMhwDays"
                name="Total MHW Days / Year"
                stroke="#FF795B"
                strokeWidth={2.4}
                dot={{ r: 3, fill: '#FF795B' }}
                activeDot={{ r: 6, fill: '#fff', stroke: '#FF795B' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/5">
          <span>Decadal Trend: +1.8 MHW days per decade acceleration in northern basins</span>
          <span className="text-cyan-400">Baseline: 1991–2020 WMO</span>
        </div>
      </CardContent>
    </Card>
  );
}
