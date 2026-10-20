'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Waves,
  Flame,
  BrainCircuit,
  History,
  Trees,
  FileText,
  Database,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Compass,
} from 'lucide-react';

export const NAV_ITEMS = [
  {
    name: 'Home (Apex Ocean)',
    href: '/',
    icon: Compass,
    description: 'Expeditions & Tours Landing Page',
  },
  {
    name: 'Overview',
    href: '/overview',
    aliases: ['/overview'],
    icon: LayoutDashboard,
    description: 'Real-time KPIs & regional summary',
  },
  {
    name: 'Live Ocean Monitor',
    href: '/monitor',
    icon: Waves,
    description: 'SST & Anomaly gridded spatial explorer',
  },
  {
    name: 'Heatwave Detection',
    href: '/detection',
    icon: Flame,
    description: 'Hobday threshold event identification',
  },
  {
    name: 'Forecast Lab',
    href: '/forecast',
    icon: BrainCircuit,
    description: 'AI/ML 7–30 day experimental models',
  },
  {
    name: 'Historical Analysis',
    href: '/historical',
    icon: History,
    description: '30-year decadal trends & frequencies',
  },
  {
    name: 'Ecological Indicators',
    href: '/indicators',
    icon: Trees,
    description: 'Chlorophyll-a & Coral Thermal Stress',
  },
  {
    name: 'Reports & Export',
    href: '/reports',
    icon: FileText,
    description: 'Diagnostic report generator & CSV exports',
  },
  {
    name: 'Data Sources',
    href: '/data-sources',
    icon: Database,
    description: 'NOAA, Copernicus, ERA5 catalogs',
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
    description: 'Climatology baseline & API controls',
  },
];

interface SidebarProps {
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function Sidebar({ isMobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isActive = (href: string, aliases?: string[]) => {
    if (pathname === href) return true;
    if (aliases && aliases.includes(pathname)) return true;
    if (href !== '/' && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* Persistent Sidebar */}
      <aside
        className={cn(
          'fixed top-0 bottom-0 left-0 z-40 flex flex-col',
          'bg-[#071521] border-r border-white/10 transition-all duration-300 ease-in-out',
          isCollapsed ? 'w-20' : 'w-64',
          // Mobile state
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/10 bg-[#0B2239]/50">
          <Link
            href="/"
            onClick={onMobileClose}
            className="flex items-center gap-3 overflow-hidden group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00C2D1] via-[#0EA5E9] to-[#123B56] flex items-center justify-center shrink-0 shadow-lg shadow-cyan-900/30 group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5 text-white" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col truncate">
                <span className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                  MarineLens <span className="text-[#00C2D1]">AI</span>
                </span>
                <span className="text-[10px] text-cyan-400/80 font-mono tracking-wider uppercase">
                  Ocean Heatwave System
                </span>
              </div>
            )}
          </Link>

          {/* Desktop collapse toggle */}
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex w-7 h-7 rounded-lg items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation links */}
        <div className="flex-1 py-4 px-3 overflow-y-auto space-y-1">
          <div className={cn('px-2 mb-2', isCollapsed && 'text-center')}>
            {!isCollapsed ? (
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Research Modules
              </span>
            ) : (
              <span className="text-[10px] text-slate-500">• • •</span>
            )}
          </div>

          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const active = isActive(item.href, item.aliases);

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onMobileClose}
                className={cn(
                  'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all relative',
                  active
                    ? 'bg-gradient-to-r from-[#00C2D1]/20 to-[#0B2239] text-[#00C2D1] border border-[#00C2D1]/30 shadow-sm shadow-cyan-950/40'
                    : 'text-slate-300 hover:text-white hover:bg-[#0B2239]/80 border border-transparent'
                )}
                title={isCollapsed ? item.name : undefined}
              >
                {/* Active indicator bar */}
                {active && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#00C2D1] shadow-[0_0_8px_#00C2D1]" />
                )}

                <Icon
                  className={cn(
                    'w-4 h-4 shrink-0 transition-colors',
                    active ? 'text-[#00C2D1]' : 'text-slate-400 group-hover:text-slate-200'
                  )}
                />

                {!isCollapsed && (
                  <div className="flex flex-col truncate">
                    <span className="truncate">{item.name}</span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>

        {/* Scientific standard footer badge */}
        {!isCollapsed ? (
          <div className="p-3 m-3 rounded-xl bg-[#0B2239]/70 border border-white/5 space-y-2">
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#39D5C8]" />
              <span className="text-[11px] font-semibold tracking-wide">Scientific Protocol</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-snug">
              Hobday et al. (2016) 90th percentile threshold over 30-yr climatology (1991–2020).
            </p>
            <div className="flex items-center justify-between text-[10px] text-cyan-400/90 pt-1 border-t border-white/5">
              <span>NOAA OISST v2.1</span>
              <span className="font-mono">v1.0-RC</span>
            </div>
          </div>
        ) : (
          <div className="p-2 text-center text-slate-500">
            <ShieldCheck className="w-4 h-4 mx-auto text-[#39D5C8]" />
          </div>
        )}
      </aside>
    </>
  );
}
