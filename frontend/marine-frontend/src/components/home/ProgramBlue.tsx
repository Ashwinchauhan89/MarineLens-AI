'use client';

import React from 'react';
import { WaveDecoration } from './WaveDecoration';
import { ShieldCheck, Heart, Fish, Compass, Trees, Award } from 'lucide-react';

interface ProgramBlueProps {
  onOpenBooking: () => void;
}

export function ProgramBlue({ onOpenBooking }: ProgramBlueProps) {
  return (
    <section id="conservation" className="py-20 bg-gradient-to-b from-[#02121E] via-[#051c2f] to-[#041627] relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Visual Column */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-3xl overflow-hidden border border-cyan-500/30 shadow-2xl group">
              <img
                src="https://apexoceandivers.com/wp-content/uploads/2026/10/scuba.webp"
                alt="Diver with marine life - Program Blue"
                className="w-full h-[440px] sm:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://apexoceandivers.com/wp-content/uploads/2025/10/Social.webp';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#02121E] via-transparent to-transparent" />

              {/* Floating quote card */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#071b2d]/90 backdrop-blur-md border border-cyan-500/30">
                <p className="text-xs sm:text-sm text-cyan-200 italic font-light">
                  &ldquo;Our mission is to get people to fall in love with the ocean, so they can protect it. Connect &amp; Protect.&rdquo;
                </p>
                <div className="mt-2 text-[11px] font-semibold text-white">
                  — Alexander Schmidt Márquez, Founder
                </div>
              </div>
            </div>

            {/* Accent badge */}
            <div className="absolute -top-4 -left-4 p-3.5 rounded-2xl bg-[#00C2D1] text-[#071521] font-bold shadow-xl flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              <div className="text-xs uppercase tracking-wider font-extrabold">Program Blue</div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="space-y-2">
              <WaveDecoration color="#00C2D1" />
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00C2D1]">
                Marine Conservation &amp; Research
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Connecting People <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">
                  With The Living Ocean
                </span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              At Apex Ocean Divers, every expedition goes beyond thrilling encounters. Through <strong>Program Blue</strong>, our certified marine biologists and naturalist guides lead respectful, non-invasive encounters that protect Cabo’s pelagic predators and coastal coral systems.
            </p>

            {/* 4 Feature blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/30 transition-all">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">Ethical Pelagic Code</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Strict non-contact protocols, no artificial bait traps near swimmers, prioritizing shark welfare.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/30 transition-all">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
                  <Fish className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">Telemetry &amp; Tagging</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Supporting university researchers tracking migration patterns of Makos, Blues, and Mobulas.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/30 transition-all">
                <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center mb-3">
                  <Trees className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">Cabo Pulmo Reef Defense</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Monitoring coral thermal stress and fish biomass in the Sea of Cortez&apos;s premier marine reserve.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/30 transition-all">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3">
                  <Heart className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">Citizen Science</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Guests contribute photo-ID flukes to international humpback whale and shark catalogs.
                </p>
              </div>
            </div>

            {/* CTA action */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#071521] text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                Join An Ethical Expedition
              </button>

              <a
                href="#tours"
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold transition-colors"
              >
                View Conservation Tours →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
