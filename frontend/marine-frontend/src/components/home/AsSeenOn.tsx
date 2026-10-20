'use client';

import React from 'react';

export function AsSeenOn() {
  const partners = [
    {
      name: 'Discovery Shark Week',
      img: 'https://apexoceandivers.com/wp-content/uploads/2026/07/6973d14d384e0754d5ae84b0_6972c29120e730fa66918b87_sharkweek-id-00-master-v-e1783924672530.webp',
      alt: 'Shark Week',
    },
    {
      name: 'EXA FM 91.3',
      img: 'https://apexoceandivers.com/wp-content/uploads/2026/07/XHPT_EXA_91.3.webp',
      alt: 'EXA FM Radio',
    },
    {
      name: 'RTL Television',
      img: 'https://apexoceandivers.com/wp-content/uploads/2026/07/RTL_logo.svg.webp',
      alt: 'RTL Media',
    },
    {
      name: 'Visit Los Cabos',
      img: 'https://apexoceandivers.com/wp-content/uploads/2026/09/logo.svg',
      alt: 'Visit Los Cabos Tourism',
      link: 'https://www.visitloscabos.travel/blog/post/an-ocean-safari-in-the-untamed-waters-off-los-cabos/',
    },
  ];

  return (
    <section id="as-seen-on" className="py-12 bg-[#02121E] border-y border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-cyan-400">
            Featured In World Media
          </span>
          <h2 className="text-lg font-bold text-white tracking-wide mt-1">As Seen On</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-85 hover:opacity-100 transition-opacity">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center p-3 h-20 w-full max-w-[200px] rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-cyan-500/30 transition-all group"
            >
              {p.link ? (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-full flex items-center justify-center"
                >
                  <img
                    src={p.img}
                    alt={p.alt}
                    className="max-h-12 max-w-[150px] object-contain filter grayscale group-hover:grayscale-0 brightness-125 transition-all duration-300"
                  />
                </a>
              ) : (
                <img
                  src={p.img}
                  alt={p.alt}
                  className="max-h-12 max-w-[150px] object-contain filter grayscale group-hover:grayscale-0 brightness-125 transition-all duration-300"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
