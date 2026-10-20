'use client';

import React from 'react';
import { WaveDecoration } from './WaveDecoration';
import { Compass, Sparkles, Shield, HeartHandshake, Anchor, Waves } from 'lucide-react';

export function ExplorePillars() {
  const pillars = [
    {
      title: 'Guides Who Inspire',
      desc: 'Certified experts and marine biologists who lead you safely while unlocking the secrets of the underwater world.',
      icon: Compass,
      image: 'https://apexoceandivers.com/wp-content/uploads/2025/09/feature-4.webp',
      stat: 'AIDA 4 Certified',
    },
    {
      title: 'Adventures That Transform',
      desc: 'Every dive and open-ocean safari immerses you in encounters and memories you’ll treasure forever.',
      icon: Sparkles,
      image: 'https://apexoceandivers.com/wp-content/uploads/2025/09/feature-3.webp',
      stat: '5★ Rated Encounters',
    },
    {
      title: 'Protecting What You Love',
      desc: 'Eco-conscious tours that preserve the delicate balance and biodiversity of the ocean for future generations.',
      icon: Shield,
      image: 'https://apexoceandivers.com/wp-content/uploads/2025/09/feature-4-2.webp',
      stat: '100% Non-Invasive',
    },
    {
      title: 'Discover at Your Pace',
      desc: 'From first-time snorkelers to seasoned freedivers, every journey is thoughtfully tailored to your comfort and skill.',
      icon: Anchor,
      image: 'https://apexoceandivers.com/wp-content/uploads/2025/09/feature-5.webp',
      stat: 'Small Private Groups',
    },
    {
      title: 'Conservation in Action',
      desc: 'Every booking meaningfully funds telemetry research, shark tagging, and marine reserve monitoring.',
      icon: HeartHandshake,
      image: 'https://apexoceandivers.com/wp-content/uploads/2025/10/Social.webp',
      stat: 'Program Blue Partner',
    },
  ];

  return (
    <section id="why-baja" className="py-24 bg-[#02121E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="flex justify-center">
            <WaveDecoration color="#00C2D1" />
          </div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00C2D1]">
            Our Guiding Philosophy
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Explore. Discover. Be Inspired.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
            At Apex Ocean Divers, we go beyond ordinary tours. Every expedition is designed to spark curiosity, build confidence in the water, and connect you with the ocean in ways that are meaningful, thrilling, and unforgettable.
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.slice(0, 3).map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="group rounded-3xl bg-[#071b2d] border border-white/5 hover:border-cyan-500/40 p-6 flex flex-col justify-between ocean-card-hover shadow-xl overflow-hidden relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20 group-hover:bg-cyan-500 group-hover:text-[#071521] transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono tracking-wider text-cyan-300 uppercase px-2.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30">
                      {p.stat}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">{p.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-[11px] text-cyan-400 font-medium">
                  <Waves className="w-3.5 h-3.5" />
                  <span>Apex Standard of Excellence</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom 2 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
          {pillars.slice(3).map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="group rounded-3xl bg-[#071b2d] border border-white/5 hover:border-cyan-500/40 p-6 flex flex-col justify-between ocean-card-hover shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20 group-hover:bg-cyan-500 group-hover:text-[#071521] transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono tracking-wider text-cyan-300 uppercase px-2.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30">
                      {p.stat}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">{p.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-[11px] text-cyan-400 font-medium">
                  <Waves className="w-3.5 h-3.5" />
                  <span>Apex Standard of Excellence</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
