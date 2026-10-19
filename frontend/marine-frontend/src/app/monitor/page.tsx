'use client';

import React, { useState, useEffect } from 'react';
import { useRegion } from '@/context/RegionContext';
import { OCEAN_REGIONS } from '@/constants/regions';
import { marineService } from '@/services/marine-service';
import { MhwEvent, PointInspectionData } from '@/types/marine';
import { DynamicOceanMap } from '@/components/maps/DynamicOceanMap';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { formatCoordinates, formatTemp, formatAnomaly, formatDate, getCategoryStyles } from '@/lib/formatters';
import {
  Waves,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Clock,
  Compass,
  Calendar,
  Layers,
  Thermometer,
  Navigation,
  Info,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export default function LiveOceanMonitorPage() {
  const { selectedRegion, setSelectedRegionId } = useRegion();
  const [events, setEvents] = useState<MhwEvent[]>([]);
  const [inspectedPoint, setInspectedPoint] = useState<PointInspectionData | null>(null);

  // Time scrubber state (0 to 29 days ago)
  const [scrubberDayIndex, setScrubberDayIndex] = useState(0); // 0 = latest day (today), 29 = 29 days ago
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    marineService.getEvents(selectedRegion.id).then(setEvents);
    marineService.inspectPoint(selectedRegion.center[0], selectedRegion.center[1]).then(setInspectedPoint);
  }, [selectedRegion]);

  // Scrubber date calculation
  const currentDate = new Date('2026-10-18T12:00:00Z');
  const scrubbedDate = new Date(currentDate);
  scrubbedDate.setDate(scrubbedDate.getDate() - (29 - scrubberDayIndex));
  const scrubbedDateStr = scrubbedDate.toISOString().split('T')[0];

  // Auto-play interval
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setScrubberDayIndex(prev => (prev >= 29 ? 0 : prev + 1));
      }, 900);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const styles = inspectedPoint ? getCategoryStyles(inspectedPoint.category) : null;

  return (
    <div className="space-y-4">
      {/* Page Title & Timestamp */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/5 pb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <Waves className="w-5 h-5 text-[#00C2D1]" />
              Live Ocean Monitor
            </h1>
            <Badge variant="cyan" dot>
              Geospatial Workspace
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            High-resolution satellite ocean temperature analysis, anomaly grids, and point-level telemetry
          </p>
        </div>

        {/* Observation Timestamp Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0B2239] border border-white/10 text-xs text-slate-300">
          <Clock className="w-3.5 h-3.5 text-[#39D5C8]" />
          <span>Latest Swath: <strong>2026-10-18T18:00Z</strong></span>
          <span className="text-[10px] text-cyan-400 font-mono">(NOAA OISST v2.1)</span>
        </div>
      </div>

      {/* Region Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-slate-400 font-medium shrink-0 flex items-center gap-1">
          <Compass className="w-3.5 h-3.5 text-cyan-400" /> Focus Basin:
        </span>
        {OCEAN_REGIONS.map(reg => (
          <button
            key={reg.id}
            type="button"
            onClick={() => setSelectedRegionId(reg.id)}
            className={`px-3 py-1 rounded-xl border transition-all shrink-0 ${
              selectedRegion.id === reg.id
                ? 'bg-[#00C2D1] text-navy-950 font-bold border-[#00C2D1] shadow-sm shadow-cyan-900/40'
                : 'bg-[#0B2239]/80 text-slate-300 border-white/10 hover:border-cyan-500/30'
            }`}
          >
            {reg.name}
          </button>
        ))}
      </div>

      {/* Main Map Workspace with Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Geospatial Map Canvas */}
        <div className="lg:col-span-3 space-y-3">
          <DynamicOceanMap
            region={selectedRegion}
            events={events}
            height="620px"
            onPointSelected={setInspectedPoint}
            showInspector={false} // Shown on side panel instead
          />

          {/* Time Scrubber / Playback Control Bar */}
          <Card className="p-4 bg-[#0B2239]/90 border-white/10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Playback buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setScrubberDayIndex(prev => Math.max(0, prev - 1))}
                  className="p-1.5 rounded-lg bg-[#071521] border border-white/10 text-slate-300 hover:text-white"
                  title="Step backward 1 day"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-3 py-1.5 rounded-lg bg-[#00C2D1] text-navy-950 font-bold flex items-center gap-1.5 hover:bg-[#39D5C8] transition-colors"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Play Animation</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setScrubberDayIndex(prev => Math.min(29, prev + 1))}
                  className="p-1.5 rounded-lg bg-[#071521] border border-white/10 text-slate-300 hover:text-white"
                  title="Step forward 1 day"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Date slider */}
              <div className="flex-1 w-full flex items-center gap-3">
                <span className="text-[11px] text-slate-400 font-mono shrink-0">
                  Day -{29 - scrubberDayIndex}
                </span>

                <input
                  type="range"
                  min="0"
                  max="29"
                  value={scrubberDayIndex}
                  onChange={e => setScrubberDayIndex(Number(e.target.value))}
                  className="w-full accent-[#00C2D1] bg-[#071521] rounded-lg h-2 cursor-pointer"
                />

                <span className="text-xs font-bold text-cyan-300 font-mono shrink-0 bg-[#071521] px-2.5 py-1 rounded-lg border border-white/10">
                  {scrubbedDateStr}
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Selected Point Telemetry Sidebar */}
        <div className="space-y-4">
          <Card className="p-4 border-cyan-500/20">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-3">
              <div className="w-8 h-8 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-[#00C2D1]">
                <Navigation className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  Ocean Station Telemetry
                </h3>
                <span className="text-[11px] text-cyan-400 font-mono">
                  {inspectedPoint ? formatCoordinates(inspectedPoint.lat, inspectedPoint.lon) : 'Select a point on map'}
                </span>
              </div>
            </div>

            {inspectedPoint ? (
              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
                    <span className="text-[10px] text-slate-400 block mb-0.5">Observed SST</span>
                    <span className="text-lg font-bold text-white">{formatTemp(inspectedPoint.sst)}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      Clim: {formatTemp(inspectedPoint.climatology)}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
                    <span className="text-[10px] text-slate-400 block mb-0.5">SST Anomaly</span>
                    <span className="text-lg font-bold text-[#FF795B]">
                      {formatAnomaly(inspectedPoint.anomaly)}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      90th: {formatTemp(inspectedPoint.threshold90)}
                    </span>
                  </div>
                </div>

                {/* Heatwave Status Pill */}
                <div className="p-2.5 rounded-xl bg-[#123B56]/40 border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Thermal Classification</span>
                    <span className="font-semibold text-slate-100">{inspectedPoint.mhwStatus}</span>
                  </div>
                  {styles && (
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${styles.badgeClass}`}>
                      {styles.label}
                    </span>
                  )}
                </div>

                {/* Physical Oceanographic Metadata */}
                <div className="space-y-1.5 p-3 rounded-xl bg-[#071521] border border-white/5">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Bathymetry Depth:</span>
                    <span className="font-semibold text-slate-200">{inspectedPoint.depthMeters} m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Distance to Coast:</span>
                    <span className="font-semibold text-slate-200">{inspectedPoint.distanceToCoastKm} km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Nearest Coral Reef:</span>
                    <span className="font-semibold text-[#39D5C8]">{inspectedPoint.nearestReefDistanceKm} km</span>
                  </div>
                </div>

                {/* 30-Day Trend Sparkline */}
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                    <span>30-Day SST Anomaly History</span>
                    <span className="text-cyan-400 font-mono">Past 30d</span>
                  </div>
                  <div className="h-14 flex items-end gap-1 bg-[#071521] p-1.5 rounded-xl border border-white/5">
                    {inspectedPoint.sparkline.map((pt, i) => {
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

                <div className="text-[10px] text-slate-400 text-center pt-1 border-t border-white/5">
                  Click any ocean coordinate on the map to inspect live satellite telemetry
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 text-xs">
                Click any coordinate on the ocean basin map to inspect localized SST telemetry.
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
