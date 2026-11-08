
"use client";

import { useEffect, useId, useRef, useState } from "react";
import type {
  PointerEvent as ReactPointerEvent,
  RefObject,
} from "react";
import {
  Activity,
  Anchor,
  ChevronRight,
  Droplets,
  Fish,
  Info,
  Layers,
  Leaf,
  MapPin,
  Move,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Thermometer,
  Waves,
  Wind,
  Zap,
} from "lucide-react";

interface SardineRunSpotlightProps {
  onOpenBooking: (tourName?: string) => void;
}

type LayerId =
  | "thermal"
  | "currents"
  | "life"
  | "habitats"
  | "chemistry"
  | "human";

type ProcessId =
  | "mhw"
  | "upwelling"
  | "bleaching"
  | "deoxygenation"
  | "acidification";

interface MarkerPosition {
  x: number;
  y: number;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/* Illustrative profile, not a measured bathymetric dataset. */
const FLOOR_PROFILE = [
  [0, 354],
  [130, 352],
  [250, 370],
  [390, 445],
  [560, 460],
  [740, 460],
  [830, 430],
  [910, 480],
  [1000, 510],
] as const;

function seabedAt(x: number) {
  for (let i = 0; i < FLOOR_PROFILE.length - 1; i++) {
    const [x1, y1] = FLOOR_PROFILE[i];
    const [x2, y2] = FLOOR_PROFILE[i + 1];

    if (x >= x1 && x <= x2) {
      const progress = (x - x1) / (x2 - x1);
      return y1 + (y2 - y1) * progress;
    }
  }

  return FLOOR_PROFILE[FLOOR_PROFILE.length - 1][1];
}

const REGIONS = [
  {
    id: "coast",
    label: "Coastal shelf",
    short: "Coastal",
    start: 0,
    end: 250,
    center: 145,
    markerY: 160,
    description:
      "The land–sea interface. Estuaries, mangroves, seagrass meadows, reefs and shallow-water food webs can support important nursery and feeding habitats.",
    examples: ["Estuaries", "Mangroves", "Seagrass", "Reef fish"],
  },
  {
    id: "slope",
    label: "Continental slope",
    short: "Slope",
    start: 250,
    end: 460,
    center: 350,
    markerY: 280,
    description:
      "A transition from the continental shelf into deeper water. Submarine canyons, sinking organic matter and changing water properties shape these environments.",
    examples: ["Canyons", "Deep scattering layer", "Marine snow", "Benthos"],
  },
  {
    id: "pelagic",
    label: "Open ocean",
    short: "Pelagic",
    start: 460,
    end: 790,
    center: 620,
    markerY: 210,
    description:
      "A vast pelagic environment where plankton, schooling fish, predators and migrating marine animals are connected through the food web.",
    examples: ["Phytoplankton", "Zooplankton", "Tuna", "Marine mammals"],
  },
  {
    id: "trench",
    label: "Deep ocean & trenches",
    short: "Deep sea",
    start: 790,
    end: 1000,
    center: 900,
    markerY: 440,
    description:
      "Dark, high-pressure environments containing specialised animals and microbes. Trenches, abyssal plains and hydrothermal systems are distinct deep-sea settings.",
    examples: ["Abyssal fauna", "Hadal life", "Microbes", "Hydrothermal vents"],
  },
] as const;

type RegionId = (typeof REGIONS)[number]["id"];

const WATER_ZONES = [
  {
    id: "sunlight",
    label: "Sunlight zone",
    scientific: "Epipelagic",
    range: "0–200 m",
    upper: 175,
    description:
      "Light supports photosynthesis. Phytoplankton and algae underpin much of the ocean's food production.",
  },
  {
    id: "twilight",
    label: "Twilight zone",
    scientific: "Mesopelagic",
    range: "200–1,000 m",
    upper: 270,
    description:
      "Light fades rapidly. Many organisms migrate vertically and feed on plankton and material arriving from above.",
  },
  {
    id: "midnight",
    label: "Midnight zone",
    scientific: "Bathypelagic",
    range: "1,000–4,000 m",
    upper: 355,
    description:
      "Sunlight does not reach this zone. Organisms rely on food transported from above, predation and other specialised strategies.",
  },
  {
    id: "abyssal",
    label: "Abyssal zone",
    scientific: "Abyssopelagic",
    range: "4,000–6,000 m",
    upper: 435,
    description:
      "A deep, cold environment where organisms are adapted to darkness, high pressure and limited food availability.",
  },
  {
    id: "hadal",
    label: "Hadal zone",
    scientific: "Hadopelagic",
    range: "6,000 m+",
    upper: Infinity,
    description:
      "Found in the deepest ocean trenches. Specialised life survives under exceptionally high pressure.",
  },
] as const;

const PROCESSES = [
  {
    id: "mhw",
    label: "Marine heatwaves",
    icon: Thermometer,
    description:
      "Prolonged periods of unusually warm ocean temperatures. Detection compares local temperatures with a seasonally appropriate historical baseline.",
    connection:
      "Can alter species ranges, metabolic stress, stratification, coral health and food-web relationships.",
    layer: "thermal",
  },
  {
    id: "upwelling",
    label: "Upwelling",
    icon: Wind,
    description:
      "A circulation process that brings deeper water towards the surface. Depending on the region, this water can carry nutrients that support high productivity.",
    connection:
      "Links wind, currents, nutrient supply, phytoplankton growth and fisheries.",
    layer: "currents",
  },
  {
    id: "bleaching",
    label: "Coral bleaching",
    icon: Sun,
    description:
      "Stress can cause corals to lose or expel their symbiotic algae, making them appear pale or white.",
    connection:
      "Marine heat stress is an important bleaching driver, although other local stressors also matter.",
    layer: "habitats",
  },
  {
    id: "deoxygenation",
    label: "Deoxygenation",
    icon: Droplets,
    description:
      "A decline in dissolved oxygen. Warming, stratification, circulation changes and biological respiration can all influence oxygen availability.",
    connection:
      "Low oxygen can compress suitable habitat and stress marine organisms.",
    layer: "chemistry",
  },
  {
    id: "acidification",
    label: "Ocean acidification",
    icon: Activity,
    description:
      "As the ocean absorbs carbon dioxide, seawater chemistry changes, including a decline in pH and changes in carbonate availability.",
    connection:
      "Can affect organisms that build shells or skeletons from calcium carbonate.",
    layer: "chemistry",
  },
] as const;

const INITIAL_LAYERS: Record<LayerId, boolean> = {
  thermal: true,
  currents: true,
  life: true,
  habitats: true,
  chemistry: false,
  human: false,
};

function regionFromX(x: number) {
  return (
    REGIONS.find((region) => x >= region.start && x < region.end) ??
    REGIONS[REGIONS.length - 1]
  );
}

function waterZoneFromY(y: number) {
  return (
    WATER_ZONES.find((zone) => y < zone.upper) ??
    WATER_ZONES[WATER_ZONES.length - 1]
  );
}

function FishShape({
  x,
  y,
  scale = 1,
  color = "#b7e7ec",
}: {
  x: number;
  y: number;
  scale?: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={color}>
      <path d="M-18 0 C-9 -10 7 -10 17 0 C7 10 -9 10 -18 0Z" />

      <path
        d="M-16 0 L-29 -10 L-27 0 L-29 10Z"
        className="ml-fish-tail"
      />

      <path d="M-2 -7 L4 -14 L9 -7Z" />
      <circle cx="11" cy="-2" r="1.3" fill="#07364a" />
    </g>
  );
}

function CoralShape({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      fill="none"
      strokeLinecap="round"
      strokeWidth="4"
    >
      <path
        d="M0 0 L0 -25 M0 -12 L-13 -24 M-13 -24 L-17 -34 M0 -18 L13 -31 M13 -31 L15 -40"
        stroke="#ef9a9e"
      />
      <path
        d="M17 0 L17 -20 M17 -9 L29 -19 M29 -19 L31 -29 M17 -15 L8 -27"
        stroke="#f6b77e"
      />
      <path
        d="M-11 0 L-11 -16 M-11 -8 L-22 -15"
        stroke="#9bd3c5"
      />
    </g>
  );
}

function OceanScene({
  marker,
  layers,
  isPlaying,
  dragging,
  svgRef,
  onPointerDown,
  onPointerMove,
  onPointerUp,
}: {
  marker: MarkerPosition;
  layers: Record<LayerId, boolean>;
  isPlaying: boolean;
  dragging: boolean;
  svgRef: RefObject<SVGSVGElement | null>;
  onPointerDown: (event: ReactPointerEvent<SVGSVGElement>) => void;
  onPointerMove: (event: ReactPointerEvent<SVGSVGElement>) => void;
  onPointerUp: (event: ReactPointerEvent<SVGSVGElement>) => void;
}) {
  const rawId = useId().replace(/:/g, "");
  const isPaused = isPlaying ? "" : "is-paused";

  const trawlNetPath =
    "M680 155 C712 159 748 192 774 238 Q748 258 724 244 C704 216 688 179 680 155Z";

  /*
   * Play/Pause controls environmental animations only.
   * The observation marker is React-controlled and remains draggable
   * whether the ocean animation is playing or paused.
   */
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const syncMotion = () => {
      if (isPlaying && !motionPreference.matches) {
        svg.unpauseAnimations();
      } else {
        svg.pauseAnimations();
      }
    };

    syncMotion();
    motionPreference.addEventListener("change", syncMotion);

    return () => {
      motionPreference.removeEventListener("change", syncMotion);
    };
  }, [isPlaying, svgRef]);

  return (
    <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#031c2b]">
      <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap gap-2">
        <span className="rounded-full border border-cyan-200/20 bg-[#062d40]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100">
          Conceptual ocean model
        </span>

        <span className="rounded-full border border-white/10 bg-[#062d40]/80 px-3 py-1 text-[10px] font-medium text-white/65">
          Illustrative · Not live data
        </span>
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 1000 520"
        preserveAspectRatio="none"
        role="img"
        aria-label="Interactive conceptual cross-section of the marine environment, from coastal shelf to deep ocean trench"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`ml-ocean-scene block h-full w-full ${isPaused} ${dragging ? "is-dragging" : ""}`}
        style={{
          aspectRatio: "1000 / 520",
          touchAction: "none",
          cursor: dragging ? "grabbing" : "crosshair",
        }}
      >
        <defs>
          <linearGradient id={`${rawId}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#163f57" />
            <stop offset="100%" stopColor="#0c344b" />
          </linearGradient>

          <linearGradient id={`${rawId}-surface`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#167b99" />
            <stop offset="100%" stopColor="#07506d" />
          </linearGradient>

          <linearGradient id={`${rawId}-twilight`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#064565" />
            <stop offset="100%" stopColor="#082e4c" />
          </linearGradient>

          <linearGradient id={`${rawId}-midnight`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#082b48" />
            <stop offset="100%" stopColor="#071f39" />
          </linearGradient>

          <linearGradient id={`${rawId}-abyss`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071c36" />
            <stop offset="100%" stopColor="#06172d" />
          </linearGradient>

          <linearGradient id={`${rawId}-floor`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334b58" />
            <stop offset="100%" stopColor="#142c3d" />
          </linearGradient>

          <linearGradient id={`${rawId}-heat`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f39a54" stopOpacity="0" />
            <stop offset="45%" stopColor="#f17b57" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#e85f69" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient
            id={`${rawId}-oxygen-band`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#66bfc2" stopOpacity="0.015" />
            <stop offset="50%" stopColor="#66bfc2" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#66bfc2" stopOpacity="0.015" />
          </linearGradient>

          <radialGradient id={`${rawId}-sun`}>
            <stop offset="0%" stopColor="#fff4c2" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#f5c77c" stopOpacity="0" />
          </radialGradient>

          <filter id={`${rawId}-glow`}>
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath
            id={`${rawId}-trawl-clip`}
            clipPathUnits="userSpaceOnUse"
          >
            <path d={trawlNetPath} />
          </clipPath>
        </defs>

        {/* Sky and atmosphere */}
        <rect width="1000" height="76" fill={`url(#${rawId}-sky)`} />

        <circle
          cx="770"
          cy="17"
          r="62"
          fill={`url(#${rawId}-sun)`}
          className="ml-sun-glow"
        />

        <circle
          cx="770"
          cy="17"
          r="17"
          fill="#f8dba3"
          opacity="0.88"
        />

        <g className="ml-clouds" opacity="0.4" fill="#c5e4eb">
          <path d="M375 38 C380 25 400 22 410 32 C419 17 445 21 450 35 C466 33 475 43 474 49 H375Z" />

          <path
            d="M620 51 C628 39 645 40 652 47 C660 31 685 34 688 49 C704 46 711 55 710 60 H620Z"
            opacity="0.35"
          />
        </g>

        {/* Ocean water layers */}
        <rect y="76" width="1000" height="101" fill={`url(#${rawId}-surface)`} />
        <rect y="177" width="1000" height="93" fill={`url(#${rawId}-twilight)`} />
        <rect y="270" width="1000" height="90" fill={`url(#${rawId}-midnight)`} />
        <rect y="360" width="1000" height="160" fill={`url(#${rawId}-abyss)`} />

        {/* Sunbeams */}
        <g className="ml-sunbeams" opacity="0.11">
          <path d="M740 76 L635 360 L705 360 L770 76Z" fill="#d4f2e8" />
          <path d="M790 76 L795 360 L840 360 L812 76Z" fill="#d4f2e8" />
          <path d="M820 76 L880 260 L910 260 L850 76Z" fill="#d4f2e8" />
        </g>

        {/* Surface waves: the wave profile itself changes over time */}
        <path
          d="M0 77 C55 67 105 87 160 77 S265 67 320 77 S425 87 480 77 S585 67 640 77 S745 87 800 77 S905 67 1000 77"
          fill="none"
          stroke="#b4edf0"
          strokeWidth="3"
          opacity="0.85"
          className="ml-surface-wave"
        >
          <animate
            attributeName="d"
            dur="5.5s"
            repeatCount="indefinite"
            keyTimes="0;0.5;1"
            values="
              M0 77 C55 67 105 87 160 77 S265 67 320 77 S425 87 480 77 S585 67 640 77 S745 87 800 77 S905 67 1000 77;
              M0 77 C55 87 105 67 160 77 S265 87 320 77 S425 67 480 77 S585 87 640 77 S745 67 800 77 S905 87 1000 77;
              M0 77 C55 67 105 87 160 77 S265 67 320 77 S425 87 480 77 S585 67 640 77 S745 87 800 77 S905 67 1000 77
            "
          />
        </path>

        <path
          d="M0 85 C55 79 105 91 160 85 S265 79 320 85 S425 91 480 85 S585 79 640 85 S745 91 800 85 S905 79 1000 85"
          fill="none"
          stroke="#8ed5e0"
          strokeWidth="1.5"
          opacity="0.42"
        >
          <animate
            attributeName="d"
            dur="7s"
            repeatCount="indefinite"
            values="
              M0 85 C55 79 105 91 160 85 S265 79 320 85 S425 91 480 85 S585 79 640 85 S745 91 800 85 S905 79 1000 85;
              M0 85 C55 91 105 79 160 85 S265 91 320 85 S425 79 480 85 S585 91 640 85 S745 79 800 85 S905 91 1000 85;
              M0 85 C55 79 105 91 160 85 S265 79 320 85 S425 91 480 85 S585 79 640 85 S745 91 800 85 S905 79 1000 85
            "
          />
        </path>

        {/* Distributed bubbles with different release positions and timing */}
        <g fill="#a8e8ef">
          <circle cx="100" cy="230" r="3" className="ml-bubble ml-bubble-1" />
          <circle cx="190" cy="285" r="2.5" className="ml-bubble ml-bubble-2" />
          <circle cx="300" cy="220" r="3.5" className="ml-bubble ml-bubble-3" />
          <circle cx="380" cy="320" r="2.8" className="ml-bubble ml-bubble-4" />
          <circle cx="470" cy="245" r="3" className="ml-bubble ml-bubble-5" />
          <circle cx="560" cy="320" r="2.5" className="ml-bubble ml-bubble-6" />
          <circle cx="650" cy="250" r="3.5" className="ml-bubble ml-bubble-7" />
          <circle cx="740" cy="330" r="2.5" className="ml-bubble ml-bubble-8" />
          <circle cx="820" cy="230" r="3" className="ml-bubble ml-bubble-9" />
          <circle cx="900" cy="310" r="2.8" className="ml-bubble ml-bubble-10" />
          <circle cx="960" cy="190" r="2.5" className="ml-bubble ml-bubble-11" />
          <circle cx="230" cy="170" r="3" className="ml-bubble ml-bubble-12" />
        </g>

        {/* Surface labels */}
        <g fill="#e0f4f6" fontSize="12" opacity="0.65" letterSpacing="1.5">
          <text x="28" y="111">COASTAL WATER</text>
          <text x="420" y="111">PELAGIC WATER</text>
          <text x="820" y="111">OFFSHORE</text>
        </g>

        {/* Seafloor profile */}
        <path
          d="M0 354 C85 352 165 352 250 370 C315 384 347 423 390 445 C440 463 520 460 560 460 C650 460 710 461 740 460 C785 459 808 438 830 430 C868 420 880 449 910 480 C945 502 970 504 1000 510 L1000 520 L0 520Z"
          fill={`url(#${rawId}-floor)`}
          stroke="#526e77"
          strokeWidth="2"
        />

        <path
          d="M0 354 C85 352 165 352 250 370 C315 384 347 423 390 445 C440 463 520 460 560 460 C650 460 710 461 740 460 C785 459 808 438 830 430 C868 420 880 449 910 480"
          fill="none"
          stroke="#8ca9a9"
          strokeWidth="2"
          opacity="0.45"
        />

        {/* Seafloor texture stays static */}
        <g fill="#8fa7a5" opacity="0.14">
          <ellipse cx="95" cy="375" rx="45" ry="5" />
          <ellipse cx="300" cy="412" rx="34" ry="4" />
          <ellipse cx="530" cy="475" rx="55" ry="5" />
          <ellipse cx="720" cy="473" rx="44" ry="4" />
          <ellipse cx="926" cy="499" rx="31" ry="4" />
        </g>

        {/* Water-column boundaries */}
        <g fill="none" stroke="#9edce1" opacity="0.17" strokeDasharray="4 9">
          <path d="M0 177 H1000" />
          <path d="M0 270 H1000" />
          <path d="M0 360 H1000" />
        </g>

        <g fontSize="11" fill="#d7eef2" opacity="0.48">
          <text x="18" y="150">SUNLIT</text>
          <text x="18" y="246">TWILIGHT</text>
          <text x="18" y="336">MIDNIGHT</text>
          <text x="18" y="410">ABYSSAL</text>
        </g>

        {/* Thermocline: subtle continuous contour, not a moving dashed line */}
        <path
          d="M0 188 C130 179 190 202 315 190 S520 177 650 191 S850 201 1000 187"
          fill="none"
          stroke="#8ed8e2"
          strokeWidth="1.5"
          opacity="0.25"
        />

        {/* Thermal anomaly overlay */}
        {layers.thermal && (
          <g>
            <path
              d="M0 95 C130 105 220 86 340 107 C445 124 500 104 620 115 L620 165 C500 157 420 173 320 158 C210 143 105 168 0 148Z"
              fill={`url(#${rawId}-heat)`}
              className="ml-thermal"
            />

            <g
              fill="none"
              stroke="#f3a078"
              strokeWidth="1.7"
              opacity="0.48"
              className="ml-thermal-contours"
            >
              <path d="M35 132 C120 108 192 148 275 124 S430 105 510 130" />
              <path d="M120 153 C200 131 256 155 340 140 S467 129 540 145" />
            </g>

            <g
              fill="#ffc29e"
              fontSize="10"
              letterSpacing="1.3"
              opacity="0.8"
            >
              <text x="320" y="135">THERMAL ANOMALY LAYER</text>
            </g>
          </g>
        )}

        {/* Ocean circulation: curved streamlines and travelling tracers */}
        {layers.currents && (
          <g className="ml-current-system">
            {/* Shallow current ribbon */}
            <path
              d="M55 215 C145 185 210 225 300 211 S450 192 545 220"
              fill="none"
              stroke="#86dce5"
              strokeWidth="11"
              opacity="0.065"
              strokeLinecap="round"
            />

            <path
              d="M55 215 C145 185 210 225 300 211 S450 192 545 220"
              fill="none"
              stroke="#9ce4e8"
              strokeWidth="1.7"
              opacity="0.34"
              strokeLinecap="round"
            />

            <circle r="4" fill="#d1fbf5">
              <animateMotion
                dur="10s"
                repeatCount="indefinite"
                path="M55 215 C145 185 210 225 300 211 S450 192 545 220"
              />
            </circle>

            <circle r="2.6" fill="#b5f3f0" opacity="0.85">
              <animateMotion
                begin="-4s"
                dur="10s"
                repeatCount="indefinite"
                path="M55 215 C145 185 210 225 300 211 S450 192 545 220"
              />
            </circle>

            {/* Offshore current */}
            <path
              d="M420 245 C500 226 560 263 640 245 S790 220 900 250"
              fill="none"
              stroke="#76d8e5"
              strokeWidth="12"
              opacity="0.055"
              strokeLinecap="round"
            />

            <path
              d="M420 245 C500 226 560 263 640 245 S790 220 900 250"
              fill="none"
              stroke="#8edce8"
              strokeWidth="1.7"
              opacity="0.32"
              strokeLinecap="round"
            />

            <circle r="4" fill="#c8fbf7">
              <animateMotion
                dur="13s"
                repeatCount="indefinite"
                path="M420 245 C500 226 560 263 640 245 S790 220 900 250"
              />
            </circle>

            <circle r="2.5" fill="#a8e8ef">
              <animateMotion
                begin="-5s"
                dur="13s"
                repeatCount="indefinite"
                path="M420 245 C500 226 560 263 640 245 S790 220 900 250"
              />
            </circle>

            {/* Deeper current */}
            <path
              d="M220 300 C290 279 340 309 390 324 S500 343 560 322"
              fill="none"
              stroke="#72bedb"
              strokeWidth="8"
              opacity="0.055"
              strokeLinecap="round"
            />

            <path
              d="M220 300 C290 279 340 309 390 324 S500 343 560 322"
              fill="none"
              stroke="#83c9df"
              strokeWidth="1.5"
              opacity="0.28"
              strokeLinecap="round"
            />

            <circle r="3.2" fill="#b5eaf1">
              <animateMotion
                dur="12s"
                repeatCount="indefinite"
                path="M220 300 C290 279 340 309 390 324 S500 343 560 322"
              />
            </circle>

            {/* Slow deep-water flow */}
            <path
              d="M565 365 C645 343 710 362 780 381"
              fill="none"
              stroke="#65b8d0"
              strokeWidth="8"
              opacity="0.045"
              strokeLinecap="round"
            />

            <path
              d="M565 365 C645 343 710 362 780 381"
              fill="none"
              stroke="#78c5d8"
              strokeWidth="1.4"
              opacity="0.24"
              strokeLinecap="round"
            />

            <circle r="3" fill="#a8dce9">
              <animateMotion
                dur="17s"
                repeatCount="indefinite"
                path="M565 365 C645 343 710 362 780 381"
              />
            </circle>
          </g>
        )}

        {/* Coastal and shelf habitats */}
        {layers.habitats && (
          <g>
            {/* Mangroves */}
            <g className="ml-mangrove-sway">
              <g
                stroke="#6ec3a6"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              >
                <path d="M28 354 V318 M28 331 L12 311 M28 329 L44 308 M12 311 L8 298 M44 308 L52 294" />
                <path d="M62 354 V323 M62 338 L48 321 M62 333 L76 315" />
              </g>

              <g fill="#4eaf91" opacity="0.9">
                <ellipse cx="17" cy="308" rx="15" ry="9" />
                <ellipse cx="43" cy="303" rx="16" ry="9" />
                <ellipse cx="62" cy="317" rx="18" ry="9" />
              </g>
            </g>

            {/* Seagrass */}
            <g className="ml-seagrass-sway">
              <g
                stroke="#65c1a3"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              >
                <path d="M90 358 Q77 331 81 317" />
                <path d="M98 359 Q94 332 110 319" />
                <path d="M104 360 Q112 338 124 331" />
                <path d="M130 362 Q121 335 139 317" />
                <path d="M141 363 Q146 340 157 329" />
              </g>
            </g>

            {/* Coral reef: very subtle movement */}
            <g className="ml-coral-sway">
              <CoralShape x={190} y={366} />
              <CoralShape x={222} y={370} />
              <CoralShape x={252} y={382} />
            </g>

            {/* Kelp forest */}
            <g className="ml-kelp-sway">
              <g
                stroke="#62b99d"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              >
                <path d="M307 395 Q290 355 302 326 Q315 303 300 285" />
                <path d="M325 401 Q339 361 326 340 Q316 315 339 292" />
                <path d="M346 420 Q356 390 350 367 Q343 345 362 330" />
              </g>

              <g fill="#70c5a5" opacity="0.85">
                <ellipse cx="299" cy="316" rx="6" ry="15" transform="rotate(-25 299 316)" />
                <ellipse cx="307" cy="298" rx="6" ry="14" transform="rotate(20 307 298)" />
                <ellipse cx="338" cy="319" rx="6" ry="14" transform="rotate(20 338 319)" />
                <ellipse cx="351" cy="356" rx="6" ry="13" transform="rotate(-15 351 356)" />
              </g>
            </g>

            {/* Hydrothermal vent */}
            <g>
              <path
                d="M850 448 L857 426 L866 438 L878 410 L886 447"
                fill="none"
                stroke="#a2a9a1"
                strokeWidth="7"
                strokeLinecap="round"
              />

              <g
                className="ml-vent-plume"
                fill="none"
                stroke="#d6a978"
                strokeWidth="3"
                opacity="0.65"
                strokeLinecap="round"
              >
                <path d="M875 432 C865 417 888 404 876 391" />
                <path d="M860 428 C850 412 866 400 860 389" />
              </g>

              <circle
                cx="860"
                cy="390"
                r="4"
                fill="#d4a76b"
                opacity="0.7"
                className="ml-vent-bubble ml-vent-bubble-first"
              />

              <circle
                cx="876"
                cy="385"
                r="3"
                fill="#d4a76b"
                opacity="0.55"
                className="ml-vent-bubble ml-vent-bubble-second"
              />
            </g>
          </g>
        )}

        {/* Marine life */}
        {layers.life && (
          <g>
            {/* Sardine school: forward movement along a curved path */}
            <g className="ml-school-track">
              <animateMotion
                path="M0 0 C45 -12 85 12 130 0 S210 -12 260 0"
                dur="34s"
                repeatCount="indefinite"
                rotate="auto"
              />

              <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.08;0.88;1"
                dur="34s"
                repeatCount="indefinite"
              />

              <g className="ml-school-bob">
                <FishShape x={170} y={145} scale={0.65} />
                <FishShape x={198} y={132} scale={0.55} />
                <FishShape x={221} y={151} scale={0.7} />
                <FishShape x={247} y={137} scale={0.52} />
                <FishShape x={272} y={153} scale={0.55} />
              </g>
            </g>

            {/* Open-ocean school */}
            <g className="ml-open-fish-track">
              <animateMotion
                path="M0 0 C35 -9 75 8 120 0"
                dur="27s"
                repeatCount="indefinite"
                rotate="auto"
              />

              <animate
                attributeName="opacity"
                values="0;0.9;0.9;0"
                keyTimes="0;0.08;0.9;1"
                dur="27s"
                repeatCount="indefinite"
              />

              <g className="ml-school-bob">
                <FishShape x={480} y={180} scale={0.8} color="#aadce6" />
                <FishShape x={520} y={193} scale={0.65} color="#aadce6" />
                <FishShape x={553} y={178} scale={0.7} color="#aadce6" />
              </g>
            </g>

            {/* Distant fish swimming in the opposite direction */}
            <g className="ml-distant-fish-track">
              <animateMotion
                path="M0 0 C-35 -9 -75 9 -115 0"
                dur="30s"
                repeatCount="indefinite"
                rotate="auto"
              />

              <animate
                attributeName="opacity"
                values="0;0.8;0.8;0"
                keyTimes="0;0.08;0.9;1"
                dur="30s"
                repeatCount="indefinite"
              />

              <FishShape x={718} y={215} scale={0.8} color="#a3d1df" />
            </g>

            {/* Whale: long, slow glide */}
            <g className="ml-whale-track">
              <animateMotion
                path="M0 0 C18 -5 42 -7 65 -2"
                dur="24s"
                repeatCount="indefinite"
              />

              <animate
                attributeName="opacity"
                values="0;0.65;0.65;0"
                keyTimes="0;0.08;0.9;1"
                dur="24s"
                repeatCount="indefinite"
              />

              <g transform="translate(610 205)" fill="#6eaabc">
                <path d="M-70 0 C-48 -24 12 -27 52 -6 C62 -2 70 -9 80 -21 C80 -4 76 7 66 15 C50 18 42 11 31 12 C-3 29 -46 24 -70 0Z" />
                <path d="M-10 19 L5 33 L15 17Z" />
                <circle cx="47" cy="-7" r="2" fill="#0a3046" />
              </g>
            </g>

            {/* Sea turtle: steady forward swim */}
            <g className="ml-turtle-track">
              <animateMotion
                path="M0 0 C15 -5 32 -7 48 -2"
                dur="25s"
                repeatCount="indefinite"
              />

              <animate
                attributeName="opacity"
                values="0;0.8;0.8;0"
                keyTimes="0;0.08;0.9;1"
                dur="25s"
                repeatCount="indefinite"
              />

              <g transform="translate(145 212)" fill="#5bbca4">
                <ellipse cx="0" cy="0" rx="21" ry="12" fill="#458f83" />
                <path d="M-12 -4 L-30 -18 L-24 -2 L-14 4Z" />
                <path d="M12 -4 L29 -17 L25 -1 L14 4Z" />
                <path d="M-8 8 L-21 20 L-12 17 L-3 9Z" />
                <path d="M9 8 L19 19 L13 16 L4 9Z" />
                <circle cx="22" cy="-2" r="4" />
                <path d="M-4 -10 Q0 -14 5 -10 L8 6 Q0 11 -8 6Z" fill="#8bcab3" />
              </g>
            </g>

            {/* Jellyfish: vertical floating and gentle pulsing */}
            <g className="ml-jellyfish-track">
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0; 0 -12; 0 -4; 0 0"
                dur="7s"
                repeatCount="indefinite"
              />

              <g transform="translate(748 294)" fill="#94b6e4" opacity="0.55">
                <path d="M-18 0 C-21 -23 -8 -35 0 -35 C15 -35 23 -20 18 0 Q0 12 -18 0Z" />
                <path
                  d="M-12 3 Q-20 20 -14 28 M-3 4 Q-7 20 -3 32 M8 4 Q15 21 10 30 M15 3 Q24 17 20 25"
                  fill="none"
                  stroke="#aec7ed"
                  strokeWidth="2"
                />
              </g>
            </g>

            {/* Deep-sea anglerfish: slow hovering */}
            <g className="ml-angler-track">
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0; 0 -6; 0 1; 0 0"
                dur="8s"
                repeatCount="indefinite"
              />

              <g transform="translate(820 395)" fill="#91aabd" opacity="0.64">
                <path d="M-28 0 C-15 -17 14 -17 27 -2 C16 14 -13 16 -28 0Z" />
                <path d="M-25 0 L-42 -12 L-40 1 L-42 12Z" />
                <circle cx="15" cy="-5" r="3" fill="#d6b87b" />
                <path
                  d="M4 -14 Q15 -32 6 -39"
                  fill="none"
                  stroke="#9eb8ca"
                  strokeWidth="2"
                />
                <circle
                  cx="6"
                  cy="-41"
                  r="4"
                  fill="#f3d99b"
                  className="ml-angler-lure"
                />
              </g>
            </g>

            {/* Small deep benthic organisms */}
            <g fill="#80b9b6" opacity="0.45" className="ml-benthic-life">
              <circle cx="680" cy="451" r="5" />
              <circle cx="696" cy="447" r="3" />
              <circle cx="710" cy="454" r="4" />
              <circle cx="741" cy="451" r="3" />
            </g>
          </g>
        )}

        {/* Oxygen and nutrient context */}
        {layers.chemistry && (
          <g>
            {/* Dissolved-oxygen water mass: curved band, not an isolated ellipse */}
            <path
              d="M355 277 C420 247 478 251 535 271 C590 291 650 269 720 291 L720 334 C650 315 595 338 540 319 C480 299 420 323 355 325Z"
              fill={`url(#${rawId}-oxygen-band)`}
            />

            {/* Oxygen distribution contours */}
            <g
              fill="none"
              stroke="#a2e2df"
              strokeWidth="1.5"
              opacity="0.34"
            >
              <path d="M365 284 C425 257 485 260 540 280 S650 279 710 299" />
              <path d="M380 309 C435 288 482 290 535 309 S635 302 700 319" />
            </g>

            {/* Oxygen tracers moving along the water mass */}
            <g fill="#b8f4ed">
              <circle r="3.2">
                <animateMotion
                  dur="13s"
                  repeatCount="indefinite"
                  path="M365 284 C425 257 485 260 540 280 S650 279 710 299"
                />
              </circle>

              <circle r="2.4" opacity="0.8">
                <animateMotion
                  begin="-4s"
                  dur="13s"
                  repeatCount="indefinite"
                  path="M365 284 C425 257 485 260 540 280 S650 279 710 299"
                />
              </circle>

              <circle r="2.8" opacity="0.7">
                <animateMotion
                  begin="-7s"
                  dur="13s"
                  repeatCount="indefinite"
                  path="M380 309 C435 288 482 290 535 309 S635 302 700 319"
                />
              </circle>
            </g>

            {/* Nutrient-rich upwelling: water moves upward from depth */}
            <g
              fill="none"
              stroke="#91d8b7"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.48"
            >
              <path d="M455 393 C438 357 447 314 474 265" />
              <path d="M510 399 C494 365 500 319 523 275" />
            </g>

            {/* Direction indicators */}
            <g fill="#9ee3c1" opacity="0.75">
              <path d="M474 256 L465 271 L478 269Z" />
              <path d="M523 266 L514 281 L527 279Z" />
            </g>

            {/* Nutrient tracers following the upward flow */}
            <g fill="#b8f0c8">
              <circle r="3.2">
                <animateMotion
                  dur="8s"
                  repeatCount="indefinite"
                  path="M455 393 C438 357 447 314 474 265"
                />
              </circle>

              <circle r="2.6">
                <animateMotion
                  begin="-2.5s"
                  dur="8s"
                  repeatCount="indefinite"
                  path="M455 393 C438 357 447 314 474 265"
                />
              </circle>

              <circle r="3">
                <animateMotion
                  begin="-4s"
                  dur="9s"
                  repeatCount="indefinite"
                  path="M510 399 C494 365 500 319 523 275"
                />
              </circle>
            </g>

            {/* Context labels */}
            <g fontSize="10" letterSpacing="1" fill="#c8f1e9">
              <text x="568" y="294" opacity="0.86">DISSOLVED O₂</text>
              <text x="415" y="239" opacity="0.85">UPWELLING</text>
              <text x="390" y="375" opacity="0.68">NUTRIENT-RICH WATER</text>
            </g>
          </g>
        )}

        {/* Human activity and fishing pressure */}
        {layers.human && (
          <g>
            {/* Fishing vessel with its hull at the water surface */}
            <g className="ml-vessel-motion">
              <g transform="translate(550 58)">
                <path
                  d="M0 12 H105 L92 25 H16Z"
                  fill="#c5dce0"
                  stroke="#e0eeee"
                  strokeWidth="1"
                />

                <rect x="36" y="-1" width="30" height="13" fill="#dcebed" />
                <rect x="46" y="-11" width="10" height="10" fill="#e5f0ed" />
                <path
                  d="M53 -14 V-23"
                  stroke="#c4e1e5"
                  strokeWidth="2"
                />
                <circle cx="57" cy="-22" r="2" fill="#f3d99b" />

                <rect x="41" y="3" width="7" height="5" fill="#397286" />
                <rect x="53" y="3" width="7" height="5" fill="#397286" />
              </g>
            </g>

            {/* Wake behind the vessel */}
            <g
              fill="none"
              stroke="#c3ebed"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.38"
            >
              <path d="M510 82 Q530 89 550 84" />
              <path d="M520 89 Q540 94 558 89" opacity="0.6" />
            </g>

            {/* Towing cable connects vessel to net */}
            <path
              d="M655 80 C665 105 675 127 680 155"
              fill="none"
              stroke="#d1e2d9"
              strokeWidth="1.8"
              opacity="0.7"
            />

            {/* Midwater trawl net */}
            <path
              d={trawlNetPath}
              fill="#d2e7e5"
              fillOpacity="0.07"
              stroke="#d1e2d9"
              strokeWidth="1.7"
              opacity="0.82"
            />

            {/* Net mesh clipped to the net shape */}
            <g
              clipPath={`url(#${rawId}-trawl-clip)`}
              fill="none"
              stroke="#d1e2d9"
              strokeWidth="1"
              opacity="0.4"
            >
              <path d="M680 145 L750 265" />
              <path d="M694 145 L766 255" />
              <path d="M710 151 L780 240" />
              <path d="M725 158 L790 226" />
              <path d="M674 178 Q722 165 766 202" />
              <path d="M685 205 Q727 190 777 225" />
              <path d="M700 230 Q738 214 770 245" />
            </g>

            {/* Net label with a leader line */}
            <path
              d="M773 238 L796 264 H815"
              fill="none"
              stroke="#d1e2d9"
              strokeWidth="1"
              opacity="0.55"
            />

            <g fill="#e1f0e8" fontSize="10" letterSpacing="0.8">
              <text x="820" y="267" opacity="0.82">MIDWATER TRAWL</text>
              <text x="565" y="48" opacity="0.7">FISHING VESSEL</text>
            </g>

            {/* Floating debris close to the surface */}
            <g className="ml-debris-drift" fill="#e2c58b" opacity="0.78">
              <rect
                x="380"
                y="102"
                width="6"
                height="13"
                rx="2"
                transform="rotate(24 380 102)"
              />
              <rect
                x="413"
                y="115"
                width="5"
                height="11"
                rx="2"
                transform="rotate(-18 413 115)"
              />
              <circle cx="448" cy="101" r="2.5" />
            </g>

            <text
              x="365"
              y="137"
              fill="#e1f0e8"
              fontSize="10"
              letterSpacing="0.8"
              opacity="0.7"
            >
              FLOATING DEBRIS
            </text>
          </g>
        )}

        {/* Region dividers */}
        <g stroke="#d7f0f1" opacity="0.12" strokeDasharray="3 8">
          <path d="M250 100 V350" />
          <path d="M460 100 V430" />
          <path d="M790 100 V430" />
        </g>

        {/* Region captions */}
        <g fill="#e8f8fa" fontSize="10" opacity="0.55" letterSpacing="1.1">
          <text x="65" y="337">COASTAL HABITATS</text>
          <text x="285" y="425">CONTINENTAL SLOPE</text>
          <text x="545" y="446">ABYSSAL PLAIN</text>
          <text x="880" y="469">TRENCH</text>
        </g>

        {/* Observation marker: static until the user moves it */}
        <g pointerEvents="none">
          <path
            d={`M${marker.x} 93 V${marker.y - 17}`}
            stroke="#f9e7b2"
            strokeWidth="1.4"
            strokeDasharray="4 6"
            opacity="0.7"
          />

          <path
            d={`M${marker.x - 22} ${marker.y} H${marker.x + 22}`}
            stroke="#f9e7b2"
            strokeWidth="1"
            opacity="0.65"
          />

          <path
            d={`M${marker.x} ${marker.y - 22} V${marker.y + 22}`}
            stroke="#f9e7b2"
            strokeWidth="1"
            opacity="0.65"
          />

          <circle
            cx={marker.x}
            cy={marker.y}
            r="19"
            fill="#f4d89d"
            fillOpacity="0.08"
            stroke="#f4d89d"
            strokeWidth="1.5"
            className="ml-marker-ring"
          />

          <circle
            cx={marker.x}
            cy={marker.y}
            r="5"
            fill="#fff0bd"
            filter={`url(#${rawId}-glow)`}
          />

          <rect
            x={clamp(marker.x + 14, 15, 835)}
            y={clamp(marker.y - 38, 98, 460)}
            width="150"
            height="24"
            rx="12"
            fill="#08283a"
            stroke="#f4d89d"
            strokeOpacity="0.4"
          />

          <text
            x={clamp(marker.x + 26, 27, 847)}
            y={clamp(marker.y - 22, 114, 476)}
            fill="#f8e8c1"
            fontSize="10"
            letterSpacing="1.2"
          >
            OBSERVATION POINT
          </text>
        </g>
      </svg>
    </div>
  );
}

