'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { RegionInfo, MhwEvent, PointInspectionData } from '@/types/marine';
import { Skeleton } from '@/components/ui/Skeleton';
import { Compass } from 'lucide-react';

interface DynamicOceanMapProps {
  region: RegionInfo;
  events?: MhwEvent[];
  height?: string;
  onPointSelected?: (data: PointInspectionData) => void;
  showInspector?: boolean;
}

const OceanMapClient = dynamic(
  () => import('./OceanMap').then(mod => mod.OceanMap),
  {
    ssr: false,
    loading: () => (
      <div className="w-full rounded-2xl bg-[#071521] border border-white/10 flex flex-col items-center justify-center min-h-[480px] p-6 text-slate-400">
        <div className="relative mb-4">
          <div className="w-14 h-14 rounded-full bg-[#123B56]/50 border border-cyan-500/20 flex items-center justify-center animate-spin">
            <Compass className="w-8 h-8 text-[#00C2D1]" />
          </div>
        </div>
        <span className="text-sm font-semibold text-slate-200">Initializing Geospatial Ocean Engine...</span>
        <span className="text-xs text-slate-500 mt-1">Streaming NOAA OISST v2.1 0.25° Gridded Field</span>
      </div>
    ),
  }
);

export function DynamicOceanMap(props: DynamicOceanMapProps) {
  return <OceanMapClient {...props} />;
}
