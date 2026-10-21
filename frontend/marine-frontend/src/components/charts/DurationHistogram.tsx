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
import { DurationDistributionBin } from '@/types/marine';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Clock } from 'lucide-react';

interface DurationHistogramProps {
  data: DurationDistributionBin[];
}

export function DurationHistogram({ data }: DurationHistogramProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-slate-100 flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#00C2D1]" />
          Event Duration Distribution
        </CardTitle>
        <CardDescription>
          Percentage of historical events grouped by persistence length (days)
        </CardDescription>
      </CardHeader>




      <CardContent className="pt-2 pb-2">
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#123B56" vertical={false} opacity={0.6} />
              <XAxis dataKey="range" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <YAxis
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                tickFormatter={(val: number) => `${val}%`}
                width={40}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const item = payload[0].payload as DurationDistributionBin;
                  return (
                    <div className="bg-[#0B2239]/95 backdrop-blur-md border border-cyan-500/30 rounded-xl p-2.5 shadow-xl text-xs space-y-1">
                      <div className="font-bold text-white">{item.range}</div>
                      <div className="text-cyan-400 font-semibold">{item.percentage}% of all events</div>
                      <div className="text-slate-400">{item.count} cataloged occurrences</div>
                    </div>
                  );
                }}
              />
              <Bar dataKey="percentage" name="Percentage" fill="#39D5C8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
