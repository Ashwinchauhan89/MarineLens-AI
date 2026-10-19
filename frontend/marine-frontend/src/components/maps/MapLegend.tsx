import React from 'react';
import { Layers } from 'lucide-react';

interface MapLegendProps {
  layer: 'anomaly' | 'sst' | 'mhw';
}

export function MapLegend({ layer }: MapLegendProps) {
  return (
    <div className="absolute bottom-4 right-4 z-[400] bg-[#0B2239]/90 backdrop-blur-md border border-white/10 rounded-xl p-3 shadow-xl text-xs text-slate-200 pointer-events-auto max-w-[240px]">
      <div className="flex items-center gap-1.5 font-semibold text-slate-100 mb-2 border-b border-white/5 pb-1.5">
        <Layers className="w-3.5 h-3.5 text-[#00C2D1]" />
        <span>Legend: {layer === 'anomaly' ? 'SST Anomaly' : layer === 'sst' ? 'Sea Surface Temp' : 'MHW Category'}</span>
      </div>

      {layer === 'anomaly' && (
        <div className="space-y-1.5">
          <div className="h-2.5 rounded-full bg-gradient-to-r from-blue-600 via-emerald-400 via-amber-300 to-rose-600 shadow-inner" />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>-1.5°C</span>
            <span>0.0°C</span>
            <span>+1.5°C</span>
            <span>+3.5°C</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">Relative to 1991–2020 climatology</p>
        </div>
      )}

      {layer === 'sst' && (
        <div className="space-y-1.5">
          <div className="h-2.5 rounded-full bg-gradient-to-r from-cyan-600 via-teal-400 via-amber-400 to-red-600 shadow-inner" />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>26.0°C</span>
            <span>28.0°C</span>
            <span>30.0°C</span>
            <span>32.5°C</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">NOAA OISST v2.1 24h Mean</p>
        </div>
      )}

      {layer === 'mhw' && (
        <div className="space-y-1.5 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-400 shrink-0" />
            <span>Cat I: Moderate (1–2×)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-orange-400 shrink-0" />
            <span>Cat II: Strong (2–3×)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 shrink-0" />
            <span>Cat III: Severe (3–4×)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-700 shrink-0" />
            <span>Cat IV: Extreme (&gt;4×)</span>
          </div>
        </div>
      )}

      <div className="pt-2 mt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full border border-cyan-400 bg-cyan-400/30" />
          Selected Point
        </span>
        <span className="text-cyan-400 font-mono">Click to inspect</span>
      </div>
    </div>
  );
}
