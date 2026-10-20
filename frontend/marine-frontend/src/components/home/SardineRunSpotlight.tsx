'use client';

import React from 'react';
import { WaveDecoration } from './WaveDecoration';
import { Compass, Calendar, Award, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

interface SardineRunSpotlightProps {
  onOpenBooking: (tourName?: string) => void;
}

export function SardineRunSpotlight({ onOpenBooking }: SardineRunSpotlightProps) {
  return (
    <section id="expeditions" className="py-24 bg-gradient-to-b from-[#02121E] via-[#041627] to-[#03111d] relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#061e33] via-[#07243d] to-[#041627] border border-cyan-500/30 p-8 sm:p-12 lg:p-16 shadow-2xl overflow-hidden">
          {/* Subtle water texture overlay */}
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-cyan-400/5 rounded-full blur-2xl" />

          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
            {/* Left Content */}
            <div className="w-full lg:w-3/5 space-y-6">
              <div className="space-y-2">
                <WaveDecoration color="#00C2D1" />
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  <span>Flagship Baja Expedition • Magdalena Bay</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
                  EXTREME SARDINE RUN
                </h2>
                <p className="text-lg text-cyan-300 font-medium">
                  Join the Ultimate 5-Night All-Inclusive Safari on a Secluded Baja Island
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                Witness one of the most explosive predatory marine events on Planet Earth: lightning-fast <strong>striped marlins</strong>, cooperative sea lion packs, and magnificent whales hunting massive bait balls in Magdalena Bay.
              </p>

              {/* Expedition Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>5 Nights Island Glamping &amp; Eco-Lodge</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Striped Marlins, Sea Lions &amp; Whales</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>All Meals, Boat Days &amp; Gear Included</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Expert Underwater Photographer Onboard</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenBooking('EXTREME SARDINE RUN (5-Night Expedition)')}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-xl shadow-amber-500/20 flex items-center gap-2 cursor-pointer transition-all"
                >
                  <Compass className="w-4 h-4 text-slate-950" />
                  <span>Reserve Expedition Spot</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                  <span>Prime Season: Oct – Dec (Limited to 6 guests/week)</span>
                </div>
              </div>
            </div>

            {/* Right Visual Image Card */}
            <div className="w-full lg:w-2/5">
              <div className="relative rounded-2xl overflow-hidden border border-cyan-500/30 shadow-2xl group">
                <img
                  src="https://apexoceandivers.com/wp-content/uploads/2025/10/Social.webp"
                  alt="Extreme Sardine Run Baja"
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02121e] via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#041627]/90 backdrop-blur-md border border-white/10 text-center">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-cyan-300">
                    Live Baitball Encounters
                  </span>
                  <div className="text-xs font-semibold text-white mt-0.5">
                    Magdalena Bay, Baja California Sur
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
