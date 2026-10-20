'use client';

import React, { useState } from 'react';
import { WaveDecoration } from './WaveDecoration';
import { Award, Compass, ShieldCheck, X, Camera, Globe, GraduationCap } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  qualifications: string[];
  avatar: string;
  bio: string;
  languages?: string[];
}

export function TeamSection() {
  const [activeBio, setActiveBio] = useState<TeamMember | null>(null);

  const team: TeamMember[] = [
    {
      id: 'alexander-schmidt',
      name: 'Alexander Schmidt Márquez',
      role: 'Founder & Expedition Leader',
      qualifications: [
        'AIDA 4 Master Freediver',
        'Rescue Diver Certified',
        'Mexico SECTUR Federally Certified Eco-Tourism Guide',
      ],
      avatar: 'https://apexoceandivers.com/wp-content/uploads/2025/10/Social.webp',
      bio: `Based in Cabo San Lucas, Alexander Schmidt Márquez found his life's calling through his ocean safari and shark dive operations in Baja California Sur. He began scuba diving at age 14, capturing the underwater world on a disposable film camera for his father who was unable to dive due to a ruptured eardrum.

After years working globally in entertainment and eco-tourism, Alex devoted himself fully to ocean exploration. Today, he is an AIDA 4 Master Freediver, Rescue Diver, and federally certified guide. His foundational mission: "To get people to fall in love with the ocean, so they can protect it. Connect & Protect."`,
      languages: ['English', 'Spanish'],
    },
    {
      id: 'nik',
      name: 'Nik',
      role: 'Dive Instructor & Operations Manager',
      qualifications: [
        'M.Sc. Sustainable Tourism Management (Eberswalde Univ.)',
        'Certified Scuba Instructor (Roatan, Honduras)',
        'Award-Winning Underwater Photographer',
      ],
      avatar: 'https://apexoceandivers.com/wp-content/uploads/2026/10/scuba.webp',
      bio: `Nik is an expert naturalist with a Master's degree in Sustainable Tourism Management. Nik’s passion for the underwater world ignited during his teenage years, leading him to achieve Divemaster status in Panama and Scuba Instructor certification in Roatan, Honduras.

His diving journey spans extreme destinations including the Galápagos Islands and over 4 years as Cabo's resident pelagic authority. Fluent in English, Spanish, and German, Nik guarantees smooth communication and respectful wildlife encounters.`,
      languages: ['English', 'Spanish', 'German'],
    },
    {
      id: 'isabelle-nelson',
      name: 'Isabelle Nelson',
      role: 'Administration Manager & Marine Biologist',
      qualifications: [
        'B.Sc. Marine Biology & Scientific Diver',
        'Certified Dive Master & Free Diver',
        'Researcher at Autonomous University of Baja California Sur (UABCS)',
      ],
      avatar: 'https://apexoceandivers.com/wp-content/uploads/2025/08/open-ocean-Safari-2-1.webp',
      bio: `Isabelle is a marine biologist who grew up surrounded by the sea. She became a Dive Master, free diver, federally certified guide, and scientific diver, having sharpened her skills in the demanding waters of the Galápagos Islands.

Isabelle currently leads fish community research within a marine project at the Autonomous University of Baja California Sur (UABCS). At Apex, she coordinates expedition logistics and guest operations, while immersing herself in underwater photography to inspire respect for the marine realm.`,
      languages: ['English', 'Spanish'],
    },
  ];

  return (
    <section id="team" className="py-24 bg-[#02121E] relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="flex justify-center">
            <WaveDecoration color="#00C2D1" />
          </div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00C2D1]">
            Passionate Ocean Custodians
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Meet Our Certified Guides
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
            Every Apex Ocean Divers expedition is led by certified freedivers, divemasters, and marine biologists committed to safe, ethical encounters.
          </p>
        </div>

        {/* Team Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div
              key={member.id}
              className="rounded-3xl bg-[#071b2d] border border-white/5 hover:border-cyan-500/30 p-6 flex flex-col justify-between shadow-xl ocean-card-hover group"
            >
              <div>
                {/* Photo & Role */}
                <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6 bg-[#03111d]">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://apexoceandivers.com/wp-content/uploads/2025/10/Social.webp';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071b2d] via-transparent to-black/20" />

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-cyan-300 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-lg">
                    <span>{member.role.split('&')[0]}</span>
                    <span>Cabo B.C.S.</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {member.name}
                </h3>
                <div className="text-xs text-cyan-400 font-medium mb-4">{member.role}</div>

                {/* Badges */}
                <div className="space-y-2 mb-6">
                  {member.qualifications.map((q, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{q}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bio Modal Trigger */}
              <button
                onClick={() => setActiveBio(member)}
                className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-200 font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Read Full Bio &amp; Story</span>
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bio Modal */}
      {activeBio && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl bg-[#071b2d] border border-cyan-500/40 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setActiveBio(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              aria-label="Close bio modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-cyan-500/30 shrink-0">
                <img
                  src={activeBio.avatar}
                  alt={activeBio.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">{activeBio.name}</h4>
                <div className="text-xs text-cyan-400">{activeBio.role}</div>
                {activeBio.languages && (
                  <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1.5">
                    <Globe className="w-3 h-3 text-cyan-400" />
                    <span>Languages: {activeBio.languages.join(', ')}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm text-slate-300 leading-relaxed font-light whitespace-pre-line border-t border-white/10 pt-4">
              {activeBio.bio}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setActiveBio(null)}
                className="px-5 py-2.5 rounded-xl bg-[#00C2D1] text-[#071521] font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                Close Story
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
