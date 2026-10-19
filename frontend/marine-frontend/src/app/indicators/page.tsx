'use client';

import React, { useState, useEffect } from 'react';
import { useRegion } from '@/context/RegionContext';
import { marineService } from '@/services/marine-service';
import { EcologicalPoint } from '@/types/marine';
import { EcologicalOverlayChart } from '@/components/charts/EcologicalOverlayChart';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import {
  Trees,
  ShieldAlert,
  AlertCircle,
  Activity,
  Layers,
  Thermometer,
  Droplets,
  Wind,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export default function EcologicalIndicatorsPage() {
  const { selectedRegion } = useRegion();
  const [data, setData] = useState<EcologicalPoint[]>([]);

  useEffect(() => {
    marineService.getEcologicalIndicators(selectedRegion.id).then(setData);
  }, [selectedRegion]);

  const latest = data[data.length - 1];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/5 pb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <Trees className="w-5 h-5 text-[#39D5C8]" />
              Ecological Co-Stressors & Thermal Impact
            </h1>
            <Badge variant="teal" dot>
              Ecosystem Assessment
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Analyzing chlorophyll-a phytoplankton biomass suppression and coral reef bleaching thermal stress
          </p>
        </div>

        {/* Region */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Region:</span>
          <span className="font-semibold text-cyan-300 bg-[#0B2239] px-3 py-1.5 rounded-xl border border-white/10">
            {selectedRegion.name}
          </span>
        </div>
      </div>

      {/* 4 Metric Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-[#0B2239] border border-white/10">
          <span className="text-[11px] text-slate-400 block mb-1">Chlorophyll-a (MODIS-Aqua)</span>
          <span className="text-2xl font-bold text-[#39D5C8]">
            {latest ? `${latest.chlorophyllA} mg/m³` : '—'}
          </span>
          <span className="text-[10px] text-rose-400 block mt-1">28% drop under stratification</span>
        </div>

        <div className="p-4 rounded-xl bg-[#0B2239] border border-white/10">
          <span className="text-[11px] text-slate-400 block mb-1">Degree Heating Weeks (CRW)</span>
          <span className="text-2xl font-bold text-[#FF795B]">
            {latest ? `${latest.degreeHeatingWeeks} °C-wks` : '—'}
          </span>
          <span className="text-[10px] text-amber-300 block mt-1">Alert Level 1 Threshold</span>
        </div>

        <div className="p-4 rounded-xl bg-[#0B2239] border border-white/10">
          <span className="text-[11px] text-slate-400 block mb-1">Coral Bleaching Risk</span>
          <span className="text-xl font-bold text-amber-400">Bleaching Watch</span>
          <span className="text-[10px] text-slate-400 block mt-1">Lakshadweep & Mannar</span>
        </div>

        <div className="p-4 rounded-xl bg-[#0B2239] border border-white/10">
          <span className="text-[11px] text-slate-400 block mb-1">Sea Surface Salinity</span>
          <span className="text-2xl font-bold text-cyan-300">
            {latest ? `${latest.salinityPsu} PSU` : '—'}
          </span>
          <span className="text-[10px] text-slate-400 block mt-1">Copernicus Physics reanalysis</span>
        </div>
      </div>

      {/* Main Dual-Axis Overlay Chart */}
      {data.length > 0 && <EcologicalOverlayChart data={data} />}

      {/* Ecological Impact Risk Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Coral Thermal Vulnerability */}
        <Card className="p-5 border-white/10">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-3">
            <ShieldAlert className="w-4 h-4 text-[#FF795B]" />
            <h3 className="text-sm font-semibold text-white">
              NOAA Coral Reef Watch Bleaching Guidelines
            </h3>
          </div>
          <div className="space-y-2 text-xs text-slate-300">
            <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5 flex items-center justify-between">
              <div>
                <span className="font-semibold text-slate-200 block">Watch Condition (DHW 0 to 4)</span>
                <span className="text-[10px] text-slate-400">Low-level thermal stress; monitoring required</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 font-semibold">
                Watch
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5 flex items-center justify-between">
              <div>
                <span className="font-semibold text-slate-200 block">Alert Level 1 (DHW 4 to 8)</span>
                <span className="text-[10px] text-slate-400">Ecologically significant bleaching likely across shallow reefs</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-orange-500/20 text-orange-300 border border-orange-500/30 font-semibold">
                Alert 1
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5 flex items-center justify-between">
              <div>
                <span className="font-semibold text-slate-200 block">Alert Level 2 (DHW &gt; 8)</span>
                <span className="text-[10px] text-slate-400">Severe bleaching and multi-species mortality expected</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-red-500/20 text-red-400 border border-red-500/30 font-semibold">
                Alert 2
              </span>
            </div>
          </div>
        </Card>

        {/* Biological Mechanism & Phytoplankton */}
        <Card className="p-5 border-white/10">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-3">
            <Droplets className="w-4 h-4 text-[#39D5C8]" />
            <h3 className="text-sm font-semibold text-white">
              Oceanographic Stratification & Biomass Suppression
            </h3>
          </div>
          <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
            <p>
              Persistent anomalous sea surface heating creates a warm, buoyant surface layer that strengthens vertical thermal stratification. This cap impedes wind-driven upwelling and vertical nutrient flux from deeper waters.
            </p>
            <p className="p-3 rounded-xl bg-[#071521] border border-white/5 text-[11px] text-slate-300">
              Consequently, satellite ocean color sensors (NASA MODIS-Aqua) record significant declines in chlorophyll-a concentration during prolonged MHW episodes, impacting local pelagic fisheries and zooplankton grazing.
            </p>
          </div>
        </Card>
      </div>

      {/* Attribution Disclaimer */}
      <div className="p-4 rounded-2xl bg-[#0B2239] border border-white/10 flex items-start gap-3 text-xs text-slate-300 leading-relaxed">
        <AlertCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-cyan-300 block mb-1">Scientific Integrity Principle:</strong>
          Temporal co-occurrence between sea surface temperature anomalies and ecological shifts (such as chlorophyll reductions or coral bleaching reports) does not mathematically establish direct causation without in-situ biological sampling, depth-resolved irradiance profiling, and hydrodynamic current modeling.
        </div>
      </div>
    </div>
  );
}
