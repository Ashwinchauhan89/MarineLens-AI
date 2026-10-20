'use client';

import React from 'react';
import { WaveDecoration } from './WaveDecoration';

export function WaltWhitmanQuote() {
  return (
    <section className="py-20 bg-[#020e18] border-y border-white/5 relative overflow-hidden text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center">
        <div className="mb-6">
          <WaveDecoration color="#00C2D1" />
        </div>

        <blockquote className="text-xl sm:text-3xl lg:text-4xl font-serif italic text-slate-100 leading-snug tracking-wide max-w-3xl">
          “To me the sea is a continual miracle; the fishes that swim, the rocks, the motion of the waves, the ships.”
        </blockquote>

        <div className="mt-6 flex items-center gap-3">
          <span className="w-8 h-[1px] bg-cyan-400" />
          <cite className="text-sm font-semibold tracking-widest uppercase text-cyan-300 not-italic font-mono">
            Walt Whitman
          </cite>
          <span className="w-8 h-[1px] bg-cyan-400" />
        </div>
      </div>
    </section>
  );
}
