'use client';

import React, { useState, useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Circle,
  Popup,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import { RegionInfo, MhwEvent, PointInspectionData } from '@/types/marine';
import { MapLegend } from './MapLegend';
import { PointInspector } from './PointInspector';
import { formatCoordinates, formatTemp, formatAnomaly, getCategoryStyles } from '@/lib/formatters';
import { Layers, RotateCcw, AlertTriangle, ShieldCheck } from 'lucide-react';
import { marineService } from '@/services/marine-service';

interface OceanMapProps {
  region: RegionInfo;
  events?: MhwEvent[];
  height?: string;
  onPointSelected?: (data: PointInspectionData) => void;
  showInspector?: boolean;
}

// Controller to smoothly pan/zoom when region changes
function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.2 });
  }, [center, zoom, map]);
  return null;
}

// Map event listener for clicking coordinates
function MapClickInspector({ onPointClick }: { onPointClick: (lat: number, lon: number) => void }) {
  useMapEvents({
    click(e) {
      onPointClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

// Synthetic gridded observation points across northern Indian Ocean for geospatial realism
const GRIDDED_OBSERVATIONS = [
  // Arabian Sea
  { lat: 18.0, lon: 64.0, sst: 30.4, anomaly: 2.8, cat: 'Severe' },
  { lat: 16.5, lon: 66.0, sst: 30.1, anomaly: 2.4, cat: 'Severe' },
  { lat: 19.5, lon: 62.5, sst: 29.8, anomaly: 2.1, cat: 'Strong' },
  { lat: 14.0, lon: 68.0, sst: 29.5, anomaly: 1.6, cat: 'Moderate' },
  { lat: 12.0, lon: 65.0, sst: 29.2, anomaly: 1.2, cat: 'Moderate' },
  { lat: 21.0, lon: 67.0, sst: 29.9, anomaly: 1.9, cat: 'Strong' },
  { lat: 15.0, lon: 60.0, sst: 28.9, anomaly: 0.8, cat: null },
  { lat: 10.0, lon: 58.0, sst: 28.5, anomaly: 0.5, cat: null },
  // Bay of Bengal
  { lat: 14.5, lon: 86.0, sst: 30.2, anomaly: 2.2, cat: 'Strong' },
  { lat: 16.0, lon: 88.5, sst: 29.9, anomaly: 1.9, cat: 'Strong' },
  { lat: 12.5, lon: 84.0, sst: 29.6, anomaly: 1.5, cat: 'Moderate' },
  { lat: 18.0, lon: 89.0, sst: 29.8, anomaly: 1.7, cat: 'Moderate' },
  { lat: 19.5, lon: 91.0, sst: 29.4, anomaly: 1.3, cat: 'Moderate' },
  { lat: 10.0, lon: 88.0, sst: 29.1, anomaly: 0.9, cat: null },
  { lat: 8.0, lon: 85.0, sst: 28.8, anomaly: 0.6, cat: null },
  // Lakshadweep & Maldives
  { lat: 10.8, lon: 72.8, sst: 30.0, anomaly: 1.95, cat: 'Strong' },
  { lat: 8.5, lon: 73.0, sst: 29.6, anomaly: 1.4, cat: 'Moderate' },
  { lat: 4.0, lon: 73.5, sst: 29.2, anomaly: 0.8, cat: null },
  // Andaman & Nicobar
  { lat: 11.5, lon: 93.5, sst: 29.7, anomaly: 1.6, cat: 'Moderate' },
  { lat: 9.0, lon: 93.0, sst: 29.3, anomaly: 1.1, cat: 'Moderate' },
  // Equatorial
  { lat: 1.5, lon: 78.0, sst: 29.4, anomaly: 1.5, cat: 'Moderate' },
  { lat: -2.0, lon: 75.0, sst: 28.9, anomaly: 0.7, cat: null },
];

// Sensitive Coral Reef Monitoring Sites (NOAA CRW Alert Watch)
const CORAL_REEF_SITES = [
  { name: 'Lakshadweep Atolls', lat: 10.56, lon: 72.64, alert: 'Bleaching Watch / Alert 1', dhw: 4.8 },
  { name: 'Gulf of Mannar', lat: 9.20, lon: 79.15, alert: 'Thermal Stress Watch', dhw: 3.2 },
  { name: 'Andaman Archipelago', lat: 11.62, lon: 92.72, alert: 'Bleaching Watch', dhw: 3.8 },
  { name: 'Palk Bay Reefs', lat: 9.55, lon: 79.30, alert: 'Bleaching Watch', dhw: 3.4 },
];

export function OceanMap({
  region,
  events = [],
  height = '580px',
  onPointSelected,
  showInspector = true,
}: OceanMapProps) {
  const [activeLayer, setActiveLayer] = useState<'anomaly' | 'sst' | 'mhw'>('anomaly');
  const [showFootprints, setShowFootprints] = useState(true);
  const [showCoralAlerts, setShowCoralAlerts] = useState(true);
  const [selectedPoint, setSelectedPoint] = useState<PointInspectionData | null>(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  // Initialize with a default point inspection
  useEffect(() => {
    marineService.inspectPoint(region.center[0], region.center[1]).then(data => {
      setSelectedPoint(data);
      if (onPointSelected) onPointSelected(data);
    });
  }, [region, onPointSelected]);

  const handlePointClick = async (lat: number, lon: number) => {
    const data = await marineService.inspectPoint(lat, lon);
    setSelectedPoint(data);
    setInspectorOpen(true);
    if (onPointSelected) onPointSelected(data);
  };

  const getAnomalyColor = (val: number) => {
    if (val >= 2.5) return '#DC2626'; // Red
    if (val >= 2.0) return '#FF795B'; // Coral
    if (val >= 1.5) return '#FB923C'; // Orange
    if (val >= 1.0) return '#FACC15'; // Yellow
    if (val >= 0.5) return '#39D5C8'; // Teal
    return '#0EA5E9'; // Sky Blue
  };

  const getSstColor = (val: number) => {
    if (val >= 30.5) return '#DC2626';
    if (val >= 30.0) return '#FF795B';
    if (val >= 29.5) return '#FB923C';
    if (val >= 29.0) return '#FACC15';
    if (val >= 28.0) return '#39D5C8';
    return '#0284c7';
  };

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#071521]" style={{ height }}>
      {/* Top Map Layer Control Bar */}
      <div className="absolute top-4 right-4 z-[400] flex flex-wrap items-center gap-2 bg-[#0B2239]/90 backdrop-blur-md border border-white/10 rounded-xl p-2 shadow-xl text-xs text-slate-200 pointer-events-auto">
        <div className="flex items-center gap-1 bg-[#071521] p-1 rounded-lg border border-white/5">
          <button
            type="button"
            onClick={() => setActiveLayer('anomaly')}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
              activeLayer === 'anomaly'
                ? 'bg-[#00C2D1] text-navy-950 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            SST Anomaly
          </button>
          <button
            type="button"
            onClick={() => setActiveLayer('sst')}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
              activeLayer === 'sst'
                ? 'bg-[#00C2D1] text-navy-950 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            SST Field
          </button>
          <button
            type="button"
            onClick={() => setActiveLayer('mhw')}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
              activeLayer === 'mhw'
                ? 'bg-[#00C2D1] text-navy-950 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            MHW Events
          </button>
        </div>

        <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />

        <label className="flex items-center gap-1.5 cursor-pointer text-[11px] text-slate-300 select-none">
          <input
            type="checkbox"
            checked={showFootprints}
            onChange={e => setShowFootprints(e.target.checked)}
            className="rounded bg-navy-950 border-white/20 text-[#00C2D1] focus:ring-0"
          />
          Footprints
        </label>

        <label className="flex items-center gap-1.5 cursor-pointer text-[11px] text-slate-300 select-none">
          <input
            type="checkbox"
            checked={showCoralAlerts}
            onChange={e => setShowCoralAlerts(e.target.checked)}
            className="rounded bg-navy-950 border-white/20 text-[#39D5C8] focus:ring-0"
          />
          Coral Reefs
        </label>
      </div>

      {/* Floating Point Inspector */}
      {showInspector && inspectorOpen && selectedPoint && (
        <PointInspector
          data={selectedPoint}
          onClose={() => setInspectorOpen(false)}
        />
      )}

      {/* Map Legend */}
      <MapLegend layer={activeLayer} />

      {/* Real-time Satellite Swath Badge */}
      <div className="absolute bottom-4 left-4 z-[400] bg-[#0B2239]/85 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2 text-[11px] text-slate-300 pointer-events-auto flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#00C2D1] animate-ping" />
        <span>NOAA OISST v2.1 0.25° Daily Analysis</span>
        <span className="text-slate-500">|</span>
        <span className="text-slate-400 font-mono">2026-10-18T18:00Z</span>
      </div>

      {/* Leaflet Map Container */}
      <MapContainer
        center={region.center}
        zoom={region.zoom}
        minZoom={4}
        maxZoom={12}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <MapController center={region.center} zoom={region.zoom} />
        <MapClickInspector onPointClick={handlePointClick} />

        {/* Dark Ocean Basemap Tiles */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          subdomains="abcd"
          maxZoom={19}
        />

        {/* Gridded Observation Thermal Points */}
        {GRIDDED_OBSERVATIONS.map((pt, idx) => {
          const color = activeLayer === 'sst' ? getSstColor(pt.sst) : getAnomalyColor(pt.anomaly);
          const isInspected = selectedPoint && Math.abs(selectedPoint.lat - pt.lat) < 0.2 && Math.abs(selectedPoint.lon - pt.lon) < 0.2;

          return (
            <CircleMarker
              key={`grid-${idx}`}
              center={[pt.lat, pt.lon]}
              radius={isInspected ? 11 : 7}
              pathOptions={{
                color: isInspected ? '#00C2D1' : color,
                fillColor: color,
                fillOpacity: 0.75,
                weight: isInspected ? 3 : 1.5,
              }}
              eventHandlers={{
                click: () => handlePointClick(pt.lat, pt.lon),
              }}
            >
              <Popup>
                <div className="text-xs space-y-1 p-1">
                  <div className="font-bold text-white border-b border-white/10 pb-1">
                    {formatCoordinates(pt.lat, pt.lon)}
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">SST:</span>
                    <span className="font-semibold text-white">{formatTemp(pt.sst)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Anomaly:</span>
                    <span className="font-semibold text-[#FF795B]">{formatAnomaly(pt.anomaly)}</span>
                  </div>
                  {pt.cat && (
                    <div className="flex justify-between gap-4 pt-1">
                      <span className="text-slate-400">Category:</span>
                      <span className="text-amber-400 font-medium">{pt.cat}</span>
                    </div>
                  )}
                  <div className="text-[10px] text-cyan-400 pt-1 border-t border-white/10 text-center">
                    Click to inspect full station telemetry
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}

        {/* Marine Heatwave Event Footprints */}
        {showFootprints &&
          events.map(ev => {
            const styles = getCategoryStyles(ev.category);
            return (
              <React.Fragment key={ev.id}>
                {/* Event Spatial Footprint Circle */}
                <Circle
                  center={[ev.centerLat, ev.centerLon]}
                  radius={ev.footprintRadiusKm * 1000}
                  pathOptions={{
                    color: styles.hexColor,
                    fillColor: styles.hexColor,
                    fillOpacity: 0.15,
                    weight: 2,
                    dashArray: ev.isOngoing ? '4, 4' : undefined,
                  }}
                  eventHandlers={{
                    click: () => handlePointClick(ev.centerLat, ev.centerLon),
                  }}
                />

                {/* Event Epicenter Marker */}
                <CircleMarker
                  center={[ev.centerLat, ev.centerLon]}
                  radius={12}
                  pathOptions={{
                    color: styles.hexColor,
                    fillColor: '#071521',
                    fillOpacity: 0.9,
                    weight: 2.5,
                  }}
                  eventHandlers={{
                    click: () => handlePointClick(ev.centerLat, ev.centerLon),
                  }}
                >
                  <Popup>
                    <div className="text-xs space-y-1.5 p-1">
                      <div className="flex items-center gap-1.5 font-bold text-white border-b border-white/10 pb-1">
                        <span className={`w-2 h-2 rounded-full ${styles.dotColor}`} />
                        <span>{ev.name}</span>
                      </div>
                      <div className="text-slate-300 font-mono text-[11px]">{ev.id}</div>
                      <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                        <div>
                          <span className="text-slate-400 block">Max Intensity</span>
                          <span className="font-bold text-[#FF795B]">+{ev.maxIntensity}°C</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Duration</span>
                          <span className="font-semibold text-white">{ev.durationDays} Days</span>
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-300 leading-snug pt-1">
                        {ev.description}
                      </div>
                      <div className="pt-1.5 border-t border-white/10 flex justify-between items-center text-[10px]">
                        <span className="text-cyan-400">{ev.isOngoing ? '● Active Ongoing' : 'Resolved'}</span>
                        <span className="text-slate-400">{ev.region}</span>
                      </div>
                    </div>
                  </Popup>
                </CircleMarker>
              </React.Fragment>
            );
          })}

        {/* Sensitive Coral Reef Sites */}
        {showCoralAlerts &&
          CORAL_REEF_SITES.map((reef, idx) => (
            <CircleMarker
              key={`reef-${idx}`}
              center={[reef.lat, reef.lon]}
              radius={8}
              pathOptions={{
                color: '#39D5C8',
                fillColor: '#042f2e',
                fillOpacity: 0.9,
                weight: 2,
              }}
              eventHandlers={{
                click: () => handlePointClick(reef.lat, reef.lon),
              }}
            >
              <Popup>
                <div className="text-xs space-y-1 p-1">
                  <div className="font-bold text-[#39D5C8] border-b border-white/10 pb-1">
                    {reef.name}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Coral Thermal Status: <strong className="text-amber-400">{reef.alert}</strong>
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Degree Heating Weeks: <strong>{reef.dhw} °C-weeks</strong>
                  </div>
                  <div className="text-[10px] text-slate-400 pt-1">
                    NOAA Coral Reef Watch 5km Alert
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}

        {/* Selected Coordinate Focus Halo */}
        {selectedPoint && (
          <CircleMarker
            center={[selectedPoint.lat, selectedPoint.lon]}
            radius={16}
            pathOptions={{
              color: '#00C2D1',
              fillColor: 'transparent',
              weight: 2,
              dashArray: '2, 4',
            }}
          />
        )}
      </MapContainer>
    </div>
  );
}
