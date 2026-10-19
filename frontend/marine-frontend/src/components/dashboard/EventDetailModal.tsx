'use client';

import React from 'react';
import { MhwEvent } from '@/types/marine';
import { Modal } from '@/components/ui/Modal';
import { formatDate, formatTemp, formatCoordinates, getCategoryStyles } from '@/lib/formatters';
import { Flame, Calendar, Clock, MapPin, Waves, ShieldAlert, Download, Layers } from 'lucide-react';
import { downloadCsv } from '@/lib/export-csv';

interface EventDetailModalProps {
  event: MhwEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

export function EventDetailModal({ event, isOpen, onClose }: EventDetailModalProps) {
  if (!event) return null;

  const styles = getCategoryStyles(event.category);

  const handleExportSingle = () => {
    downloadCsv(
      `${event.id}_diagnostic.csv`,
      ['Event ID', 'Event Name', 'Region', 'Start Date', 'End Date', 'Duration Days', 'Mean Intensity (°C)', 'Max Intensity (°C)', 'Cumulative Intensity (°C*days)', 'Category', 'Center Lat', 'Center Lon', 'Area (km2)'],
      [[
        event.id,
        event.name,
        event.region,
        event.startDate,
        event.endDate || 'Ongoing',
        event.durationDays,
        event.meanIntensity,
        event.maxIntensity,
        event.cumulativeIntensity,
        event.category,
        event.centerLat,
        event.centerLon,
        event.affectedAreaKm2,
      ]]
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${styles.dotColor}`} />
          <span>{event.name}</span>
        </div>
      }
      subtitle={`Scientific Event Diagnostic • ${event.id} • ${event.region}`}
      maxWidth="2xl"
    >
      <div className="space-y-4 text-xs text-slate-200">
        {/* Status banner */}
        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[#071521] border border-white/10">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${styles.badgeClass}`}>
              {styles.label}
            </span>
            <span className="text-slate-400">({event.categoryMultiplier}× Climatological 90th %ile Threshold)</span>
          </div>

          <span className="font-mono text-[11px] text-cyan-400">
            {event.isOngoing ? '● ACTIVE ONGOING EVENT' : 'RESOLVED HISTORICAL'}
          </span>
        </div>

        {/* 4 Primary Diagnostic Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
              <Flame className="w-3.5 h-3.5 text-[#FF795B]" />
              <span>Max Intensity</span>
            </div>
            <span className="text-lg font-bold text-[#FF795B]">+{event.maxIntensity}°C</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">above 1991–2020 mean</span>
          </div>

          <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
              <Clock className="w-3.5 h-3.5 text-[#00C2D1]" />
              <span>Duration</span>
            </div>
            <span className="text-lg font-bold text-white">{event.durationDays} Days</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">Consecutive threshold exceed</span>
          </div>

          <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
              <Waves className="w-3.5 h-3.5 text-[#39D5C8]" />
              <span>Mean Intensity</span>
            </div>
            <span className="text-lg font-bold text-cyan-300">+{event.meanIntensity}°C</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">Daily event average</span>
          </div>

          <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span>Cumulative Heat</span>
            </div>
            <span className="text-lg font-bold text-amber-300">{event.cumulativeIntensity}</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">°C·days thermal load</span>
          </div>
        </div>

        {/* Temporal & Spatial Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#123B56]/30 border border-white/10">
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#00C2D1]" />
              <span>Temporal Window</span>
            </div>
            <div className="text-slate-300">
              Start Date: <strong className="text-white">{formatDate(event.startDate)}</strong>
            </div>
            <div className="text-slate-300">
              End Date: <strong className="text-white">{event.endDate ? formatDate(event.endDate) : 'Active / Ongoing'}</strong>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#39D5C8]" />
              <span>Spatial Geographic Envelope</span>
            </div>
            <div className="text-slate-300 font-mono text-[11px]">
              Center: {formatCoordinates(event.centerLat, event.centerLon)}
            </div>
            <div className="text-slate-300">
              Footprint Radius: <strong>{event.footprintRadiusKm} km</strong> (~{event.affectedAreaKm2.toLocaleString()} km²)
            </div>
          </div>
        </div>

        {/* Physical Oceanographic Description */}
        {event.description && (
          <div className="p-3.5 rounded-xl bg-[#071521] border border-white/5 space-y-1">
            <span className="text-[11px] font-semibold text-slate-300">Oceanographic Mechanism & Atmospheric Forcing</span>
            <p className="text-slate-300 leading-relaxed text-[11px]">{event.description}</p>
          </div>
        )}

        {/* Vulnerable Reef Ecosystems */}
        {event.impactedReefs && event.impactedReefs.length > 0 && (
          <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/20 space-y-1.5">
            <div className="flex items-center gap-1.5 text-amber-300 font-semibold text-[11px]">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span>Vulnerable Ecological Features</span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {event.impactedReefs.map((reef, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded-md bg-[#071521] border border-amber-500/30 text-amber-200 text-[10px]">
                  {reef}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="pt-2 flex items-center justify-between border-t border-white/10">
          <button
            type="button"
            onClick={handleExportSingle}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/10 bg-[#071521] hover:border-cyan-500/40 text-slate-200 text-xs transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[#00C2D1]" />
            <span>Export Event CSV</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#00C2D1] text-navy-950 font-semibold text-xs hover:bg-[#39D5C8] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
