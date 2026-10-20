'use client';

import React from 'react';
import Link from 'next/link';
import { WaveDecoration } from './WaveDecoration';
import {
  Thermometer,
  Eye,
  Waves,
  BrainCircuit,
  Activity,
  ArrowRight,
  ShieldCheck,
  Compass,
} from 'lucide-react';

export function LiveOceanWidget() {
  return (
    <section id="live-ocean" className="py-20 bg-[#041627] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="rounded-3xl bg-gradient-to-r from-[#071b2d] via-[#092842] to-[#071b2d] border border-cyan-500/40 p-8 sm:p-12 shadow-2xl">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-300">
                  Live Satellite Telemetry • MarineLens AI Integration
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Cabo San Lucas &amp; Sea of Cortez Conditions
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Real-time oceanographic observations verified by NOAA OISST v2.1 and MarineLens AI deep learning models.
              </p>
            </div>

            <Link
              href="/overview"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#00C2D1] to-[#0284c7] hover:from-[#39d5c8] hover:to-[#0284c7] text-[#071521] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 shrink-0 transition-all cursor-pointer"
            >
              <BrainCircuit className="w-4 h-4 text-[#071521]" />
              <span>Launch Full Diagnostic Suite</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Telemetry Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
            {/* Metric 1 */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-[11px] font-mono uppercase">Sea Surface Temp</span>
                <Thermometer className="w-4 h-4 text-[#00C2D1]" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white">24.5°C</div>
              <div className="text-[11px] text-emerald-400 font-medium mt-1">
                +0.3°C vs 30-Yr Climatology
              </div>
            </div>

            {/* Metric 2 */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-[11px] font-mono uppercase">Water Clarity</span>
                <Eye className="w-4 h-4 text-cyan-300" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white">25m+</div>
              <div className="text-[11px] text-cyan-300 font-medium mt-1">
                Pelagic Deep Blue Clarity
              </div>
            </div>

            {/* Metric 3 */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-[11px] font-mono uppercase">Pacific Swell</span>
                <Waves className="w-4 h-4 text-sky-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white">1.1m @ 13s</div>
              <div className="text-[11px] text-slate-300 font-medium mt-1">
                Calm Ocean Safari State
              </div>
            </div>

            {/* Metric 4 */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-[11px] font-mono uppercase">Thermal Stress</span>
                <Activity className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-400">Normal</div>
              <div className="text-[11px] text-slate-300 font-medium mt-1">
                Optimal Coral &amp; Pelagic Health
              </div>
            </div>
          </div>

          {/* Quick link bar */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>
                Verified scientific sensor feeds from <strong>NOAA AVHRR</strong>, <strong>Copernicus Marine</strong>, and <strong>ERA5</strong>.
              </span>
            </div>

            <div className="flex items-center gap-4">
              <Link href="/monitor" className="text-cyan-300 hover:underline">
                Live Gridded Monitor →
              </Link>
              <Link href="/forecast" className="text-cyan-300 hover:underline">
                AI ConvLSTM Forecast →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
