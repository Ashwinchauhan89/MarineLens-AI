'use client';

import React from 'react';
import Link from 'next/link';
import { WaveDecoration } from './WaveDecoration';
import { Compass, Sparkles, BrainCircuit, ShieldCheck, ChevronDown, Award } from 'lucide-react';

interface ApexHeroProps {
  onOpenBooking: () => void;
}

export function ApexHero({ onOpenBooking }: ApexHeroProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#03111d]">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover opacity-60 scale-105"
          autoPlay
          muted
          loop
          playsInline
          poster="https://apexoceandivers.com/wp-content/uploads/2025/10/Social.webp"
        >
          <source
            src="https://apexoceandivers.com/wp-content/uploads/2026/09/Banner-Video-1.webm"
            type="video/webm"
          />
        </video>
        {/* Oceanic Multi-layer Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#041627] via-[#041627]/60 to-[#02121E]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,194,209,0.12)_0%,transparent_70%)]" />
      </div>

      {/* Floating Certification Badge */}
      <div className="hidden xl:block absolute top-12 right-12 z-20 animate-in fade-in zoom-in duration-500">
        <div className="p-3.5 rounded-2xl bg-[#071b2d]/80 backdrop-blur-md border border-cyan-500/30 shadow-2xl flex items-center gap-3.5 max-w-xs">
          <img
            src="https://apexoceandivers.com/wp-content/uploads/2026/10/TCBR_inverted_BF_Logo_L_2025_RGB.webp"
            alt="Tripadvisor Travelers Choice 2025"
            className="w-14 h-14 object-contain shrink-0"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div>
            <div className="flex items-center gap-1 text-[#00C2D1] text-[10px] font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Ocean Intelligence</span>
            </div>
            <div className="text-xs font-semibold text-white">MarineLens&apos; AI Platform</div>
            <div className="text-[11px] text-slate-300">Marine Heatwave Monitoring</div>
          </div>
        </div>
      </div>

      {/* Hero Central Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-20 text-center flex flex-col items-center">
        {/* Animated Wave Indicator */}
        <div className="mb-4">
          <WaveDecoration color="#00C2D1" />
        </div>

        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-medium mb-6 shadow-lg shadow-cyan-500/10">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          <span>MARINE HEATWAVE MONITORING • OCEAN DATA INTELLIGENCE</span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 max-w-4xl drop-shadow-lg">
          MarineLens - AI <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-[#00C2D1] ocean-glow-text">
            Changing Oceans
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-slate-200 max-w-2xl font-light mb-10 leading-relaxed drop-shadow">
          Monitor sea surface temperatures, explore marine heatwave events, analyze historical ocean trends, and investigate experimental forecasts with MarineLens AI.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#00C2D1] via-[#0284c7] to-[#00C2D1] bg-[length:200%_auto] hover:bg-right transition-all duration-500 text-[#071521] font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#071521]" />
            <span>Explore Dashboard</span>
          </button>

          <a
            href="#tours"
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#0B2239]/90 hover:bg-[#123B56] border border-cyan-500/30 hover:border-cyan-400 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 backdrop-blur-sm cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>Explore Ocean Data</span>
          </a>

          <Link
            href="/overview"
            className="w-full sm:w-auto px-6 py-4 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 font-semibold text-sm transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
          >
            <BrainCircuit className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>MarineLens AI Portal</span>
          </Link>
        </div>

        {/* Quick Highlights Strip */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl text-left">
          <div className="p-3.5 rounded-xl bg-[#071b2d]/70 backdrop-blur-md border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-cyan-400">SST</div>
            <div className="text-xs text-slate-300 font-medium">Sea Surface Temperature</div>
            <div className="text-[10px] text-slate-400">Track Temperature Patterns</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#071b2d]/70 backdrop-blur-md border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-white">MHW</div>
            <div className="text-xs text-slate-300 font-medium">Marine Heatwave Events</div>
            <div className="text-[10px] text-slate-400">Explore Regional Events</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#071b2d]/70 backdrop-blur-md border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-cyan-400">Historical</div>
            <div className="text-xs text-slate-300 font-medium">Ocean Trends</div>
            <div className="text-[10px] text-slate-400">Analyze Historical Trends</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#071b2d]/70 backdrop-blur-md border border-white/5">
            <div className="text-xl sm:text-2xl font-bold text-white">Real-Time</div>
            <div className="text-xs text-slate-300 font-medium">AI Ocean Telemetry</div>
            <div className="text-[10px] text-slate-400">Powered by MarineLens AI</div>
          </div>
        </div>

        {/* Scroll down prompt */}
        <a
          href="#as-seen-on"
          className="mt-12 text-slate-400 hover:text-cyan-300 transition-colors flex flex-col items-center gap-1"
          aria-label="Scroll down to features"
        >
          <span className="text-[10px] uppercase tracking-widest font-mono">Explore Marine Insights</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-cyan-400" />
        </a>
      </div>
    </section>
  );
}
