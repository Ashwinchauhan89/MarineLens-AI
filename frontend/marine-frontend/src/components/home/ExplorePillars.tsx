
import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  History,
  Layers3,
  Satellite,
  Thermometer,
  TrendingUp,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import { WaveDecoration } from './WaveDecoration';

type ModuleLinkProps = {
  index: string;
  title: string;
  description: string;
  href: string;
  eyebrow: string;
  icon: LucideIcon;
};

function ModuleLink({
  index,
  title,
  description,
  href,
  eyebrow,
  icon: Icon,
}: ModuleLinkProps) {
  return (
    <Link
      href={href}
      className="group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#071A28] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-[#0A2232] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-cyan-400/[0.08] transition-transform duration-500 group-hover:scale-125" />

      <div>
        <div className="mb-5 flex items-start justify-between gap-3">
          <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500">
            MODULE / {index}
          </span>

          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.07] text-cyan-300 transition-colors group-hover:bg-cyan-300 group-hover:text-[#04131E]">
            <Icon size={19} strokeWidth={1.6} />
          </span>
        </div>

        <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-400/80">
          {eyebrow}
        </p>

        <h3 className="text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-cyan-200">
          {title}
        </h3>

        <p className="mt-2 max-w-sm text-xs leading-6 text-slate-400">
          {description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
        <span className="text-[11px] font-medium text-slate-300">
          Open workspace
        </span>

        <ArrowUpRight
          size={16}
          className="text-cyan-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}

export function ExplorePillars() {
  return (
    <section
      // Retain the existing anchor so older navbar links do not break.
      id="why-baja"
      className="relative overflow-hidden bg-[#03111C] py-20 text-white sm:py-28"
    >
      {/* Ambient scientific grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(103,232,249,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,0.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'linear-gradient(to bottom, black, transparent 85%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <WaveDecoration color="#22D3EE" />
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-300">
                MarineLens AI / Intelligence Lab
              </span>
            </div>

            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              The ocean has
              <span className="block text-cyan-300">
                more to reveal.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Move beyond a surface-level view. Explore ocean observations,
              investigate temperature anomalies, and examine historical
              patterns through one connected scientific workspace.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 self-start rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 md:self-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-300">
              Explore the platform
            </span>
          </div>
        </div>

        {/* Main asymmetric workspace */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Featured monitoring workspace */}
          <Link
            href="/monitor"
            className="group relative flex min-h-[440px] flex-col overflow-hidden rounded-3xl border border-cyan-300/20 bg-[#061B29] transition-all duration-300 hover:border-cyan-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 lg:col-span-7 lg:min-h-[490px]"
          >
            {/* Decorative scientific visual — not a real data plot */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="absolute -right-20 -top-16 h-80 w-80 rounded-full bg-cyan-400/[0.08] blur-3xl transition-opacity duration-500 group-hover:bg-cyan-400/[0.13]" />

              <svg
                viewBox="0 0 640 480"
                preserveAspectRatio="xMidYMid meet"
                className="absolute -right-24 top-8 h-[88%] w-[90%] opacity-70 transition-transform duration-700 group-hover:scale-[1.04] sm:-right-10"
                fill="none"
              >
                <defs>
                  <linearGradient id="ocean-fade" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#0E7490" stopOpacity="0" />
                  </linearGradient>
                  <radialGradient id="ocean-glow">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="390" cy="235" r="210" fill="url(#ocean-glow)" />

                {Array.from({ length: 9 }, (_, i) => (
                  <path
                    key={`contour-${i}`}
                    d={`M ${115 + i * 12} ${100 + i * 7} C ${220 + i * 9} ${35 + i * 5}, ${420 - i * 4} ${110 + i * 7}, ${555 - i * 7} ${70 + i * 12} S ${520 - i * 5} ${300 + i * 4}, ${600 - i * 8} ${390 - i * 5}`}
                    stroke="#22D3EE"
                    strokeOpacity={0.11 + i * 0.025}
                    strokeWidth="1"
                  />
                ))}

                <path
                  d="M90 330 C160 285 205 300 255 248 S345 225 390 190 S490 165 575 112"
                  stroke="#67E8F9"
                  strokeWidth="2"
                  strokeDasharray="5 8"
                  strokeOpacity="0.9"
                />

                <path
                  d="M90 355 C170 310 220 345 278 288 S370 265 425 225 S510 210 590 155 L590 390 L90 390 Z"
                  fill="url(#ocean-fade)"
                />

                <circle cx="255" cy="248" r="5" fill="#67E8F9" />
                <circle cx="255" cy="248" r="13" stroke="#67E8F9" strokeOpacity="0.35" />
                <circle cx="390" cy="190" r="5" fill="#67E8F9" />
                <circle cx="390" cy="190" r="13" stroke="#67E8F9" strokeOpacity="0.35" />
                <circle cx="575" cy="112" r="5" fill="#67E8F9" />
                <circle cx="575" cy="112" r="13" stroke="#67E8F9" strokeOpacity="0.35" />
              </svg>
            </div>

            <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.08] text-cyan-200">
                    <Waves size={22} strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-200">
                      Primary workspace
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Module 01 / Ocean monitoring
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-white/10 bg-[#03111C]/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-slate-300">
                  Explore
                </span>
              </div>

              <div className="mt-24 max-w-lg sm:mt-28">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300/80">
                  Observe the bigger picture
                </p>

                <h3 className="max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Start with the ocean.
                  <span className="block text-slate-400">
                    Follow the signals.
                  </span>
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
                  Enter the monitoring workspace to explore the ocean
                  conditions and observations available in the platform.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs font-medium text-white">
                  Open monitoring workspace
                </span>

                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/30 text-cyan-200 transition-all duration-300 group-hover:bg-cyan-300 group-hover:text-[#03111C]">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </div>
          </Link>

          {/* Investigation modules */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <ModuleLink
              index="02"
              title="Heatwave Forensics"
              description="Investigate potential marine heatwave events using the available detection tools and temperature information."
              href="/detection"
              eyebrow="Detect / Investigate"
              icon={Thermometer}
            />

            <ModuleLink
              index="03"
              title="Temperature Signals"
              description="Explore sea surface temperature anomalies and understand how observations differ from reference conditions."
              href="/indicators"
              eyebrow="Measure / Compare"
              icon={Activity}
            />
          </div>

          {/* Forecast experiment */}
          <Link
            href="/forecast"
            className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-violet-300/20 bg-[#0B1729] p-6 transition-all duration-300 hover:border-violet-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 lg:col-span-4"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-400/[0.07] blur-2xl transition-opacity group-hover:bg-violet-400/[0.12]"
            />

            <div className="relative flex items-start justify-between gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-300/[0.07] text-violet-200">
                <TrendingUp size={20} strokeWidth={1.5} />
              </div>

              <span className="rounded-full border border-violet-300/20 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-violet-200">
                Experimental
              </span>
            </div>

            <div className="relative mt-8">
              <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-violet-300/80">
                Module / 04
              </p>

              <h3 className="text-xl font-semibold text-white">
                What comes next?
              </h3>

              <p className="mt-2 max-w-sm text-xs leading-6 text-slate-400">
                Explore forecast outputs where available, while keeping
                uncertainty and model limitations in view.
              </p>
            </div>

            <div className="relative mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
              <span className="text-[11px] text-slate-300">
                Explore forecast workspace
              </span>
              <ArrowUpRight
                size={16}
                className="text-violet-200 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </div>
          </Link>

          {/* Historical data strip */}
          <Link
            href="/historical"
            className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#071A28] p-6 transition-all duration-300 hover:border-cyan-300/40 hover:bg-[#0A2232] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 lg:col-span-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-40"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, transparent 0px, transparent 23px, rgba(34,211,238,0.12) 24px), linear-gradient(0deg, rgba(34,211,238,0.04), transparent)',
                maskImage:
                  'linear-gradient(to right, transparent, black)',
              }}
            />

            <div className="relative flex items-start justify-between gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/[0.06] text-cyan-200">
                <History size={20} strokeWidth={1.5} />
              </div>

              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                Module / 05
              </span>
            </div>

            <div className="relative mt-8">
              <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-300/80">
                Look back / Find context
              </p>

              <h3 className="text-xl font-semibold text-white sm:text-2xl">
                The ocean keeps a history.
              </h3>

              <p className="mt-2 max-w-lg text-xs leading-6 text-slate-400">
                Compare available historical observations across time periods
                and investigate the context behind changing ocean conditions.
              </p>
            </div>

            <div className="relative mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
              <span className="text-[11px] text-slate-300">
                Open historical analysis
              </span>
              <ArrowUpRight
                size={16}
                className="text-cyan-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </div>
          </Link>
        </div>

        {/* Scientific integrity note */}
        <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Satellite
              size={16}
              className="mt-0.5 shrink-0 text-slate-500"
              strokeWidth={1.5}
            />
            <p className="max-w-2xl text-[11px] leading-5 text-slate-500">
              Scientific context matters. Observations, calculated indicators,
              and experimental model outputs should be distinguished clearly.
              Data availability depends on each workspace.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
            <Layers3 size={14} />
            <span>Observe / Analyse / Understand</span>
          </div>
        </div>
      </div>
    </section>
  );
}
