'use client';

import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { SeasonalMonthlyStat } from '@/types/marine';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Calendar } from 'lucide-react';

interface SeasonalClimatologyChartProps {
  data: SeasonalMonthlyStat[];
}

export function SeasonalClimatologyChart({ data }: SeasonalClimatologyChartProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-slate-100 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#FF795B]" />
          Seasonal Climatological Frequency (Monthly Cycle)
        </CardTitle>
        <CardDescription>
          Historical MHW days accumulated by calendar month showing pre-monsoon & post-monsoon peaks
        </CardDescription>
      </CardHeader>





      <CardContent className="pt-2 pb-2">
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#123B56" vertical={false} opacity={0.6} />
              <XAxis dataKey="month" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 10 }} width={35} />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const item = payload[0].payload as SeasonalMonthlyStat;
                  return (
                    <div className="bg-[#0B2239]/95 backdrop-blur-md border border-cyan-500/30 rounded-xl p-2.5 shadow-xl text-xs space-y-1">
                      <div className="font-bold text-white">{item.month} (Historical Cycle)</div>
                      <div className="text-[#FF795B] font-semibold">{item.historicalMhwDays} Total MHW Days</div>
                      <div className="text-slate-300">Mean Anomaly: +{item.meanAnomaly}°C</div>
                      <div className="text-rose-400">Peak Recorded: +{item.peakIntensity}°C</div>
                    </div>
                  );
                }}
              />
              <Bar dataKey="historicalMhwDays" name="MHW Days" fill="#FF795B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
