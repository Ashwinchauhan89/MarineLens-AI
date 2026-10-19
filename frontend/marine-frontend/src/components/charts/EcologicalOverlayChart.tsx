'use client';

import React from 'react';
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
import { EcologicalPoint } from '@/types/marine';
import { formatAnomaly, formatDate } from '@/lib/formatters';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Trees, AlertCircle } from 'lucide-react';
import { Tooltip as UiTooltip } from '@/components/ui/Tooltip';

interface EcologicalOverlayChartProps {
  data: EcologicalPoint[];
}

export function EcologicalOverlayChart({ data }: EcologicalOverlayChartProps) {
  return (
    <Card className="w-full">
      <CardHeader className="flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <CardTitle className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <Trees className="w-4 h-4 text-[#39D5C8]" />
            SST Thermal Anomaly vs. Chlorophyll-a & Coral Thermal Stress
            <UiTooltip content="Dual-axis scientific comparison. As SST anomalies persist, intense ocean stratification inhibits nutrient upwelling, causing drops in surface chlorophyll-a (phytoplankton biomass) while accumulating Degree Heating Weeks (DHW) on shallow coral reefs." />
          </CardTitle>
          <CardDescription>
            NOAA OISST v2.1 anomaly (°C) overlaid with NASA MODIS-Aqua Chlorophyll-a (mg/m³) and NOAA Coral Reef Watch DHW (°C-weeks)
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="pt-4 pb-2">
        <div className="h-[360px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#123B56" vertical={false} opacity={0.6} />

              <XAxis
                dataKey="date"
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                tickFormatter={(val: string) => {
                  const parts = val.split('-');
                  return `${parts[1]}/${parts[2]}`;
                }}
              />

              {/* Left Y Axis: SST Anomaly (°C) */}
              <YAxis
                yAxisId="left"
                stroke="#FF795B"
                domain={[-0.5, 3.5]}
                tick={{ fill: '#FF795B', fontSize: 11 }}
                tickFormatter={(val: number) => `+${val.toFixed(1)}°C`}
                width={50}
              />

              {/* Right Y Axis: Chlorophyll-a (mg/m³) & DHW */}
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="#39D5C8"
                domain={[0, 10]}
                tick={{ fill: '#39D5C8', fontSize: 11 }}
                width={40}
              />

              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const item = payload[0].payload as EcologicalPoint;
                  return (
                    <div className="bg-[#0B2239]/95 backdrop-blur-md border border-cyan-500/30 rounded-xl p-3 shadow-xl text-xs space-y-1.5 min-w-[220px]">
                      <div className="font-semibold text-white border-b border-white/10 pb-1">
                        {formatDate(item.date)}
                      </div>
                      <div className="flex justify-between text-[#FF795B]">
                        <span>SST Anomaly:</span>
                        <strong>{formatAnomaly(item.sstAnomaly)}</strong>
                      </div>
                      <div className="flex justify-between text-[#39D5C8]">
                        <span>Chlorophyll-a:</span>
                        <strong>{item.chlorophyllA} mg/m³</strong>
                      </div>
                      <div className="flex justify-between text-amber-400">
                        <span>Degree Heating Weeks:</span>
                        <strong>{item.degreeHeatingWeeks} °C-weeks</strong>
                      </div>
                      <div className="flex justify-between text-slate-300 pt-1 border-t border-white/10 text-[11px]">
                        <span>Bleaching Alert Level:</span>
                        <span className={item.bleachingAlertLevel === 2 ? 'text-red-400 font-bold' : item.bleachingAlertLevel === 1 ? 'text-amber-400 font-semibold' : 'text-emerald-400'}>
                          {item.bleachingAlertLevel === 2 ? 'Level 2 (Mortality Likely)' : item.bleachingAlertLevel === 1 ? 'Level 1 (Bleaching Likely)' : 'No Stress'}
                        </span>
                      </div>
                    </div>
                  );
                }}
              />

              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />

              {/* Degree Heating Weeks area */}
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="degreeHeatingWeeks"
                name="Degree Heating Weeks (°C-weeks)"
                fill="#fb923c"
                stroke="#f97316"
                fillOpacity={0.25}
                strokeWidth={1.5}
              />

              {/* SST Anomaly line */}
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="sstAnomaly"
                name="SST Anomaly (°C)"
                stroke="#FF795B"
                strokeWidth={2.4}
                dot={false}
              />

              {/* Chlorophyll-a line */}
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="chlorophyllA"
                name="Chlorophyll-a (mg/m³)"
                stroke="#39D5C8"
                strokeWidth={2}
                dot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Scientific Disclaimer */}
        <div className="p-3 mt-3 rounded-xl bg-[#071521] border border-white/5 flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed">
          <AlertCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <span>
            <strong>Attribution Notice:</strong> Temporal association between high SST anomalies, localized chlorophyll drops, and Degree Heating Weeks indicates severe physical co-stressors. Direct ecological impact depends on benthic taxonomy, water column depth, and localized hydrodynamic flushing.
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
