'use client';

import React, { useState } from 'react';
import { WaveDecoration } from './WaveDecoration';
import {
  Clock,
  Users,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  X,
  Compass,
} from 'lucide-react';

export interface Tour {
  id: string;
  name: string;
  tag: string;
  tagColor: 'cyan' | 'amber' | 'emerald' | 'coral';
  category: 'all' | 'sharks' | 'whales' | 'scuba';
  image: string;
  duration: string;
  groupSize: string;
  season: string;
  price: string;
  shortDesc: string;
  highlights: string[];
  included: string[];
  difficulty: string;
}

export const TOURS_DATA: Tour[] = [
  {
    id: 'open-ocean-safari',
    name: 'Open Ocean Safari',
    tag: 'Bestseller',
    tagColor: 'cyan',
    category: 'sharks',
    image: 'https://apexoceandivers.com/wp-content/uploads/2025/08/open-ocean-Safari-2-1.webp',
    duration: '5–6 Hours',
    groupSize: 'Max 6 Divers',
    season: 'Year-Round',
    price: '$295 USD',
    shortDesc:
      'Head far offshore into the deep blue pelagic zone of the Pacific Ocean for close, respectful, cage-free encounters with open-ocean apex predators.',
    highlights: [
      'Blue sharks & Mako sharks in crystal-clear visibility',
      'Smooth hammerheads & silky sharks',
      'Offshore pelagic wildlife: striped marlins & dolphins',
      'Guided by certified shark safety specialist',
    ],
    included: [
      'High-grade snorkel gear & long freediving fins',
      'Certified AIDA Master Freediver & shark safety guide',
      'Healthy snacks, fresh seasonal fruit & hydration',
      'Marine park permits & safety briefing',
    ],
    difficulty: 'Snorkel & Free Dive (Comfortable in open water)',
  },
  {
    id: 'whale-watching',
    name: 'Whale Watching Encounter',
    tag: 'Seasonal Peak',
    tagColor: 'amber',
    category: 'whales',
    image: 'https://apexoceandivers.com/wp-content/uploads/2025/08/Whale-Watching-1.webp',
    duration: '2.5 Hours',
    groupSize: 'Small Group',
    season: 'Dec 15 – Apr 15',
    price: '$110 USD',
    shortDesc:
      'Witness the magnificent acrobatics of migrating humpback whales and their newborn calves off the Cabo coastline, guided by certified marine biologists.',
    highlights: [
      'Acoustic hydrophone listening to live whale songs',
      'Spectacular breaching, tail-slapping & spyhopping',
      'Marine biologist scientific narration',
      'Photo-ID contribution to whale conservation catalogs',
    ],
    included: [
      'Marine Biologist naturalist guide',
      'Hydrophone sound system on board',
      'Bottled water & light refreshments',
      'USCG certified vessel with shaded seating',
    ],
    difficulty: 'All Ages / Leisure',
  },
  {
    id: 'shark-snorkeling',
    name: 'Shark Snorkeling Tour (Cage-Free)',
    tag: 'Cage-Free Thrill',
    tagColor: 'coral',
    category: 'sharks',
    image: 'https://apexoceandivers.com/wp-content/uploads/2025/08/Thumbnail.webp',
    duration: '4 Hours',
    groupSize: 'Max 6 Divers',
    season: 'Year-Round',
    price: '$240 USD',
    shortDesc:
      'Safe, guided, cage-free snorkeling with pelagic sharks in the deep azure waters off Lands End. Experience their calm elegance up close.',
    highlights: [
      'Silky sharks, blue sharks, and curious pelagic rays',
      'Educational briefing on shark behavior and body language',
      'Zero cage barrier: natural, serene underwater interactions',
      'Small group ensures peaceful, intimate encounters',
    ],
    included: [
      'Full snorkel gear & 3mm wetsuit',
      'Federally certified shark guide',
      'Snacks & electrolyte drinks',
      'High-res photo packages available',
    ],
    difficulty: 'Moderate Snorkel',
  },
  {
    id: 'mobula-migration',
    name: 'Mobula Migration & Cetaceans',
    tag: 'Global Spectacle',
    tagColor: 'emerald',
    category: 'whales',
    image: 'https://apexoceandivers.com/wp-content/uploads/2025/08/Mobula-Migration-N-ce-1.webp',
    duration: '5 Hours',
    groupSize: 'Small Group',
    season: 'May – July',
    price: '$260 USD',
    shortDesc:
      'Witness one of nature’s greatest marine spectacles: massive aggregations of thousands of mobula rays launching airborne along the Baja coast.',
    highlights: [
      'Tens of thousands of schooling mobula rays',
      'Airborne acrobatics: rays leaping up to 9 feet out of the water',
      'Snorkel right above massive living underwater carpets',
      'Frequent pods of dolphins and migratory orcas',
    ],
    included: [
      'Snorkel gear & flotation aids',
      'Marine biologist expedition leader',
      'Fresh lunch & beverages',
      'Baja coastline sightseeing',
    ],
    difficulty: 'Snorkel & Swim',
  },
  {
    id: 'scuba-cabo-pulmo',
    name: 'Scuba Diving in Cabo Pulmo',
    tag: 'UNESCO Heritage',
    tagColor: 'cyan',
    category: 'scuba',
    image: 'https://apexoceandivers.com/wp-content/uploads/2025/08/Scuba-Diving-Cabo-Pulma-1.webp',
    duration: 'Full Day (8h)',
    groupSize: 'Max 4 Per Guide',
    season: 'Year-Round',
    price: '$320 USD',
    shortDesc:
      'Dive into the Sea of Cortez’s world-renowned marine national park. Swirl in the legendary tornado of jacks and discover thriving coral reefs.',
    highlights: [
      'The world-famous "Tornado of Jacks" (schooling bigeye trevally)',
      'Resident bull sharks on El Vencedor wreck dive',
      'Pristine hard coral reefs with 400%+ biomass recovery',
      'Sea turtles, groupers, morays & mobula flybys',
    ],
    included: [
      '2 guided boat dives with certified Divemaster',
      'Tanks, weights, and roundtrip Cabo transfer',
      'Authentic local Mexican lunch in Cabo Pulmo village',
      'National Park marine conservation entry wristband',
    ],
    difficulty: 'Certified Divers (Open Water minimum)',
  },
  {
    id: 'sunset-whale-watching',
    name: 'Whale Watching at Sunset',
    tag: 'Golden Hour',
    tagColor: 'amber',
    category: 'whales',
    image: 'https://apexoceandivers.com/wp-content/uploads/2025/08/Sunset-Whale-Watching-1.webp',
    duration: '2 Hours',
    groupSize: 'Intimate Group',
    season: 'Dec – April',
    price: '$135 USD',
    shortDesc:
      'Catch the golden glow of the Baja sunset as majestic whales breach against the Pacific horizon with the iconic Cabo Arch in the backdrop.',
    highlights: [
      'Scenic cruise past Land’s End, Pelican Rock & El Arco',
      'Breaching whales bathed in golden sunset colors',
      'Complimentary wine, beer, and artisanal appetizers',
      'Unmatched golden hour photography opportunities',
    ],
    included: [
      'Scenic boat charter with professional captain',
      'Wine, local craft beer, appetizers & soft drinks',
      'Hydrophone listening to evening whale vocalizations',
      'Experienced naturalist commentary',
    ],
    difficulty: 'All Ages / Scenic Leisure',
  },
];

