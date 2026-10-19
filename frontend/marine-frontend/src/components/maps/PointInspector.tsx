'use client';

import React from 'react';
import { PointInspectionData } from '@/types/marine';
import { formatCoordinates, formatTemp, formatAnomaly, getCategoryStyles } from '@/lib/formatters';
import { X, Navigation, Waves, Thermometer, ShieldAlert, Anchor } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface PointInspectorProps {
  data: PointInspectionData | null;
  onClose: () => void;
  className?: string;
}

export function PointInspector({ data, onClose, className }: PointInspectorProps) {
  if (!data) return null;

  const styles = getCategoryStyles(data.category);

  return (
    <div
      className={`absolute top-4 left-4 z-[400] w-80 bg-[#0B2239]/95 backdrop-blur-md border border-cyan-500/30 rounded-xl shadow-2xl p-4 text-slate-200 pointer-events-auto ${className || ''}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between border-b border-white/10 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-[#00C2D1]">
            <Navigation className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Ocean Station Telemetry</h4>
            <span className="text-[11px] font-mono text-cyan-300">
              {formatCoordinates(data.lat, data.lon)}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Close station telemetry"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Metrics */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="p-2.5 rounded-lg bg-[#071521] border border-white/5">
          <span className="text-[10px] text-slate-400 block mb-0.5">Observed SST</span>
          <span className="text-base font-bold text-white">{formatTemp(data.sst)}</span>
          <span className="text-[10px] text-slate-400 block mt-0.5">Clim: {formatTemp(data.climatology)}</span>
        </div>
        <div className="p-2.5 rounded-lg bg-[#071521] border border-white/5">
          <span className="text-[10px] text-slate-400 block mb-0.5">SST Anomaly</span>
          <span className="text-base font-bold text-[#FF795B]">{formatAnomaly(data.anomaly)}</span>
          <span className="text-[10px] text-slate-400 block mt-0.5">90th %ile: {formatTemp(data.threshold90)}</span>
        </div>
      </div>

      {/* Heatwave Status */}
      <div className="p-2.5 rounded-lg bg-[#123B56]/50 border border-white/5 mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-[#00C2D1]" />
          <div>
            <span className="text-[10px] text-slate-400 block">Thermal Classification</span>
            <span className="text-xs font-semibold text-slate-100">{data.mhwStatus}</span>
          </div>
        </div>
        {data.category && (
          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${styles.badgeClass}`}>
            {styles.label}
          </span>
        )}
      </div>

      {/* Bathymetry & Geographic metadata */}
      <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] mb-3">
        <div className="p-1.5 rounded bg-[#071521]/80 border border-white/5">
          <span className="text-slate-400 block">Depth</span>
          <span className="font-semibold text-slate-200">{data.depthMeters} m</span>
        </div>
        <div className="p-1.5 rounded bg-[#071521]/80 border border-white/5">
          <span className="text-slate-400 block">Coast Dist</span>
          <span className="font-semibold text-slate-200">{data.distanceToCoastKm} km</span>
        </div>
        <div className="p-1.5 rounded bg-[#071521]/80 border border-white/5">
          <span className="text-slate-400 block">Reef Dist</span>
          <span className="font-semibold text-slate-200">{data.nearestReefDistanceKm} km</span>
        </div>
      </div>

      {/* 30-day mini sparkline */}
      <div className="border-t border-white/10 pt-2.5">
        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
          <span>30-Day SST Anomaly Trend</span>
          <span className="text-cyan-400 font-mono">Past 30d</span>
        </div>
        <div className="h-9 flex items-end gap-1 bg-[#071521] p-1 rounded-md border border-white/5">
          {data.sparkline.map((pt, i) => {
            const heightPercent = Math.min(100, Math.max(10, ((pt.anomaly + 0.5) / 3.5) * 100));
            const barColor = pt.anomaly > 1.2 ? '#FF795B' : pt.anomaly > 0.5 ? '#FB923C' : '#00C2D1';
            return (
              <div
                key={i}
                className="flex-1 rounded-t-sm transition-all hover:opacity-100 opacity-80"
                style={{
                  height: `${heightPercent}%`,
                  backgroundColor: barColor,
                }}
                title={`${pt.date}: ${formatAnomaly(pt.anomaly)} (${formatTemp(pt.sst)})`}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-2 text-[10px] text-slate-400 text-right italic">
        {data.observationDate}
      </div>
    </div>
  );
}
