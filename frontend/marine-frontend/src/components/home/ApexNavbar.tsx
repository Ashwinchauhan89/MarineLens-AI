'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Menu,
  X,
  Compass,
  Phone,
  ChevronDown,
  Waves,
  BrainCircuit,
  Shield,
  Anchor,
  Sparkles,
  LogIn,
  UserPlus,
} from 'lucide-react';
import { Show, UserButton } from '@clerk/nextjs';


interface ApexNavbarProps {
  onOpenBooking: (tourName?: string) => void;
}

export function ApexNavbar({ onOpenBooking }: ApexNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toursDropdownOpen, setToursDropdownOpen] = useState(false);
  const [expeditionsDropdownOpen, setExpeditionsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Banner Notice */}
      <div className="bg-[#02121E] text-slate-300 text-[11px] border-b border-white/5 py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-cyan-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Dock C, Marina Del Rey, Cabo San Lucas Marina, B.C.S., México
            </span>
            <span className="text-white/20">|</span>
            <span className="text-slate-400">
              TripAdvisor Travelers&apos; Choice 2025 • Max 6 Divers Per Boat
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://api.whatsapp.com/send?phone=526242672351"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors flex items-center gap-1 font-medium"
            >
              <Phone className="w-3 h-3 text-[#25D366]" />
              <span>+52 624 267 2351</span>
            </a>
            <span className="text-white/20">|</span>
            <Link
              href="/overview"
              className="text-cyan-300 hover:text-cyan-200 transition-colors flex items-center gap-1"
            >
              <BrainCircuit className="w-3 h-3 text-cyan-400" />
              <span>MarineLens AI Telemetry</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#041627]/95 backdrop-blur-md shadow-xl border-b border-cyan-500/20 py-2.5'
            : 'bg-[#041627]/70 backdrop-blur-sm border-b border-white/5 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Logo image with fallback */}
            <div className="relative h-10 w-44 sm:w-52 flex items-center">
              <img
                src="https://apexoceandivers.com/wp-content/uploads/2025/09/AOD-Logo.webp"
                alt="Apex Ocean Divers"
                className="max-h-10 w-auto object-contain brightness-105"
                onError={(e) => {
                  // Fallback to text logo if blocked
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling;
                  if (fallback) fallback.classList.remove('hidden');
                }}
              />
              <div className="hidden flex-col">
                <span className="text-lg font-black tracking-wider text-white uppercase group-hover:text-cyan-300 transition-colors">
                  APEX OCEAN
                </span>
                <span className="text-[10px] tracking-[0.2em] text-[#00C2D1] font-semibold">
                  DIVERS • CABO SAN LUCAS
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-slate-200">
            {/* Top Tours Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setToursDropdownOpen(true)}
              onMouseLeave={() => setToursDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setToursDropdownOpen(!toursDropdownOpen)}
                className="flex items-center gap-1 hover:text-cyan-300 transition-colors py-2 cursor-pointer"
              >
                <span>Top Tours</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {toursDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-[#071b2d] border border-cyan-500/30 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <a
                    href="#tours"
                    onClick={() => {
                      setToursDropdownOpen(false);
                      onOpenBooking('Open Ocean Safari');
                    }}
                    className="block px-4 py-2 hover:bg-white/5 hover:text-cyan-300 transition-colors"
                  >
                    <div className="font-semibold text-white text-xs">Open Ocean Safari</div>
                    <div className="text-[11px] text-slate-400">Pelagic sharks & marlins offshore</div>
                  </a>
                  <a
                    href="#tours"
                    onClick={() => {
                      setToursDropdownOpen(false);
                      onOpenBooking('Whale Watching Encounter');
                    }}
                    className="block px-4 py-2 hover:bg-white/5 hover:text-cyan-300 transition-colors"
                  >
                    <div className="font-semibold text-white text-xs">Whale Watching</div>
                    <div className="text-[11px] text-slate-400">Humpbacks & acoustics</div>
                  </a>
                  <a
                    href="#tours"
                    onClick={() => {
                      setToursDropdownOpen(false);
                      onOpenBooking('Shark Snorkeling Tour (Cage-Free)');
                    }}
                    className="block px-4 py-2 hover:bg-white/5 hover:text-cyan-300 transition-colors"
                  >
                    <div className="font-semibold text-white text-xs">Shark Snorkeling Tour</div>
                    <div className="text-[11px] text-slate-400">Cage-free ethical pelagic swim</div>
                  </a>
                  <a
                    href="#tours"
                    onClick={() => {
                      setToursDropdownOpen(false);
                      onOpenBooking('Mobula Migration & Cetaceans');
                    }}
                    className="block px-4 py-2 hover:bg-white/5 hover:text-cyan-300 transition-colors"
                  >
                    <div className="font-semibold text-white text-xs">Mobula Migration</div>
                    <div className="text-[11px] text-slate-400">Airborne leaping rays</div>
                  </a>
                  <a
                    href="#tours"
                    onClick={() => {
                      setToursDropdownOpen(false);
                      onOpenBooking('Scuba Diving in Cabo Pulmo');
                    }}
                    className="block px-4 py-2 hover:bg-white/5 hover:text-cyan-300 transition-colors"
                  >
                    <div className="font-semibold text-white text-xs">Scuba in Cabo Pulmo</div>
                    <div className="text-[11px] text-slate-400">UNESCO World Heritage Reef</div>
                  </a>
                  <div className="border-t border-white/5 mt-1 pt-1">
                    <a
                      href="#tours"
                      onClick={() => setToursDropdownOpen(false)}
                      className="block px-4 py-1.5 text-[11px] text-cyan-400 font-semibold hover:underline"
                    >
                      View All Baja Tours →
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Expeditions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setExpeditionsDropdownOpen(true)}
              onMouseLeave={() => setExpeditionsDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setExpeditionsDropdownOpen(!expeditionsDropdownOpen)}
                className="flex items-center gap-1 hover:text-cyan-300 transition-colors py-2 cursor-pointer"
              >
                <span>Expeditions</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {expeditionsDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-[#071b2d] border border-cyan-500/30 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <a
                    href="#sardine-run"
                    onClick={() => setExpeditionsDropdownOpen(false)}
                    className="block px-4 py-2 hover:bg-white/5 hover:text-cyan-300 transition-colors"
                  >
                    <div className="font-semibold text-white text-xs flex items-center gap-1.5">
                      <span>Extreme Sardine Run</span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] bg-amber-500/20 text-amber-300 font-mono">
                        Signature
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">5-Night all inclusive Magdalena Bay</div>
                  </a>
                  <a
                    href="#tours"
                    onClick={() => setExpeditionsDropdownOpen(false)}
                    className="block px-4 py-2 hover:bg-white/5 hover:text-cyan-300 transition-colors"
                  >
                    <div className="font-semibold text-white text-xs">Mobulas & Cetaceans</div>
                    <div className="text-[11px] text-slate-400">Sea of Cortez multi-day safari</div>
                  </a>
                </div>
              )}
            </div>

            <a href="#conservation" className="hover:text-cyan-300 transition-colors">
              Program Blue
            </a>
            <a href="#why-baja" className="hover:text-cyan-300 transition-colors">
              Why Baja
            </a>
            <a href="#team" className="hover:text-cyan-300 transition-colors">
              About Us
            </a>

            {/* MarineLens AI Link with pulse */}
            {/* MarineLens AI Link with pulse */}
            <Link
              href="/overview"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/60 hover:text-white transition-all text-xs font-semibold shadow-sm"
              title="Launch MarineLens AI Diagnostic Dashboard"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <Waves className="w-3.5 h-3.5 text-cyan-400" />
              <span>AI Ocean Portal</span>
            </Link>
          </div>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {/* SignedOut: Show Sign In and Sign Up buttons */}
            <Show when="signed-out">
              <Link
                href="/sign-in"
                className="text-xs font-semibold text-slate-300 hover:text-cyan-300 transition-colors px-2 py-1"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="px-3 py-1.5 rounded-xl border border-cyan-500/40 bg-cyan-950/40 hover:bg-cyan-900/60 text-cyan-300 text-xs font-semibold transition-all"
              >
                Sign Up
              </Link>
            </Show>

            {/* SignedIn: Show User Profile Button & Dashboard Access */}
            <Show when="signed-in">
              <Link
                href="/overview"
                className="text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                Dashboard
              </Link>
              <UserButton
                appearance={{
                  elements: {
                    userButtonAvatarBox: 'w-8 h-8 border border-cyan-400/50 shadow-md shadow-cyan-950/50',
                  },
                }}
              />
            </Show>

            <a
              href="https://api.whatsapp.com/send?phone=526242672351"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              title="Chat on WhatsApp"
            >
              <Phone className="w-4 h-4 text-[#25D366]" />
            </a>

            <button
              onClick={() => onOpenBooking()}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#00C2D1] to-[#0284c7] hover:from-[#39d5c8] hover:to-[#0284c7] text-[#071521] text-xs font-bold tracking-wide uppercase shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
            >
              Book Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenBooking()}
              className="px-3 py-1.5 rounded-lg bg-[#00C2D1] text-[#071521] text-xs font-bold uppercase tracking-wider"
            >
              Book
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#071b2d] border-b border-cyan-500/30 px-6 py-5 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-3 text-sm font-medium text-slate-200">
              <a
                href="#tours"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-cyan-300"
              >
                Top Baja Tours
              </a>
              <a
                href="#sardine-run"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-cyan-300 flex items-center justify-between"
              >
                <span>Extreme Sardine Run Expedition</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded">
                  All-Inclusive
                </span>
              </a>
              <a
                href="#conservation"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-cyan-300"
              >
                Program Blue (Conservation)
              </a>
              <a
                href="#why-baja"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-cyan-300"
              >
                Why Baja & Species
              </a>
              <a
                href="#team"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-cyan-300"
              >
                About Our Expert Guides
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-cyan-300"
              >
                Contact & Marina Location
              </a>

              {/* Auth links for mobile */}
              <div className="pt-2 border-t border-white/10 space-y-2">
                <Show when="signed-out">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/sign-in"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-center text-xs font-semibold text-slate-200 hover:text-white"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/sign-up"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2.5 px-3 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-center text-xs font-semibold text-cyan-300 hover:bg-cyan-900/60"
                    >
                      Sign Up
                    </Link>
                  </div>
                </Show>
                <Show when="signed-in">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0B2239] border border-white/10">
                    <span className="text-xs text-slate-300">Account Session</span>
                    <UserButton
                      appearance={{
                        elements: {
                          userButtonAvatarBox: 'w-7 h-7 border border-cyan-400/40',
                        },
                      }}
                    />
                  </div>
                </Show>
              </div>

              {/* Portal link */}
              <div className="pt-1">
                <Link
                  href="/overview"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-300"
                >
                  <div className="flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4 text-cyan-400" />
                    <span>MarineLens AI Dashboard</span>
                  </div>
                  <span className="text-xs text-slate-400">Launch →</span>
                </Link>
              </div>

              {/* Action buttons */}
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3 rounded-xl bg-[#00C2D1] text-[#071521] font-bold text-xs uppercase tracking-wider text-center"
                >
                  Book Your Adventure
                </button>
                <a
                  href="https://api.whatsapp.com/send?phone=526242672351"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-xs flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp: +52 624 267 2351</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