interface TopToursProps {
  onOpenBooking: (tourName?: string) => void;
}

export function TopTours({ onOpenBooking }: TopToursProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'sharks' | 'whales' | 'scuba'>('all');
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  const filteredTours =
    activeTab === 'all' ? TOURS_DATA : TOURS_DATA.filter((t) => t.category === activeTab);

  return (
    <section id="tours" className="py-24 bg-[#041627] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="flex justify-center">
            <WaveDecoration color="#00C2D1" />
          </div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00C2D1]">
            Curated Ocean Expeditions
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Top BAJA Tours
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Discover unforgettable adventures across sea and land—swim with marine giants, encounter pelagic predators, and experience nature like never before.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {(
              [
                { id: 'all', label: 'All Tours (6)' },
                { id: 'sharks', label: 'Shark Safaris' },
                { id: 'whales', label: 'Whales & Mobulas' },
                { id: 'scuba', label: 'Scuba & Reefs' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#00C2D1] text-[#071521] shadow-lg shadow-cyan-500/20'
                    : 'bg-[#071b2d] text-slate-300 hover:text-white border border-white/5 hover:border-cyan-500/30'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tour Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredTours.map((tour) => (
            <div
              key={tour.id}
              className="group rounded-3xl bg-[#071b2d] border border-white/5 hover:border-cyan-500/40 shadow-xl overflow-hidden flex flex-col ocean-card-hover"
            >
              {/* Tour Image with Overlay */}
              <div className="relative h-60 w-full overflow-hidden bg-[#03111d]">
                <img
                  src={tour.image}
                  alt={tour.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://apexoceandivers.com/wp-content/uploads/2025/10/Social.webp';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071b2d] via-transparent to-black/30" />

                {/* Badge top-left */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#00C2D1] text-[#071521] shadow-md">
                    {tour.tag}
                  </span>
                </div>

                {/* Price bottom-right */}
                <div className="absolute bottom-3 right-4">
                  <span className="text-lg font-black text-white drop-shadow">
                    {tour.price}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {tour.name}
                  </h3>

                  {/* Metadata chips */}
                  <div className="flex flex-wrap items-center gap-3 mt-3 text-[11px] text-slate-300">
                    <span className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-lg">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      {tour.duration}
                    </span>
                    <span className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-lg">
                      <Users className="w-3.5 h-3.5 text-cyan-400" />
                      {tour.groupSize}
                    </span>
                    <span className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-lg">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {tour.season}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 mt-3.5 leading-relaxed line-clamp-3">
                    {tour.shortDesc}
                  </p>
                </div>

                {/* Card Actions */}
                <div className="pt-2 border-t border-white/5 flex items-center gap-3">
                  <button
                    onClick={() => setSelectedTour(tour)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold transition-colors text-center cursor-pointer"
                  >
                    Tour Details
                  </button>

                  <button
                    onClick={() => onOpenBooking(tour.name)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[#00C2D1] hover:bg-[#39d5c8] text-[#071521] text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/10 cursor-pointer"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tour Details Modal */}
      {selectedTour && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-[#071b2d] border border-cyan-500/30 rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col">
            {/* Modal Image Header */}
            <div className="relative h-56 sm:h-64 w-full bg-[#03111d]">
              <img
                src={selectedTour.image}
                alt={selectedTour.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071b2d] via-transparent to-black/40" />

              <button
                onClick={() => setSelectedTour(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#00C2D1] text-[#071521]">
                    {selectedTour.tag}
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mt-1 drop-shadow-md">
                    {selectedTour.name}
                  </h3>
                </div>
                <div className="text-xl font-black text-cyan-300 drop-shadow">
                  {selectedTour.price}
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1">
              {/* Quick specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-2xl bg-white/[0.03] border border-white/5 text-xs text-slate-300">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">Duration</span>
                  <span className="font-semibold text-white">{selectedTour.duration}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">Group Size</span>
                  <span className="font-semibold text-white">{selectedTour.groupSize}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">Season</span>
                  <span className="font-semibold text-white">{selectedTour.season}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">Experience</span>
                  <span className="font-semibold text-cyan-300">{selectedTour.difficulty}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-200 leading-relaxed">{selectedTour.shortDesc}</p>

              {/* Key Highlights */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2.5">
                  Expedition Highlights
                </h4>
                <div className="space-y-2">
                  {selectedTour.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#00C2D1] mb-2.5">
                  What’s Included
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedTour.included.map((inc, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => {
                    const name = selectedTour.name;
                    setSelectedTour(null);
                    onOpenBooking(name);
                  }}
                  className="w-full sm:flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-[#00C2D1] to-[#0284c7] hover:from-[#39d5c8] hover:to-[#0284c7] text-[#071521] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  Reserve This Tour
                </button>

                <a
                  href={`https://api.whatsapp.com/send?phone=526242672351&text=Hello%20Apex%20Ocean%20Divers,%20I'm%20interested%20in%20the%20${encodeURIComponent(selectedTour.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto py-3 px-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs flex items-center justify-center gap-2"
                >
                  WhatsApp Inquiries
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
