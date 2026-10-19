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
  ReferenceLine,
} from 'recharts';
import { ForecastResponse } from '@/types/marine';
import { formatTemp, formatAnomaly, formatDate, formatPercent } from '@/lib/formatters';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { BrainCircuit, AlertTriangle, ShieldAlert } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface ForecastChartProps {
  forecast: ForecastResponse;
}

export function ForecastChart({ forecast }: ForecastChartProps) {
  // Combine past observations and forecast into a continuous trajectory
  const chartData = forecast.predictions.map(pt => ({
    ...pt,
    // For Area ribbon, calculate interval width
    intervalSpread: pt.upperBound - pt.lowerBound,
  }));

  const minVal = Math.min(...forecast.predictions.map(p => p.lowerBound)) - 0.4;
  const maxVal = Math.max(...forecast.predictions.map(p => p.upperBound)) + 0.4;

  return (
    <Card className="w-full">
      <CardHeader className="flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle className="text-base font-semibold text-slate-100 flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-[#00C2D1]" />
              {forecast.model.name} — {forecast.horizonDays}-Day Experimental Outlook
            </CardTitle>
            <Badge variant="cyan">{forecast.model.version}</Badge>
          </div>
          <CardDescription>
            Target: {forecast.targetRegion} • Init: {formatDate(forecast.initializationDate)}
          </CardDescription>
        </div>

        {/* Validation metric tags */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="px-2.5 py-1 rounded-lg bg-[#071521] border border-white/5 text-slate-300">
            MAE: <span className="text-cyan-400 font-mono font-semibold">{forecast.model.metrics.mae}°C</span>
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-[#071521] border border-white/5 text-slate-300">
            RMSE: <span className="text-cyan-400 font-mono font-semibold">{forecast.model.metrics.rmse}°C</span>
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-[#071521] border border-white/5 text-slate-300">
            F1: <span className="text-emerald-400 font-mono font-semibold">{forecast.model.metrics.f1Score}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-4 pb-3">
        <div className="h-[360px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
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

              <YAxis
                stroke="#64748b"
                domain={[Number(minVal.toFixed(1)), Number(maxVal.toFixed(1))]}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                tickFormatter={(val: number) => `${val.toFixed(1)}°C`}
                width={50}
              />

              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const item = payload[0].payload as ForecastResponse['predictions'][0];
                  return (
                    <div className="bg-[#0B2239]/95 backdrop-blur-md border border-cyan-500/30 rounded-xl p-3 shadow-xl text-xs space-y-1.5 min-w-[220px]">
                      <div className="font-semibold text-white border-b border-white/10 pb-1 flex items-center justify-between">
                        <span>{formatDate(item.date)}</span>
                        {item.isMhwPredicted && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                            MHW PROB: {formatPercent(item.mhwProbability)}
                          </span>
                        )}
                      </div>
                      <div className="flex justify-between text-slate-200 font-medium">
                        <span>Predicted SST:</span>
                        <strong className="text-cyan-300">{formatTemp(item.predictedSst)}</strong>
                      </div>
                      <div className="flex justify-between text-slate-400 text-[11px]">
                        <span>95% Uncertainty CI:</span>
                        <span>{formatTemp(item.lowerBound)} – {formatTemp(item.upperBound)}</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Climatology Mean:</span>
                        <span>{formatTemp(item.climatology)}</span>
                      </div>
                      <div className="flex justify-between text-amber-400/90">
                        <span>90th %ile Threshold:</span>
                        <span>{formatTemp(item.threshold90)}</span>
                      </div>
                      <div className="flex justify-between text-[#FF795B] pt-1 border-t border-white/10 font-medium">
                        <span>Predicted Anomaly:</span>
                        <span>{formatAnomaly(item.predictedAnomaly)}</span>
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

              {/* Climatology line */}
              <Line
                type="monotone"
                dataKey="climatology"
                name="Climatology Baseline"
                stroke="#38bdf8"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
              />

              {/* 90th percentile threshold */}
              <Line
                type="monotone"
                dataKey="threshold90"
                name="90th Percentile Threshold"
                stroke="#FACC15"
                strokeWidth={1.8}
                strokeDasharray="5 3"
                dot={false}
              />

              {/* Uncertainty Upper Bound */}
              <Line
                type="monotone"
                dataKey="upperBound"
                name="95% CI Upper"
                stroke="#00C2D1"
                strokeWidth={1}
                strokeDasharray="2 2"
                dot={false}
                opacity={0.5}
              />

              {/* Uncertainty Lower Bound */}
              <Line
                type="monotone"
                dataKey="lowerBound"
                name="95% CI Lower"
                stroke="#00C2D1"
                strokeWidth={1}
                strokeDasharray="2 2"
                dot={false}
                opacity={0.5}
              />

              {/* Predicted SST Mean Line */}
              <Line
                type="monotone"
                dataKey="predictedSst"
                name="Predicted SST"
                stroke="#00C2D1"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#00C2D1' }}
                activeDot={{ r: 6, fill: '#FF795B', stroke: '#fff', strokeWidth: 1.5 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Prominent Safety Notice */}
        <div className="p-3 mt-3 rounded-xl bg-amber-950/20 border border-amber-500/20 flex items-start gap-2.5 text-xs text-amber-200/90 leading-relaxed">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-amber-300">Experimental AI Forecast:</strong> {forecast.disclaimer}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