export function SardineRunSpotlight({
  onOpenBooking,
}: SardineRunSpotlightProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [marker, setMarker] = useState<MarkerPosition>({
    x: 145,
    y: 160,
  });

  const [layers, setLayers] =
    useState<Record<LayerId, boolean>>(INITIAL_LAYERS);

  const [processFocus, setProcessFocus] = useState<ProcessId>("mhw");
  const [isPlaying, setIsPlaying] = useState(true);
  const [dragging, setDragging] = useState(false);

  const activeRegion = regionFromX(marker.x);
  const activeWaterZone = waterZoneFromY(marker.y);

  const depthPercent = clamp(
    Math.round(
      ((marker.y - 110) / Math.max(1, seabedAt(marker.x) - 128)) * 100,
    ),
    0,
    100,
  );

  const activeProcess =
    PROCESSES.find((process) => process.id === processFocus) ?? PROCESSES[0];

  const pointerToMarker = (event: ReactPointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;

    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = clamp(
      ((event.clientX - rect.left) / rect.width) * 1000,
      18,
      982,
    );

    const y = clamp(
      ((event.clientY - rect.top) / rect.height) * 520,
      110,
      seabedAt(x) - 18,
    );

    setMarker({ x, y });
  };

  const startDragging = (event: ReactPointerEvent<SVGSVGElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    pointerToMarker(event);
  };

  const moveFromPointer = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    pointerToMarker(event);
  };

  const stopDragging = (event: ReactPointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;

    if (svg?.hasPointerCapture(event.pointerId)) {
      svg.releasePointerCapture(event.pointerId);
    }

    setDragging(false);
  };

  const toggleLayer = (layer: LayerId) => {
    setLayers((current) => ({
      ...current,
      [layer]: !current[layer],
    }));
  };

  const chooseRegion = (regionId: RegionId) => {
    const region = REGIONS.find((item) => item.id === regionId);
    if (!region) return;

    setMarker({
      x: region.center,
      y: Math.min(region.markerY, seabedAt(region.center) - 18),
    });
  };

  const chooseWaterZone = (zoneId: string) => {
    const zone = WATER_ZONES.find((item) => item.id === zoneId);
    if (!zone) return;

    const yByZone: Record<string, number> = {
      sunlight: 145,
      twilight: 225,
      midnight: 310,
      abyssal: 405,
      hadal: 450,
    };

    const targetY = yByZone[zone.id] ?? 145;

    const targetX =
      zone.id === "hadal"
        ? 930
        : zone.id === "abyssal"
          ? 650
          : marker.x;

    setMarker({
      x: targetX,
      y: Math.min(targetY, seabedAt(targetX) - 18),
    });
  };

  const selectProcess = (id: ProcessId) => {
    const process = PROCESSES.find((item) => item.id === id);
    if (!process) return;

    setProcessFocus(id);

    setLayers((current) => ({
      ...current,
      [process.layer]: true,
    }));
  };

  const resetExplorer = () => {
    setMarker({ x: 145, y: 160 });
    setLayers(INITIAL_LAYERS);
    setProcessFocus("mhw");
    setIsPlaying(true);
  };

  return (
    <section
      id="ocean-intelligence"
      className="relative overflow-hidden bg-[#061b2a] px-4 py-20 text-white sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute -left-52 top-20 h-[460px] w-[460px] rounded-full bg-cyan-400/[0.055] blur-[110px]" />
      <div className="pointer-events-none absolute -right-52 bottom-0 h-[460px] w-[460px] rounded-full bg-blue-500/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
              <Waves size={15} />
              Marine ecosystem explorer
            </div>

            <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              One ocean.
              <span className="block text-cyan-200/80">
                Countless connected systems.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-slate-300/75 lg:justify-self-end">
            Explore the relationship between ocean conditions, marine life,
            underwater habitats and environmental pressures — from coastal
            ecosystems to the deepest ocean trenches.
          </p>
        </div>

        {/* Main interactive explorer */}
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(310px,0.75fr)]">
          <div className="min-w-0 rounded-[26px] border border-white/10 bg-[#09283a]/80 p-3 shadow-[0_28px_90px_rgba(0,0,0,0.2)] sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-200/80">
                  Interactive field view
                </div>

                <div className="mt-1 text-xs text-slate-400">
                  Drag anywhere in the ocean to move the observation point.
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((value) => !value)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200 transition hover:border-cyan-200/30 hover:bg-cyan-200/[0.08]"
                  aria-label={
                    isPlaying ? "Pause ocean animation" : "Play ocean animation"
                  }
                  aria-pressed={isPlaying}
                >
                  {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                  {isPlaying ? "Pause motion" : "Play motion"}
                </button>

                <button
                  type="button"
                  onClick={resetExplorer}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200 transition hover:border-cyan-200/30 hover:bg-cyan-200/[0.08]"
                  aria-label="Reset explorer"
                >
                  <RotateCcw size={13} />
                  Reset
                </button>
              </div>
            </div>

            <OceanScene
              marker={marker}
              layers={layers}
              isPlaying={isPlaying}
              dragging={dragging}
              svgRef={svgRef}
              onPointerDown={startDragging}
              onPointerMove={moveFromPointer}
              onPointerUp={stopDragging}
            />

            {/* Scene interaction controls */}
            <div className="mt-4 grid gap-4 rounded-2xl border border-white/[0.08] bg-[#061e2e]/75 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="ocean-depth"
                    className="text-xs font-semibold text-slate-200"
                  >
                    Observation depth
                  </label>

                  <span className="text-xs tabular-nums text-cyan-200">
                    {depthPercent}% relative depth
                  </span>
                </div>

                <input
                  id="ocean-depth"
                  type="range"
                  min="0"
                  max="100"
                  value={depthPercent}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    const floor = seabedAt(marker.x);
                    const y = 110 + (value / 100) * (floor - 128);

                    setMarker({
                      x: marker.x,
                      y: clamp(y, 110, floor - 18),
                    });
                  }}
                  className="ml-depth-slider w-full"
                />

                <div className="mt-2 flex justify-between text-[10px] uppercase tracking-wider text-slate-500">
                  <span>Surface</span>
                  <span>Seafloor</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Move size={15} className="text-cyan-200" />
                <span>Drag to explore</span>
              </div>
            </div>

            {/* Compact map overlays */}
            <details className="group mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#061e2e]/75">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 transition hover:bg-white/[0.025]">
                <div className="flex items-center gap-2.5">
                  <Layers size={15} className="text-cyan-200" />
                  <span className="text-xs font-semibold text-slate-200">
                    Map overlays
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[10px] tabular-nums text-slate-400">
                    {Object.values(layers).filter(Boolean).length} of 6 active
                  </span>

                  <ChevronRight
                    size={15}
                    className="text-slate-400 transition-transform group-open:rotate-90"
                  />
                </div>
              </summary>

              <div className="grid grid-cols-2 gap-2 border-t border-white/[0.08] p-3 sm:grid-cols-3">
                {(
                  [
                    ["thermal", "Thermal patterns", Thermometer],
                    ["currents", "Ocean currents", Wind],
                    ["life", "Marine life", Fish],
                    ["habitats", "Habitats", Leaf],
                    ["chemistry", "Oxygen & nutrients", Droplets],
                    ["human", "Human pressures", Anchor],
                  ] as const
                ).map(([id, label, Icon]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleLayer(id)}
                    aria-pressed={layers[id]}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-3 text-left text-[11px] transition ${layers[id]
                        ? "border-cyan-200/30 bg-cyan-300/[0.09] text-cyan-100"
                        : "border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-white/20 hover:text-slate-200"
                      }`}
                  >
                    <Icon size={14} />
                    <span>{label}</span>

                    <span
                      className={`ml-auto h-1.5 w-1.5 shrink-0 rounded-full ${layers[id] ? "bg-cyan-300" : "bg-slate-600"
                        }`}
                    />
                  </button>
                ))}
              </div>
            </details>
          </div>

          {/* Observation information panel */}
          <aside className="flex min-w-0 flex-col gap-4">
            <div className="rounded-[24px] border border-white/10 bg-[#09283a]/80 p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-200/80">
                  <MapPin size={14} />
                  Observation panel
                </div>

                <span className="rounded-full bg-cyan-200/10 px-2.5 py-1 text-[10px] text-cyan-100">
                  Interactive
                </span>
              </div>

              <div className="text-2xl font-semibold tracking-tight text-white">
                {activeRegion.label}
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-300/75">
                {activeRegion.description}
              </p>

              <div className="my-5 h-px bg-white/10" />

              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Water-column zone
              </div>

              <div className="mt-2 flex items-start justify-between gap-3">
                <div>
                  <div className="text-lg font-medium text-white">
                    {activeWaterZone.label}
                  </div>

                  <div className="mt-1 text-xs text-slate-400">
                    {activeWaterZone.scientific}
                  </div>
                </div>

                <span className="rounded-lg border border-cyan-200/15 bg-cyan-200/[0.06] px-3 py-2 text-xs text-cyan-100">
                  {activeWaterZone.range}
                </span>
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-400">
                {activeWaterZone.description}
              </p>

              <div className="mt-4">
                <label
                  htmlFor="water-zone"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500"
                >
                  Explore water-column zone
                </label>

                <select
                  id="water-zone"
                  value={activeWaterZone.id}
                  onChange={(event) => chooseWaterZone(event.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#061e2e] px-3 py-3 text-xs text-slate-200 outline-none transition focus:border-cyan-200/40 focus:ring-1 focus:ring-cyan-200/20"
                >
                  {WATER_ZONES.map((zone) => (
                    <option key={zone.id} value={zone.id}>
                      {zone.label} · {zone.range}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Explore this region
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeRegion.examples.map((example) => (
                    <span
                      key={example}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1.5 text-[10px] text-slate-300"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Region selector */}
            <div className="rounded-[24px] border border-white/10 bg-[#09283a]/80 p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-200">
                <Waves size={15} className="text-cyan-200" />
                Navigate ocean regions
              </div>

              <div className="grid grid-cols-2 gap-2">
                {REGIONS.map((region) => {
                  const selected = region.id === activeRegion.id;

                  return (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => chooseRegion(region.id)}
                      aria-pressed={selected}
                      className={`rounded-xl border px-3 py-3 text-left transition ${selected
                          ? "border-cyan-200/30 bg-cyan-200/[0.08]"
                          : "border-white/[0.08] bg-white/[0.025] hover:border-white/20"
                        }`}
                    >
                      <div
                        className={`text-xs font-medium ${selected ? "text-cyan-100" : "text-slate-300"
                          }`}
                      >
                        {region.short}
                      </div>

                      <div className="mt-1 text-[10px] text-slate-500">
                        {region.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        {/* Connected processes */}
        <div className="mt-8">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                <Activity size={14} />
                Connected ocean processes
              </div>

              <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                Explore what changes the marine ecosystem
              </h3>
            </div>

            <p className="max-w-md text-xs leading-5 text-slate-400">
              Choose a process to understand its relationship with ocean
              conditions and marine habitats.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESSES.map((process) => {
              const Icon = process.icon;
              const selected = process.id === processFocus;

              return (
                <button
                  key={process.id}
                  type="button"
                  onClick={() => selectProcess(process.id)}
                  aria-pressed={selected}
                  className={`rounded-2xl border p-4 text-left transition ${selected
                      ? "border-cyan-200/35 bg-cyan-200/[0.085]"
                      : "border-white/10 bg-[#09283a]/70 hover:border-white/20 hover:bg-[#0b3044]"
                    }`}
                >
                  <Icon
                    size={19}
                    className={selected ? "text-cyan-200" : "text-slate-400"}
                  />

                  <div className="mt-3 text-sm font-medium text-white">
                    {process.label}
                  </div>

                  <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500">
                    Explore process
                    <ChevronRight size={12} />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-3 grid gap-4 rounded-2xl border border-cyan-200/15 bg-[#09283a]/75 p-5 md:grid-cols-2">
            <div>
              <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-200/70">
                Selected process
              </div>

              <h4 className="text-lg font-semibold text-white">
                {activeProcess.label}
              </h4>

              <p className="mt-2 text-sm leading-6 text-slate-300/75">
                {activeProcess.description}
              </p>
            </div>

            <div className="md:border-l md:border-white/10 md:pl-5">
              <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                <Zap size={13} className="text-cyan-200" />
                Ecosystem connection
              </div>

              <p className="text-sm leading-6 text-slate-300/75">
                {activeProcess.connection}
              </p>

              <div className="mt-3 text-[10px] text-cyan-200/70">
                Related visual layer enabled automatically.
              </div>
            </div>
          </div>
        </div>

        {/* Scientific honesty and CTA */}
        <div className="mt-8 flex flex-col gap-5 rounded-[24px] border border-white/10 bg-[#09283a]/70 p-5 sm:p-6 md:flex-row md:items-center md:justify-between">
          <div className="flex max-w-3xl items-start gap-3">
            <Info size={18} className="mt-0.5 shrink-0 text-cyan-200" />

            <div>
              <div className="text-sm font-medium text-white">
                About this visualization
              </div>

              <p className="mt-1 text-xs leading-6 text-slate-400">
                This is an illustrative ecosystem model. Its positions,
                organisms, currents and overlays are not measurements from a
                real location. Live temperature, salinity, oxygen, species
                observations and marine heatwave alerts require verified
                datasets and a connected analysis pipeline.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking("Marine ecosystem exploration")}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-cyan-200 px-5 py-3 text-xs font-semibold text-[#062337] transition hover:bg-cyan-100"
          >
            Explore an expedition
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      <style jsx global>{`
        .ml-ocean-scene {
          display: block;
          background: #031c2b;
          user-select: none;
        }

        /* Surface and atmosphere */
        .ml-ocean-scene .ml-surface-wave {
          animation: surface-glimmer 4s ease-in-out infinite;
        }

        .ml-ocean-scene .ml-clouds {
          animation: cloud-drift 24s ease-in-out infinite alternate;
          transform-box: fill-box;
        }

        .ml-ocean-scene .ml-sun-glow {
          animation: sun-glow 6s ease-in-out infinite;
        }

        .ml-ocean-scene .ml-sunbeams {
          animation: sunlight-shimmer 6s ease-in-out infinite;
        }

        /* Bubbles: staggered release and varied rise speeds */
        .ml-ocean-scene .ml-bubble {
          opacity: 0;
          animation: bubble-rise 5.5s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .ml-ocean-scene .ml-bubble-1 {
          animation-delay: -1.1s;
          animation-duration: 5s;
        }

        .ml-ocean-scene .ml-bubble-2 {
          animation-delay: -3.2s;
          animation-duration: 4.5s;
        }

        .ml-ocean-scene .ml-bubble-3 {
          animation-delay: -2s;
          animation-duration: 5.2s;
        }

        .ml-ocean-scene .ml-bubble-4 {
          animation-delay: -4.1s;
          animation-duration: 4.8s;
        }

        .ml-ocean-scene .ml-bubble-5 {
          animation-delay: -0.6s;
          animation-duration: 5.8s;
        }

        .ml-ocean-scene .ml-bubble-6 {
          animation-delay: -2.8s;
          animation-duration: 4.9s;
        }

        .ml-ocean-scene .ml-bubble-7 {
          animation-delay: -1.7s;
          animation-duration: 5.4s;
        }

        .ml-ocean-scene .ml-bubble-8 {
          animation-delay: -3.7s;
          animation-duration: 4.4s;
        }

        .ml-ocean-scene .ml-bubble-9 {
          animation-delay: -2.3s;
          animation-duration: 5.6s;
        }

        .ml-ocean-scene .ml-bubble-10 {
          animation-delay: -0.9s;
          animation-duration: 4.7s;
        }

        .ml-ocean-scene .ml-bubble-11 {
          animation-delay: -4.3s;
          animation-duration: 5.1s;
        }

        .ml-ocean-scene .ml-bubble-12 {
          animation-delay: -1.4s;
          animation-duration: 4.6s;
        }

        /* Observation pointer: always independent of ocean playback */
        .ml-ocean-scene .ml-marker-ring {
          animation: marker-pulse 2.4s ease-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        /* Keep pointer pulse running even when ocean is paused */
        .ml-ocean-scene.is-paused .ml-marker-ring {
          animation-play-state: running !important;
        }

        @keyframes marker-pulse {
          0% {
            opacity: 0.9;
            transform: scale(0.85);
          }

          100% {
            opacity: 0;
            transform: scale(1.8);
          }
        }

        /* Fish tail beats */
        .ml-ocean-scene .ml-fish-tail {
          animation: fish-tail-beat 0.42s ease-in-out infinite alternate;
          transform-box: fill-box;
          transform-origin: 100% 50%;
        }

        .ml-ocean-scene .ml-school-bob {
          animation: school-bob 3.2s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        /* Marine vegetation */
        .ml-ocean-scene .ml-mangrove-sway,
        .ml-ocean-scene .ml-seagrass-sway,
        .ml-ocean-scene .ml-kelp-sway,
        .ml-ocean-scene .ml-coral-sway {
          transform-box: fill-box;
          transform-origin: 50% 100%;
        }

        .ml-ocean-scene .ml-mangrove-sway {
          animation: vegetation-sway 5.5s ease-in-out infinite alternate;
        }

        .ml-ocean-scene .ml-seagrass-sway {
          animation: vegetation-sway 3.8s ease-in-out infinite alternate;
        }

        .ml-ocean-scene .ml-kelp-sway {
          animation: kelp-sway 4.6s ease-in-out infinite alternate;
        }

        .ml-ocean-scene .ml-coral-sway {
          animation: coral-sway 6s ease-in-out infinite alternate;
        }

        /* Deep-sea vegetation and vent */
        .ml-ocean-scene .ml-vent-plume {
          animation: vent-rise 3.5s ease-in-out infinite alternate;
          transform-box: fill-box;
          transform-origin: center;
        }

        .ml-ocean-scene .ml-vent-bubble {
          animation: vent-bubble 3s ease-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .ml-ocean-scene .ml-vent-bubble-second {
          animation-delay: -1.5s;
        }

        /* Thermal and chemistry overlays */
        .ml-ocean-scene .ml-thermal {
          animation: thermal-breathe 5s ease-in-out infinite;
        }

        .ml-ocean-scene .ml-thermal-contours {
          animation: contour-breathe 5s ease-in-out infinite;
        }

        .ml-ocean-scene .ml-benthic-life {
          animation: benthic-pulse 4s ease-in-out infinite alternate;
        }

        .ml-ocean-scene .ml-angler-lure {
          animation: lure-glow 2.5s ease-in-out infinite;
        }

        /* Human activity */
        .ml-ocean-scene .ml-vessel-motion {
          animation: vessel-drift 7s ease-in-out infinite alternate;
          transform-box: fill-box;
          transform-origin: center;
        }

        .ml-ocean-scene .ml-debris-drift {
          animation: debris-drift 8s ease-in-out infinite alternate;
          transform-box: fill-box;
          transform-origin: center;
        }

        /* Pause all CSS-driven environmental motion */
        .ml-ocean-scene.is-paused * {
          animation-play-state: paused !important;
        }

        /* Keyframes */
        @keyframes surface-glimmer {
          0%,
          100% {
            opacity: 0.7;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes cloud-drift {
          from {
            transform: translateX(-8px);
          }
          to {
            transform: translateX(15px);
          }
        }

        @keyframes sun-glow {
          0%,
          100% {
            opacity: 0.65;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes sunlight-shimmer {
          0%,
          100% {
            opacity: 0.07;
          }
          50% {
            opacity: 0.17;
          }
        }

        @keyframes bubble-rise {
          0% {
            transform: translate(0, 18px) scale(0.75);
            opacity: 0;
          }
          18% {
            opacity: 0.8;
          }
          55% {
            transform: translate(5px, -42px) scale(1);
            opacity: 0.7;
          }
          100% {
            transform: translate(-4px, -90px) scale(0.85);
            opacity: 0;
          }
        }

        @keyframes fish-tail-beat {
          from {
            transform: rotate(-17deg);
          }
          to {
            transform: rotate(17deg);
          }
        }

        @keyframes school-bob {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-3px);
          }
        }

        @keyframes vegetation-sway {
          from {
            transform: rotate(-1.5deg);
          }
          to {
            transform: rotate(1.5deg);
          }
        }

        @keyframes kelp-sway {
          from {
            transform: rotate(-3deg);
          }
          to {
            transform: rotate(3deg);
          }
        }

        @keyframes coral-sway {
          from {
            transform: rotate(-0.5deg);
          }
          to {
            transform: rotate(0.5deg);
          }
        }

        @keyframes vent-rise {
          from {
            transform: translateY(3px);
            opacity: 0.35;
          }
          to {
            transform: translateY(-7px);
            opacity: 0.8;
          }
        }

        @keyframes vent-bubble {
          0% {
            transform: translateY(6px);
            opacity: 0.2;
          }
          50% {
            opacity: 0.85;
          }
          100% {
            transform: translateY(-15px);
            opacity: 0;
          }
        }

        @keyframes thermal-breathe {
          0%,
          100% {
            opacity: 0.45;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes contour-breathe {
          0%,
          100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.7;
          }
        }

        @keyframes benthic-pulse {
          from {
            opacity: 0.3;
          }
          to {
            opacity: 0.65;
          }
        }

        @keyframes lure-glow {
          0%,
          100% {
            opacity: 0.45;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes vessel-drift {
          from {
            transform: translateX(-2px) translateY(0);
          }
          to {
            transform: translateX(3px) translateY(-1px);
          }
        }

        @keyframes debris-drift {
          from {
            transform: translate(-3px, 0) rotate(-1deg);
          }
          to {
            transform: translate(5px, 2px) rotate(2deg);
          }
        }

        /* Respect operating-system motion preferences */
        @media (prefers-reduced-motion: reduce) {
          .ml-ocean-scene *,
          .ml-ocean-scene *::before,
          .ml-ocean-scene *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
