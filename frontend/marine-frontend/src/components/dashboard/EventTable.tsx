'use client';

import React, { useState, useMemo } from 'react';
import { MhwEvent } from '@/types/marine';
import { formatDate, getCategoryStyles } from '@/lib/formatters';
import { downloadCsv } from '@/lib/export-csv';
import { EventDetailModal } from './EventDetailModal';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import {
  Flame,
  Search,
  Download,
  ArrowUpDown,
  Filter,
  Eye,
  ExternalLink,
} from 'lucide-react';

interface EventTableProps {
  events: MhwEvent[];
  title?: string;
  subtitle?: string;
}

type SortField = 'id' | 'region' | 'startDate' | 'durationDays' | 'meanIntensity' | 'maxIntensity';

export function EventTable({
  events,
  title = 'Cataloged Marine Heatwave Events',
  subtitle = 'Detected events satisfying Hobday et al. (2016) criteria (≥90th %ile threshold for ≥5 consecutive days)',
}: EventTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'ongoing' | 'resolved'>('all');
  const [sortField, setSortField] = useState<SortField>('startDate');
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<MhwEvent | null>(null);

  const filteredAndSortedEvents = useMemo(() => {
    return events
      .filter(ev => {
        const matchesSearch =
          ev.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ev.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ev.region.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory =
          categoryFilter === 'all' || ev.category.toLowerCase() === categoryFilter.toLowerCase();
        const matchesStatus =
          statusFilter === 'all' ||
          (statusFilter === 'ongoing' ? ev.isOngoing : !ev.isOngoing);

        return matchesSearch && matchesCategory && matchesStatus;
      })
      .sort((a, b) => {
        const valA = a[sortField];
        const valB = b[sortField];

        if (typeof valA === 'string') {
          return sortAsc
            ? (valA as string).localeCompare(valB as string)
            : (valB as string).localeCompare(valA as string);
        }
        return sortAsc
          ? (valA as number) - (valB as number)
          : (valB as number) - (valA as number);
      });
  }, [events, searchTerm, categoryFilter, statusFilter, sortField, sortAsc]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const handleExportCsv = () => {
    downloadCsv(
      `marinelens_mhw_events_${new Date().toISOString().split('T')[0]}.csv`,
      [
        'Event ID',
        'Name',
        'Region',
        'Start Date',
        'End Date',
        'Status',
        'Duration (Days)',
        'Mean Intensity (°C)',
        'Max Intensity (°C)',
        'Cumulative Intensity (°C*days)',
        'Category',
        'Center Lat',
        'Center Lon',
        'Area (km2)',
      ],
      filteredAndSortedEvents.map(ev => [
        ev.id,
        ev.name,
        ev.region,
        ev.startDate,
        ev.endDate || 'Ongoing',
        ev.isOngoing ? 'Ongoing' : 'Resolved',
        ev.durationDays,
        ev.meanIntensity,
        ev.maxIntensity,
        ev.cumulativeIntensity,
        ev.category,
        ev.centerLat,
        ev.centerLon,
        ev.affectedAreaKm2,
      ])
    );
  };

  return (
    <>
      <Card className="w-full">
        <CardHeader className="flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>
            <CardTitle className="text-base font-semibold text-slate-100 flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#FF795B]" />
              {title}
            </CardTitle>
            <CardDescription>{subtitle}</CardDescription>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {/* Search input */}
            <div className="relative flex-1 md:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search events, regions..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#071521] border border-white/10 text-xs text-slate-200 placeholder-slate-500 outline-none focus:border-cyan-500/40"
              />
            </div>

            {/* Category filter */}
            <select
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl bg-[#071521] border border-white/10 text-xs text-slate-300 outline-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="moderate">Moderate</option>
              <option value="strong">Strong</option>
              <option value="severe">Severe</option>
              <option value="extreme">Extreme</option>
            </select>

            {/* Export button */}
            <button
              type="button"
              onClick={handleExportCsv}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#123B56]/50 hover:bg-[#123B56] border border-cyan-500/30 text-cyan-300 text-xs font-medium transition-colors shrink-0"
              title="Export filtered records to CSV"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 border-collapse">
              <thead>
                <tr className="bg-[#071521]/70 border-b border-white/10 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  <th
                    className="p-3.5 pl-5 cursor-pointer hover:text-white"
                    onClick={() => handleSort('id')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Event ID</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th
                    className="p-3.5 cursor-pointer hover:text-white"
                    onClick={() => handleSort('region')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Region</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th
                    className="p-3.5 cursor-pointer hover:text-white"
                    onClick={() => handleSort('startDate')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Timeline</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th
                    className="p-3.5 cursor-pointer hover:text-white text-right"
                    onClick={() => handleSort('durationDays')}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <span>Duration</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th
                    className="p-3.5 cursor-pointer hover:text-white text-right"
                    onClick={() => handleSort('meanIntensity')}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <span>Mean</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th
                    className="p-3.5 cursor-pointer hover:text-white text-right"
                    onClick={() => handleSort('maxIntensity')}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <span>Peak</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5 pr-5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredAndSortedEvents.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-slate-500">
                      No marine heatwave events match the selected criteria.
                    </td>
                  </tr>
                ) : (
                  filteredAndSortedEvents.map(ev => {
                    const styles = getCategoryStyles(ev.category);
                    return (
                      <tr
                        key={ev.id}
                        onClick={() => setSelectedEvent(ev)}
                        className="hover:bg-[#123B56]/30 transition-colors cursor-pointer group"
                      >
                        <td className="p-3.5 pl-5 font-mono font-medium text-cyan-400">
                          {ev.id}
                        </td>
                        <td className="p-3.5">
                          <span className="font-semibold text-slate-200 block">{ev.name}</span>
                          <span className="text-[11px] text-slate-400">{ev.region}</span>
                        </td>
                        <td className="p-3.5 whitespace-nowrap">
                          <span className="block text-slate-200">{formatDate(ev.startDate)}</span>
                          <span className="text-[10px] text-slate-400">
                            {ev.isOngoing ? (
                              <span className="text-cyan-400 font-bold">● Active</span>
                            ) : (
                              formatDate(ev.endDate)
                            )}
                          </span>
                        </td>
                        <td className="p-3.5 text-right font-medium text-white">
                          {ev.durationDays} days
                        </td>
                        <td className="p-3.5 text-right text-cyan-300 font-mono">
                          +{ev.meanIntensity}°C
                        </td>
                        <td className="p-3.5 text-right font-bold text-[#FF795B] font-mono">
                          +{ev.maxIntensity}°C
                        </td>
                        <td className="p-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${styles.badgeClass}`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${styles.dotColor}`} />
                            {ev.category}
                          </span>
                        </td>
                        <td className="p-3.5 pr-5 text-right">
                          <button
                            type="button"
                            onClick={e => {
                              e.stopPropagation();
                              setSelectedEvent(ev);
                            }}
                            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                            title="Inspect event details"
                          >
                            <Eye className="w-4 h-4 text-cyan-400" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Event Details Modal */}
      <EventDetailModal
        event={selectedEvent}
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
      />
    </>
  );
}
