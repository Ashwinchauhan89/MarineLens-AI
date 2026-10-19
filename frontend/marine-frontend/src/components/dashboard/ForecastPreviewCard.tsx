'use client';

import React from 'react';
import Link from 'next/link';
import { ForecastResponse } from '@/types/marine';
import { formatTemp, formatAnomaly, formatDate } from '@/lib/formatters';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { BrainCircuit, AlertTriangle, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface ForecastPreviewCardProps {
  forecast: ForecastResponse;
}

export function ForecastPreviewCard({ forecast }: ForecastPreviewCardProps) {
  const peakPred = forecast.predictions.reduce(
    (max, p) => (p.predictedAnomaly > max.predictedAnomaly ? p : max),
    forecast.predictions[0]
  );

  return (
    <Card className="w-full border-cyan-500/20 bg-gradient-to-br from-[#0B2239] via-[#0B2239] to-[#123B56]/50">
      <CardHeader className="flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-[#00C2D1]">
            <BrainCircuit className="w-4 h-4" />
          </div>
          <div>
            <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
              Experimental Forecast Preview
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            </CardTitle>
            <span className="text-[10px] text-slate-400 font-mono">
              Init: {formatDate(forecast.initializationDate)} • {forecast.horizonDays}-Day Horizon
            </span>
          </div>
        </div>

        <Link
          href="/forecast"
          className="flex items-center gap-1.5 text-xs text-[#00C2D1] hover:text-[#39D5C8] font-semibold transition-colors group"
        >
          <span>Open Forecast Lab</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </CardHeader>

      <CardContent className="space-y-3 pt-2">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
            <span className="text-[10px] text-slate-400 block mb-0.5">Model Architecture</span>
            <span className="text-xs font-bold text-slate-200 block truncate">{forecast.model.name}</span>
            <span className="text-[10px] text-cyan-400 block mt-0.5">{forecast.model.version}</span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
            <span className="text-[10px] text-slate-400 block mb-0.5">Expected Peak Anomaly</span>
            <span className="text-sm font-bold text-[#FF795B] block">+{peakPred.predictedAnomaly}°C</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">on {formatDate(peakPred.date)}</span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
            <span className="text-[10px] text-slate-400 block mb-0.5">95% Uncertainty CI</span>
            <span className="text-xs font-bold text-slate-200 block">
              ±{(peakPred.upperBound - peakPred.predictedSst).toFixed(2)}°C
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">
              [{formatTemp(peakPred.lowerBound)} – {formatTemp(peakPred.upperBound)}]
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
            <span className="text-[10px] text-slate-400 block mb-0.5">Test Set Accuracy</span>
            <span className="text-xs font-bold text-emerald-300 block">
              MAE {forecast.model.metrics.mae}°C
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">
              F1: {forecast.model.metrics.f1Score}
            </span>
          </div>
        </div>

        {/* Disclaimer Bar */}
        <div className="p-2.5 rounded-xl bg-amber-950/25 border border-amber-500/25 flex items-start gap-2 text-[11px] text-amber-200/90 leading-relaxed">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong>Scientific Notice:</strong> Experimental forecast — not an operational marine warning. Model projections are exploratory research simulations.
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
