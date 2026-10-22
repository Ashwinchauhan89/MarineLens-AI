'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { OCEAN_REGIONS } from '@/constants/regions';
import { apiClient } from '@/lib/api-client';
import {
  Menu,
  Globe2,
  Calendar,
  ToggleLeft,
  ToggleRight,
  Database,
  AlertTriangle,
} from 'lucide-react';
import { BrandLogo } from '@/components/branding/BrandLogo';
import { Modal } from '@/components/ui/Modal';
import { useUser, UserButton } from '@clerk/nextjs';


interface TopNavbarProps {
  onMobileMenuClick: () => void;
  selectedRegion: string;
  onRegionChange: (regionId: string) => void;
}

export function TopNavbar({
  onMobileMenuClick,
  selectedRegion,
  onRegionChange,
}: TopNavbarProps) {
  const [isDemoMode, setIsDemoMode] = useState(() => apiClient.isDemoMode());
  const [apiStatus, setApiStatus] = useState<'checking' | 'connected' | 'demo'>('demo');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  useEffect(() => {
    // Listen for custom mode change events
    const handleModeChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ demoMode: boolean }>;
      setIsDemoMode(customEvent.detail.demoMode);
      setApiStatus(customEvent.detail.demoMode ? 'demo' : 'checking');
    };
    window.addEventListener('marinelens_mode_change', handleModeChange);

    // Initial check
    if (!apiClient.isDemoMode()) {
      apiClient.checkHealth().then(res => {
        setApiStatus(res.ok ? 'connected' : 'demo');
      });
    }

    return () => {
      window.removeEventListener('marinelens_mode_change', handleModeChange);
    };
  }, []);

  const handleToggleDemoMode = () => {
    const nextMode = !isDemoMode;
    apiClient.setDemoMode(nextMode);
    setIsDemoMode(nextMode);
    setApiStatus(nextMode ? 'demo' : 'checking');

    if (!nextMode) {
      apiClient.checkHealth().then(res => {
        setApiStatus(res.ok ? 'connected' : 'demo');
      });
    }
  };

<<<<<<< HEAD
  const { user, isLoaded } = useUser();
  const currentRegionObj = OCEAN_REGIONS.find(r => r.id === selectedRegion) || OCEAN_REGIONS[0];
