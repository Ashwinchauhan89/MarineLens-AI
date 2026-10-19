'use client';

import React, { useState, useEffect } from 'react';
import { marineService } from '@/services/marine-service';
import { DataSourceItem } from '@/types/marine';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import {
  Database,
  ExternalLink,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Search,
  BookOpen,
  Layers,
  Globe2,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export default function DataSourcesPage() {
  const [sources, setSources] = useState<DataSourceItem[]>([]);
  const [filterQuery, setFilterQuery] = useState('');

  useEffect(() => {
    marineService.getDataSources().then(setSources);
  }, []);

  const filteredSources = sources.filter(
    s =>
      s.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      s.provider.toLowerCase().includes(filterQuery.toLowerCase()) ||
      s.variable.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/5 pb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-[#00C2D1]" />
              Oceanographic Data Sources & Catalogs
            </h1>
            <Badge variant="cyan" dot>
              Open Science Provenance
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Transparent catalog of satellite remote sensing, atmospheric reanalysis, and ecological stress feeds
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Filter data sources..."
            value={filterQuery}
            onChange={e => setFilterQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#0B2239] border border-white/10 text-xs text-slate-200 placeholder-slate-500 outline-none focus:border-cyan-500/40"
          />
        </div>
      </div>

      {/* Sources Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredSources.map(source => (
          <Card key={source.id} className="p-5 sm:p-6 border-white/10 hover:border-cyan-500/30 transition-all">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                {/* Title & Status */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-base font-bold text-white tracking-tight">
                    {source.name}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {source.status}
                  </span>
                  <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-500/20">
                    Latency: ~{source.latencyHours}h
                  </span>
                </div>

                {/* Provider */}
                <span className="text-xs text-slate-300 block font-medium">
                  {source.provider}
                </span>

                {/* Variable */}
                <p className="text-xs text-slate-300 leading-relaxed pt-1">
                  <strong>Variables:</strong> {source.variable}
                </p>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
                    <span className="text-[10px] text-slate-400 block mb-0.5">Spatial Resolution</span>
                    <span className="font-semibold text-slate-200 font-mono text-[11px]">{source.spatialResolution}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
                    <span className="text-[10px] text-slate-400 block mb-0.5">Temporal Resolution</span>
                    <span className="font-semibold text-slate-200 font-mono text-[11px]">{source.temporalResolution}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
                    <span className="text-[10px] text-slate-400 block mb-0.5">Date Coverage</span>
                    <span className="font-semibold text-slate-200 text-[11px]">{source.dateCoverage}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
                    <span className="text-[10px] text-slate-400 block mb-0.5">Access Protocol</span>
                    <span className="font-semibold text-cyan-300 text-[11px]">{source.accessMethod}</span>
                  </div>
                </div>

                {/* Citation block */}
                <div className="p-3 rounded-xl bg-[#071521]/60 border border-white/5 text-[11px] text-slate-400 flex items-start gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="italic leading-snug">{source.citation}</span>
                </div>
              </div>

              {/* External Link Action */}
              <div className="lg:self-center shrink-0">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#123B56] hover:bg-[#1a496b] border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition-colors shadow-sm"
                >
                  <span>Portal Link</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
