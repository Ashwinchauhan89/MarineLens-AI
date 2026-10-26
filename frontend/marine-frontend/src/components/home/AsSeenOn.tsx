'use client';

import Link from 'next/link';
import {
  Waves,
  Thermometer,
  Activity,
  History,
  ArrowUpRight,
} from 'lucide-react';

const features = [
  {
    title: 'Ocean Monitoring',
    description:
      'Explore ocean conditions and sea surface temperature patterns.',
    href: '/monitor',
    icon: Waves,
  },
  {
    title: 'Heatwave Detection',
    description:
      'Investigate marine heatwave events and their regional patterns.',
    href: '/detection',
    icon: Thermometer,
  },
  {
    title: 'SST Anomaly Analysis',
    description:
      'Explore temperature anomalies and changes in ocean conditions.',
    href: '/indicators',
    icon: Activity,
  },
  {
    title: 'Historical Ocean Trends',
    description:
      'Review historical observations and investigate long-term patterns.',
    href: '/historical',
    icon: History,
  },
];

export function AsSeenOn() {
  return (
    <section
      id="as-seen-on"
      className="relative border-y border-white/5 bg-[#02121E] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-400">
            MarineLens AI Platform
          </span>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Explore Marine Intelligence
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Discover tools for ocean monitoring, marine heatwave detection,
            sea surface temperature analysis, and historical ocean trends.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Link
                key={feature.title}
                href={feature.href}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-cyan-950/30"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 transition-colors group-hover:bg-cyan-500/20">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold text-white">
                    {feature.title}
                  </h3>

                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-cyan-400" />
                </div>

                <p className="text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>

                <span className="mt-5 inline-block text-xs font-semibold text-cyan-400">
                  Explore feature
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