=======
>>>>>>> fe4285113d91487edd17333533728b1cb375e747


  return (
    <>
      <header className="sticky top-0 z-30 h-16 bg-[#071521]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 flex items-center justify-between">
        {/* Left: Mobile hamburger & Region Selector */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMobileMenuClick}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation drawer"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Region dropdown */}
          <div className="flex items-center gap-2 bg-[#0B2239] border border-white/10 rounded-xl px-3 py-1.5 shadow-sm">
            <Globe2 className="w-4 h-4 text-[#00C2D1] shrink-0" />
            <span className="text-xs text-slate-400 hidden sm:inline">Region:</span>
            <select
              value={selectedRegion}
              onChange={e => onRegionChange(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-100 outline-none cursor-pointer pr-1"
            >
              {OCEAN_REGIONS.map(reg => (
                <option key={reg.id} value={reg.id} className="bg-[#0B2239] text-slate-200">
                  {reg.name} ({reg.code})
                </option>
              ))}
            </select>
          </div>

          {/* Date range indicator */}
          <div className="hidden md:flex items-center gap-2 bg-[#0B2239]/60 border border-white/5 rounded-xl px-3 py-1.5 text-xs text-slate-300">
            <Calendar className="w-3.5 h-3.5 text-[#39D5C8]" />
            <span>Latest Swath: <strong>2026-10-18</strong></span>
          </div>
        </div>

        {/* Right: API status & Demo Toggle & Profile */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Home Link */}
          <Link
            href="/"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-white/10 bg-[#0B2239]/80 hover:bg-[#123B56] hover:border-cyan-500/40 text-xs text-cyan-300 font-medium transition-colors"
            title="Return to MarineLens AI home"
            aria-label="Return to MarineLens AI home"
          >
            <BrandLogo compact iconSize={24} />
            <span className="hidden sm:inline">Home</span>
          </Link>

          {/* Demo mode switch */}
          <button
            type="button"
            onClick={handleToggleDemoMode}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-white/10 bg-[#0B2239]/80 hover:border-cyan-500/30 text-xs transition-colors"
            title={isDemoMode ? 'Demo Mode active with verified scientific mock data. Click to connect Live FastAPI backend' : 'Live API Mode. Click to switch to offline demo mode.'}
          >
            <Database className="w-3.5 h-3.5 text-[#00C2D1]" />
            <span className="hidden sm:inline text-slate-300">Data Feed:</span>
            {isDemoMode ? (
              <span className="flex items-center gap-1 text-amber-400 font-medium">
                Demo Simulation
                <ToggleLeft className="w-4 h-4 text-amber-400" />
              </span>
            ) : (
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                Live Backend
                <ToggleRight className="w-4 h-4 text-emerald-400" />
              </span>
            )}
          </button>

          {/* Connection status pill */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border bg-[#0B2239]/60 border-white/10 text-slate-300">
            {apiStatus === 'connected' ? (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>FastAPI Connected</span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>Deterministic Mode</span>
              </>
            )}
          </div>

          {/* Scientific Investigator Info Trigger */}
          <button
            type="button"
            onClick={() => setIsProfileModalOpen(true)}
            className="flex items-center gap-1.5 p-1.5 px-2.5 rounded-xl border border-white/10 bg-[#0B2239] hover:border-cyan-500/40 text-slate-300 transition-colors"
            title="Scientific Investigator Profile & System Documentation"
          >
            <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-[#123B56] to-[#00C2D1]/40 flex items-center justify-center text-cyan-300 text-[10px] font-semibold">
              ML
            </div>
            <span className="text-xs font-medium text-slate-300 hidden xl:inline">
              About MarineLab
            </span>
          </button>

          {/* Clerk User Button & Profile Pill */}
          <div className="flex items-center gap-2 pl-1 border-l border-white/10">
            {isLoaded && user && (
              <div className="hidden md:flex flex-col text-right">
                <span className="text-xs font-semibold text-white truncate max-w-[140px]">
                  {user.fullName || user.firstName || 'Investigator'}
                </span>
                <span className="text-[10px] text-cyan-400/80 font-mono truncate max-w-[140px]">
                  {user.primaryEmailAddress?.emailAddress || 'Authenticated'}
                </span>
              </div>
            )}
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox: 'w-8 h-8 border border-cyan-400/50 shadow-md shadow-cyan-950/50',
                },
              }}
            />
          </div>
        </div>
      </header>

      {/* Investigator / System Profile Modal */}
      <Modal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        title="MarineLens AI — System & Investigator Information"
        subtitle="University Scientific Major Project Presentation & Deployment Profile"
        maxWidth="lg"
      >
        <div className="space-y-4 text-xs text-slate-300">
          <div className="p-3.5 rounded-xl bg-[#123B56]/40 border border-cyan-500/20 space-y-1.5">
            <div className="font-semibold text-slate-100 text-sm">Project Scope</div>
            <p className="leading-relaxed text-slate-300">
              An AI-based platform designed to detect, track, analyze, and experimentally forecast Marine Heatwaves (MHWs) across the Northern Indian Ocean basin (Arabian Sea and Bay of Bengal).
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-[#071521] border border-white/5 space-y-1">
              <span className="text-slate-400 block text-[11px]">Primary Climatology</span>
              <span className="font-semibold text-slate-200">1991–2020 (30-year WMO baseline)</span>
            </div>
            <div className="p-3 rounded-xl bg-[#071521] border border-white/5 space-y-1">
              <span className="text-slate-400 block text-[11px]">Detection Standard</span>
              <span className="font-semibold text-slate-200">Hobday et al. (2016) 90th %ile, ≥5d</span>
            </div>
            <div className="p-3 rounded-xl bg-[#071521] border border-white/5 space-y-1">
              <span className="text-slate-400 block text-[11px]">SST Observation Source</span>
              <span className="font-semibold text-[#00C2D1]">NOAA OISST v2.1 (0.25° daily)</span>
            </div>
            <div className="p-3 rounded-xl bg-[#071521] border border-white/5 space-y-1">
              <span className="text-slate-400 block text-[11px]">Backend API Target</span>
              <span className="font-mono text-cyan-300">{apiClient.getBaseUrl()}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/20 text-amber-200/90 text-[11px] leading-relaxed flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Scientific Notice:</strong> All forecasts generated by Ocean-ConvLSTM and MarineTransformer are experimental research predictions and must not be used as operational maritime safety warnings.
            </span>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setIsProfileModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-[#00C2D1] text-navy-950 font-semibold text-xs hover:bg-[#39D5C8] transition-colors"
            >
              Close Profile
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
