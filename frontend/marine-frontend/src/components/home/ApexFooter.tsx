'use client';

import React from 'react';
import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  Waves,
  BrainCircuit,
  ArrowUp,
  ShieldCheck,
} from 'lucide-react';

interface ApexFooterProps {
  onOpenBooking: (tourName?: string) => void;
}

export function ApexFooter({ onOpenBooking }: ApexFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#020b12] text-slate-300 border-t border-white/10 relative z-20">
      {/* Call to action pre-footer banner */}
      <div className="bg-gradient-to-r from-[#031b2e] via-[#052b47] to-[#031b2e] border-b border-cyan-500/20 py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00C2D1]">
            Ready For The Blue?
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            From Your First Dive to Your Wildest Expedition, the Ocean Awaits You.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Whether it’s your first dive or your next great expedition, Apex Ocean Divers will guide you into a world of wonder and help you protect the seas you love.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#00C2D1] to-[#0284c7] hover:from-[#39d5c8] hover:to-[#0284c7] text-[#071521] font-bold text-xs uppercase tracking-wider shadow-xl shadow-cyan-500/25 cursor-pointer transition-all"
            >
              Plan Your Adventure
            </button>

            <a
              href="https://api.whatsapp.com/send?phone=526242672351"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#25D366]" />
              <span>+52 624 267 2351</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brand & About */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="https://apexoceandivers.com/wp-content/uploads/2025/09/AOD-Logo.webp"
                alt="Apex Ocean Divers"
                className="max-h-12 w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Plunge into a breathtaking ocean safari — where vibrant reefs, playful marine life, and endless blue horizons await. Dive deep, explore hidden wonders, and let every splash spark unforgettable adventure.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://api.whatsapp.com/send?phone=526242672351"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#25D366]/20 border border-white/10 hover:border-[#25D366]/40 flex items-center justify-center text-slate-300 hover:text-[#25D366] transition-all"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/apexoceandivers"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-pink-500/20 border border-white/10 hover:border-pink-500/40 flex items-center justify-center text-slate-300 hover:text-pink-400 transition-all"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              <a
                href="https://www.youtube.com/@APEXOCEANDIVERS"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 flex items-center justify-center text-slate-300 hover:text-red-400 transition-all"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Top Tours */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
              Top Baja Tours
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="#tours"
                  onClick={() => onOpenBooking('Open Ocean Safari')}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Open Ocean Safari
                </a>
              </li>
              <li>
                <a
                  href="#tours"
                  onClick={() => onOpenBooking('Scuba Diving in Cabo Pulmo')}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Scuba Diving in Cabo Pulmo
                </a>
              </li>
              <li>
                <a
                  href="#tours"
                  onClick={() => onOpenBooking('Mobula Migration & Cetaceans')}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Mobula Migration &amp; Cetaceans
                </a>
              </li>
              <li>
                <a
                  href="#tours"
                  onClick={() => onOpenBooking('Shark Snorkeling Tour (Cage-Free)')}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Shark Snorkeling Tour
                </a>
              </li>
              <li>
                <a
                  href="#tours"
                  onClick={() => onOpenBooking('Whale Watching Encounter')}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Whale Watching
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Expeditions & Program */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
              Expeditions &amp; Blue
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#sardine-run" className="hover:text-cyan-300 transition-colors">
                  Mexican Sardine Run
                </a>
              </li>
              <li>
                <a href="#tours" className="hover:text-cyan-300 transition-colors">
                  Mobulas &amp; Cetaceans
                </a>
              </li>
              <li>
                <a href="#conservation" className="hover:text-cyan-300 transition-colors">
                  Program Blue Conservation
                </a>
              </li>
              <li>
                <a href="#why-baja" className="hover:text-cyan-300 transition-colors">
                  Why Baja Marine Life
                </a>
              </li>
              <li>
                <Link
                  href="/overview"
                  className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 mt-2"
                >
                  <BrainCircuit className="w-3.5 h-3.5" />
                  <span>MarineLens AI Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Marina */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
              Get In Touch
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <a
                  href="https://maps.app.goo.gl/EgcqzsLDkEmDxz6z9?g_st=ipc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Dock C, Marina Del Rey, Cabo San Lucas Marina, B.C.S, México.
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href="tel:+526242672351" className="hover:text-cyan-300 transition-colors">
                  +52 624 267 2351
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a
                  href="mailto:info@apexoceandivers.com"
                  className="hover:text-cyan-300 transition-colors"
                >
                  info@apexoceandivers.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & scroll-to-top bar */}
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © 2026 <strong className="text-white">Apex Ocean Divers</strong>. FOR DIVERS* All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <a href="#conservation" className="hover:text-cyan-300 transition-colors">
              Program Blue
            </a>
            <a href="#why-baja" className="hover:text-cyan-300 transition-colors">
              Conservation Ethics
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 transition-colors flex items-center gap-1 cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="text-[10px] uppercase font-mono">Back To Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
