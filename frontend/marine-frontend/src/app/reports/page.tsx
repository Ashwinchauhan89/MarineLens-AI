'use client';

import React, { useState } from 'react';
import { useRegion } from '@/context/RegionContext';
import { marineService } from '@/services/marine-service';
import { ReportConfig, KpiMetrics, MhwEvent } from '@/types/marine';

interface GeneratedReport {
  reportId: string;
  generatedAt: string;
  summary: string;
  metrics: KpiMetrics;
  events: MhwEvent[];
}
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import {
  FileText,
  Printer,
  Download,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  Compass,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { toast } from 'sonner';
import { downloadCsv } from '@/lib/export-csv';

export default function ReportsPage() {
  const { selectedRegion } = useRegion();

  const [config, setConfig] = useState<ReportConfig>({
    title: 'Marine Heatwave Comprehensive Diagnostic Assessment',
    region: selectedRegion.id,
    dateRange: {
      start: '2026-01-01',
      end: '2026-10-18',
    },
    sections: {
      executiveSummary: true,
      kpiOverview: true,
      activeEvents: true,
      climatologyAnalysis: true,
      forecastOutlook: true,
      ecologicalStress: true,
      dataSourcesAndMethodology: true,
    },
    author: 'Principal Investigator / Marine Remote Sensing Group',
    institution: 'Oceanographic AI Research Initiative',
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedReport, setGeneratedReport] = useState<GeneratedReport | null>(null);

  const handleGenerate = async () => {
    try {
      setIsGenerating(true);
      const res = await marineService.generateReport(config);
      setGeneratedReport(res);
      toast.success('Scientific report assembled and ready for print or export!');
    } catch (err: unknown) {
      toast.error('Failed to generate diagnostic report');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportCsvBundle = async () => {
    const events = await marineService.getEvents(selectedRegion.id);
    downloadCsv(
      `marinelens_${selectedRegion.code}_report_data.csv`,
      ['Event ID', 'Name', 'Region', 'Start Date', 'End Date', 'Duration (Days)', 'Max Intensity (°C)', 'Category'],
      events.map(e => [e.id, e.name, e.region, e.startDate, e.endDate || 'Ongoing', e.durationDays, e.maxIntensity, e.category])
    );
    toast.success('Report CSV data bundle downloaded');
  };

  return (
    <div className="space-y-6">
      {/* Header (hidden during print) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/5 pb-4 no-print">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#00C2D1]" />
              Reports & Scientific Export
            </h1>
            <Badge variant="cyan" dot>
              Publication Ready
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Generate formal diagnostic briefings with data attribution, event inventories, and model limitations
          </p>
        </div>

        {/* Print / Export buttons */}
        {generatedReport && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExportCsvBundle}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0B2239] hover:bg-[#123B56] border border-white/10 text-slate-200 text-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#00C2D1] text-navy-950 font-bold text-xs hover:bg-[#39D5C8] transition-colors shadow-lg shadow-cyan-900/30"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        )}
      </div>

      {/* Configuration Wizard (hidden during print) */}
      <Card className="p-5 border-cyan-500/20 bg-[#0B2239]/90 no-print">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <h3 className="text-sm font-semibold text-white">Report Configuration</h3>
          <span className="text-xs text-cyan-400 font-mono">Basin: {selectedRegion.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs mb-4">
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">Report Title</label>
            <input
              type="text"
              value={config.title}
              onChange={e => setConfig(prev => ({ ...prev, title: e.target.value }))}
              className="w-full p-2.5 rounded-xl bg-[#071521] border border-white/10 text-slate-200 outline-none focus:border-cyan-500/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">Author / Investigator</label>
            <input
              type="text"
              value={config.author}
              onChange={e => setConfig(prev => ({ ...prev, author: e.target.value }))}
              className="w-full p-2.5 rounded-xl bg-[#071521] border border-white/10 text-slate-200 outline-none focus:border-cyan-500/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">Affiliated Institution</label>
            <input
              type="text"
              value={config.institution}
              onChange={e => setConfig(prev => ({ ...prev, institution: e.target.value }))}
              className="w-full p-2.5 rounded-xl bg-[#071521] border border-white/10 text-slate-200 outline-none focus:border-cyan-500/40"
            />
          </div>
        </div>

        {/* Section Checklist */}
        <div className="border-t border-white/10 pt-3 mb-4">
          <span className="text-xs font-semibold text-slate-300 block mb-2">Include Sections:</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {Object.entries({
              executiveSummary: 'Executive Summary',
              kpiOverview: 'Thermal KPI Overview',
              activeEvents: 'Detected MHW Events',
              climatologyAnalysis: '30-Yr Climatology',
              forecastOutlook: 'AI Forecast Outlook',
              ecologicalStress: 'Ecological Co-Stressors',
              dataSourcesAndMethodology: 'Data Attribution & Methods',
            }).map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer select-none text-slate-300">
                <input
                  type="checkbox"
                  checked={config.sections[key as keyof typeof config.sections]}
                  onChange={e =>
                    setConfig(prev => ({
                      ...prev,
                      sections: { ...prev.sections, [key]: e.target.checked },
                    }))
                  }
                  className="rounded bg-navy-950 border-white/20 text-[#00C2D1] focus:ring-0"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          type="button"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#00C2D1] to-[#0EA5E9] text-navy-950 font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-cyan-900/30"
        >
          <Send className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
          <span>{isGenerating ? 'Synthesizing Scientific Briefing...' : 'Assemble & Preview Report'}</span>
        </button>
      </Card>

      {/* Report Document Preview */}
      {generatedReport ? (
        <div className="p-6 sm:p-10 rounded-2xl bg-[#0B2239] border border-white/10 shadow-2xl text-slate-200 space-y-6 print:border-none print:shadow-none print:p-0">
          {/* Document Header */}
          <div className="border-b border-white/15 pb-6">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span className="font-mono text-cyan-400 font-semibold">{generatedReport.reportId}</span>
              <span>Generated: {new Date(generatedReport.generatedAt).toLocaleString()}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {config.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2">
              <span>Investigator: <strong className="text-slate-200">{config.author}</strong></span>
              <span>•</span>
              <span>Institution: <strong className="text-slate-200">{config.institution}</strong></span>
              <span>•</span>
              <span>Focus Basin: <strong className="text-cyan-300">{selectedRegion.name}</strong></span>
            </div>
          </div>

          {/* Section 1: Executive Summary */}
          {config.sections.executiveSummary && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
                1. Executive Diagnostic Summary
              </h3>
              <p className="text-xs leading-relaxed text-slate-300 bg-[#071521] p-4 rounded-xl border border-white/5">
                During the observation period ending 2026-10-18, the {selectedRegion.name} recorded an average daily sea surface temperature of 29.84°C, representing an anomalous thermal deviation of +1.42°C above the 1991–2020 climatological baseline. A total of {generatedReport.events.length} active and recent marine heatwave episodes were confirmed under the Hobday et al. (2016) 90th percentile threshold, with peak anomalous heating reaching +2.85°C in the Central Arabian Sea.
              </p>
            </div>
          )}

          {/* Section 2: Key Metric Indicators */}
          {config.sections.kpiOverview && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
                2. Basin Oceanographic Indicators
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
                  <span className="text-slate-400 block mb-0.5">Mean SST</span>
                  <span className="text-lg font-bold text-white">29.84°C</span>
                  <span className="text-[10px] text-slate-400 block">+1.42°C anomaly</span>
                </div>
                <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
                  <span className="text-slate-400 block mb-0.5">Active Heatwaves</span>
                  <span className="text-lg font-bold text-amber-400">3 Ongoing</span>
                  <span className="text-[10px] text-slate-400 block">1 Severe episode</span>
                </div>
                <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
                  <span className="text-slate-400 block mb-0.5">Max Recorded Peak</span>
                  <span className="text-lg font-bold text-[#FF795B]">+2.85°C</span>
                  <span className="text-[10px] text-slate-400 block">Cat III (Severe)</span>
                </div>
                <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
                  <span className="text-slate-400 block mb-0.5">Spatial Footprint</span>
                  <span className="text-lg font-bold text-cyan-300">142,500 km²</span>
                  <span className="text-[10px] text-slate-400 block">Basin ocean area</span>
                </div>
              </div>
            </div>
          )}

          {/* Section 3: Event Inventory Table */}
          {config.sections.activeEvents && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
                3. Catalog of Detected Marine Heatwave Events
              </h3>
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#071521] text-slate-400 text-[10px] uppercase font-semibold">
                      <th className="p-2.5 pl-4">Event ID</th>
                      <th className="p-2.5">Name</th>
                      <th className="p-2.5">Duration</th>
                      <th className="p-2.5">Max Intensity</th>
                      <th className="p-2.5">Category</th>
                      <th className="p-2.5 pr-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-slate-300 text-[11px]">
                    {generatedReport.events.map((ev: MhwEvent) => (
                      <tr key={ev.id}>
                        <td className="p-2.5 pl-4 font-mono text-cyan-400">{ev.id}</td>
                        <td className="p-2.5 font-medium text-white">{ev.name}</td>
                        <td className="p-2.5">{ev.durationDays} Days</td>
                        <td className="p-2.5 text-[#FF795B] font-bold">+{ev.maxIntensity}°C</td>
                        <td className="p-2.5">{ev.category}</td>
                        <td className="p-2.5 pr-4">{ev.isOngoing ? 'Active' : 'Resolved'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Section 4: Data Sources & Scientific Methodology */}
          {config.sections.dataSourcesAndMethodology && (
            <div className="space-y-2 border-t border-white/10 pt-4 text-xs text-slate-400">
              <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
                4. Data Provenance & Methodology Attribution
              </h3>
              <p className="leading-relaxed">
                Primary sea surface temperature and anomalies are ingested from the NOAA Optimum Interpolation Sea Surface Temperature (OISST) v2.1 (0.25° grid, AVHRR+in-situ). Climatological 90th percentile thresholds are calculated over the 1991–2020 30-year baseline using an 11-day moving window per day of year (Hobday et al., 2016). Experimental AI forecasts are generated with Ocean-ConvLSTM v2.4 and are intended solely for academic research.
              </p>
            </div>
          )}

          {/* Footer Signature Block */}
          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-500">
            <span>MarineLens AI — Scientific Oceanographic Analytics</span>
            <span>Document End • Ref: ML-SCI-2026</span>
          </div>
        </div>
      ) : (
        <Card className="p-12 text-center text-slate-400 text-xs border-dashed border-white/10">
          Configure the sections above and click <strong>&ldquo;Assemble &amp; Preview Report&rdquo;</strong> to generate a diagnostic briefing.
        </Card>
      )}
    </div>
  );
}
