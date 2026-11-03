
'use client';

import React from 'react';
import Link from 'next/link';
import { WaveDecoration } from './WaveDecoration';

import {
  Compass,
  Sparkles,
  BrainCircuit,
  ShieldCheck,
  ChevronDown,
  Volume2,
  VolumeX,
  Radar,
} from 'lucide-react';

interface ApexHeroProps {
  onOpenBooking: () => void;
}

export function ApexHero({ onOpenBooking }: ApexHeroProps) {
  const [isHeroMuted, setIsHeroMuted] = React.useState(true);

  return (
    <section
      className="
        relative min-h-[92vh]
        flex items-center justify-center
        overflow-hidden bg-[#03111d]
      "
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          className="h-full w-full scale-105 object-cover opacity-60"
          autoPlay
          muted={isHeroMuted}
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/marinelens-hero-background.mp4"
            type="video/mp4"
          />
        </video>

        {/* Oceanic Gradient Overlay */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-t
            from-[#041627]
            via-[#041627]/60
            to-[#02121E]/80
          "
        />

        {/* Subtle Ocean Glow */}
        <div
          className="
            absolute inset-0
            bg-[radial-gradient(circle_at_center,rgba(0,194,209,0.12)_0%,transparent_70%)]
          "
        />
      </div>

      {/* MarineLens Ocean Audio Console */}
      <button
        type="button"
        onClick={() => setIsHeroMuted((current) => !current)}
        aria-label={
          isHeroMuted ? 'Enable video sound' : 'Mute video sound'
        }
        aria-pressed={!isHeroMuted}
        className="
          group absolute bottom-6 right-6 z-30
          flex h-12 w-12 items-center justify-center
          rounded-full
          border border-cyan-400/50
          bg-[#062536]/85
          backdrop-blur-xl
          shadow-[0_0_18px_rgba(0,194,209,0.16)]
          transition-all duration-300
          hover:scale-110
          hover:border-cyan-300
          hover:shadow-[0_0_28px_rgba(0,194,209,0.4)]
          active:scale-95
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-cyan-200
          focus-visible:ring-offset-2
          focus-visible:ring-offset-[#03111d]
        "
      >
        {/* Sonar Ring */}
        <span
          aria-hidden="true"
          className="
            absolute inset-1 rounded-full
            border border-cyan-400/30
            motion-safe:group-hover:animate-ping
          "
        />

        {/* Background Glow */}
        <span
          aria-hidden="true"
          className="
            absolute inset-0 rounded-full
            bg-[radial-gradient(circle,rgba(0,194,209,0.18),transparent_70%)]
          "
        />

        {/* Audio Icon */}
        {isHeroMuted ? (
          <VolumeX
            aria-hidden="true"
            className="relative z-10 h-5 w-5 text-cyan-300"
          />
        ) : (
          <Volume2
            aria-hidden="true"
            className="
              relative z-10 h-5 w-5
              text-cyan-200
              drop-shadow-[0_0_7px_rgba(0,194,209,0.9)]
            "
          />
        )}

        {/* Hover Label */}
        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute right-14
            whitespace-nowrap rounded-full
            border border-cyan-500/30
            bg-[#061725]/95
            px-3 py-1.5
            text-[10px] font-bold
            tracking-[0.18em] text-cyan-200
            opacity-0 translate-x-2
            transition-all duration-300
            group-hover:translate-x-0
            group-hover:opacity-100
          "
        >
          {isHeroMuted ? 'ENABLE AUDIO' : 'MUTE AUDIO'}
        </span>
      </button>

      {/* MarineLens Signature Identity */}
      {/* MarineLens Ocean Signal Instrument */}
      <div className="hidden xl:block absolute top-12 right-12 z-20 animate-in fade-in slide-in-from-top-2 duration-700">

        <div className="group relative flex items-center gap-3.5 rounded-2xl border border-cyan-400/20 bg-[#061B2A]/75 p-3.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.25)] hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(0,194,209,0.14)] transition-all duration-500">

          {/* Custom Sonar Instrument */}
          <div
            aria-hidden="true"
            className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/[0.07] overflow-hidden"
          >
            {/* Sonar sweep */}
            <span className="absolute inset-1 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(0,194,209,0.30)_65deg,transparent_110deg)] motion-safe:animate-[spin_6s_linear_infinite]"
            />

            {/* Instrument rings */}
            <span className="absolute inset-2 rounded-full border border-cyan-300/30" />

            <span className="absolute inset-3 rounded-full border border-cyan-300/20" />

            <Radar className="relative z-10 h-5 w-5 text-cyan-300 transition-transform duration-500 group-hover:scale-110" />
          </div>

          {/* Scientific Identity */}
          <div className="min-w-0">

            <div className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-400">
              Marine Science · AI
            </div>

            <div className="text-sm font-bold tracking-wide text-white">
              Ocean Intelligence
            </div>

            <div className="mt-1 text-[10px] tracking-wide text-slate-400">
              Monitor
              <span className="mx-1.5 text-cyan-500">·</span>
              Detect
              <span className="mx-1.5 text-cyan-500">·</span>
              Explore
            </div>

          </div>
        </div>
      </div>

      {/* Hero Central Content */}
      <div
        className="
          relative z-10
          mx-auto max-w-5xl
          flex flex-col items-center
          px-4 py-20 sm:px-6
          text-center
        "
      >
        {/* Animated Wave Indicator */}
        <div className="mb-4">
          <WaveDecoration color="#00C2D1" />
        </div>

        {/* MarineLens Pill Badge */}
        <div
          className="
            mx-auto mb-6
            inline-flex
            max-w-[calc(100vw-2rem)]
            items-center justify-center gap-2
            rounded-full
            border border-cyan-500/40
            bg-cyan-950/80
            px-3 py-2 sm:px-3.5 sm:py-1.5
            text-center
            text-[10px] sm:text-xs
            font-medium leading-relaxed
            text-cyan-300
            shadow-lg shadow-cyan-500/10
          "
        >
          <ShieldCheck
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-cyan-400"
          />

          <span className="min-w-0">
            MARINE HEATWAVE MONITORING
            <span className="mx-1.5">•</span>
            OCEAN DATA INTELLIGENCE
          </span>
        </div>

        {/* Main Title */}
        <h1
          className="
            mb-6 max-w-4xl
            text-4xl sm:text-6xl lg:text-7xl
            font-extrabold
            leading-[1.1]
            tracking-tight text-white
            drop-shadow-lg
          "
        >
          MarineLens - AI
          <br />

          <span
            className="
              bg-gradient-to-r
              from-white via-cyan-200 to-[#00C2D1]
              bg-clip-text
              text-transparent
              ocean-glow-text
            "
          >
            Changing Oceans
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="
            mb-10 max-w-2xl
            text-base sm:text-xl
            font-light leading-relaxed
            text-slate-200
            drop-shadow
          "
        >
          Monitor sea surface temperatures, explore marine heatwave events,
          analyze historical ocean trends, and investigate experimental
          forecasts with MarineLens AI.
        </p>

        {/* Action Buttons */}
        <div
          className="
            flex w-full flex-col
            items-center gap-4
            sm:w-auto sm:flex-row
          "
        >
          {/* Primary Action */}
          <button
            type="button"
            onClick={onOpenBooking}
            className="
              flex w-full sm:w-auto
              items-center justify-center gap-2
              rounded-xl
              bg-gradient-to-r
              from-[#00C2D1] via-[#0284c7] to-[#00C2D1]
              bg-[length:200%_auto]
              px-8 py-4
              text-sm font-extrabold
              uppercase tracking-wider
              text-[#071521]
              shadow-xl shadow-cyan-500/25
              transition-all duration-500
              hover:bg-right
              active:scale-[0.98]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-cyan-200
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#03111d]
              cursor-pointer
            "
          >
            <Compass
              aria-hidden="true"
              className="h-4 w-4 text-[#071521]"
            />
            <span>Explore Dashboard</span>
          </button>

          {/* Secondary Action */}
          <a
            href="#tours"
            className="
              flex w-full sm:w-auto
              items-center justify-center gap-2
              rounded-xl
              border border-cyan-500/30
              bg-[#0B2239]/90
              px-7 py-4
              text-sm font-semibold text-white
              backdrop-blur-sm
              transition-all duration-300
              hover:border-cyan-400
              hover:bg-[#123B56]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-cyan-200
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#03111d]
              cursor-pointer
            "
          >
            <Sparkles
              aria-hidden="true"
              className="h-4 w-4 text-cyan-300"
            />
            <span>Explore Ocean Data</span>
          </a>

          {/* MarineLens AI Portal */}
          <Link
            href="/overview"
            className="
              flex w-full sm:w-auto
              items-center justify-center gap-2
              rounded-xl
              border border-emerald-500/40
              bg-emerald-950/60
              px-6 py-4
              text-sm font-semibold text-emerald-300
              backdrop-blur-sm
              transition-all duration-300
              hover:bg-emerald-900/60
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-emerald-300
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#03111d]
            "
          >
            <BrainCircuit
              aria-hidden="true"
              className="
                h-4 w-4 text-emerald-400
                motion-safe:animate-pulse
              "
            />
            <span>MarineLens AI Portal</span>
          </Link>
        </div>

        {/* Quick Highlights Strip */}
        <div
          className="
            mt-16
            grid w-full max-w-4xl
            grid-cols-2 md:grid-cols-4
            gap-4 text-left
          "
        >
          {/* SST */}
          <div
            className="
              rounded-xl border border-white/5
              bg-[#071b2d]/70 p-3.5
              backdrop-blur-md
            "
          >
            <div className="text-xl sm:text-2xl font-bold text-cyan-400">
              SST
            </div>

            <div className="text-xs font-medium text-slate-300">
              Sea Surface Temperature
            </div>

            <div className="text-[10px] text-slate-400">
              Track Temperature Patterns
            </div>
          </div>

          {/* Marine Heatwaves */}
          <div
            className="
              rounded-xl border border-white/5
              bg-[#071b2d]/70 p-3.5
              backdrop-blur-md
            "
          >
            <div className="text-xl sm:text-2xl font-bold text-white">
              MHW
            </div>

            <div className="text-xs font-medium text-slate-300">
              Marine Heatwave Events
            </div>

            <div className="text-[10px] text-slate-400">
              Explore Regional Events
            </div>
          </div>

          {/* Historical Trends */}
          <div
            className="
              rounded-xl border border-white/5
              bg-[#071b2d]/70 p-3.5
              backdrop-blur-md
            "
          >
            <div className="text-xl sm:text-2xl font-bold text-cyan-400">
              Historical
            </div>

            <div className="text-xs font-medium text-slate-300">
              Ocean Trends
            </div>

            <div className="text-[10px] text-slate-400">
              Analyze Historical Trends
            </div>
          </div>

          {/* Ocean Telemetry */}
          <div
            className="
              rounded-xl border border-white/5
              bg-[#071b2d]/70 p-3.5
              backdrop-blur-md
            "
          >
            <div className="text-xl sm:text-2xl font-bold text-white">
              Real-Time
            </div>

            <div className="text-xs font-medium text-slate-300">
              AI Ocean Telemetry
            </div>

            <div className="text-[10px] text-slate-400">
              Powered by MarineLens AI
            </div>
          </div>
        </div>

        {/* Scroll Down Prompt */}
        <a
          href="#as-seen-on"
          aria-label="Scroll down to features"
          className="
            mt-12
            flex flex-col items-center gap-1
            text-slate-400
            transition-colors
            hover:text-cyan-300
            focus-visible:rounded-lg
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-cyan-200
          "
        >
          <span
            className="
              font-mono text-[10px]
              uppercase tracking-widest
            "
          >
            Explore Marine Insights
          </span>

          <ChevronDown
            aria-hidden="true"
            className="
              h-4 w-4 text-cyan-400
              motion-safe:animate-bounce
            "
          />
        </a>
      </div>
    </section>
  );
}
