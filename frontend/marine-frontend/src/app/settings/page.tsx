'use client';

import React, { useState } from 'react';
import { apiClient } from '@/lib/api-client';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import {
  Settings,
  Database,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Activity,
  Layers,
  Thermometer,
  ShieldCheck,
  User,
  LogOut,
  Key,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { toast } from 'sonner';
import { useUser, SignOutButton } from '@clerk/nextjs';


export default function SettingsPage() {
  const [apiUrl, setApiUrl] = useState(() => apiClient.getBaseUrl());
  const [demoMode, setDemoMode] = useState(() => apiClient.isDemoMode());
  const [climatologyBase, setClimatologyBase] = useState('1991-2020');
  const [percentile, setPercentile] = useState(90);
  const [minDuration, setMinDuration] = useState(5);
  const [unitSystem, setUnitSystem] = useState<'celsius' | 'kelvin'>('celsius');

  // Ping test state
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionResult, setConnectionResult] = useState<{
    tested: boolean;
    ok: boolean;
    latencyMs?: number;
    error?: string;
  }>({ tested: false, ok: false });

  const handleSaveApiUrl = () => {
    apiClient.setBaseUrl(apiUrl);
    toast.success(`API Base URL updated to: ${apiUrl}`);
  };

  const handleToggleDemoMode = (val: boolean) => {
    setDemoMode(val);
    apiClient.setDemoMode(val);
    toast.success(`Data feed switched to ${val ? 'Deterministic Demo Mode' : 'Live FastAPI Backend'}`);
  };

  const handleTestConnection = async () => {
    setTestingConnection(true);
    setConnectionResult({ tested: false, ok: false });
    const res = await apiClient.checkHealth();
    setConnectionResult({
      tested: true,
      ok: res.ok,
      latencyMs: res.latencyMs,
      error: res.error,
    });
    setTestingConnection(false);

    if (res.ok) {
      toast.success(`FastAPI backend responded in ${res.latencyMs}ms!`);
    } else {
      toast.error(`Could not reach FastAPI backend: ${res.error}`);
    }
  };

  const { user, isLoaded } = useUser();

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="border-b border-white/5 pb-4">
        <div className="flex items-center gap-2.5">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#00C2D1]" />
            System & Oceanographic Settings
          </h1>
          <Badge variant="cyan" dot>
            Configuration
          </Badge>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Configure investigator credentials, backend API integration, scientific climatology baselines, and detection thresholds
        </p>
      </div>

      {/* Authenticated Investigator Profile Card */}
      <Card className="p-5 border-cyan-500/20 bg-[#0B2239]/90">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#00C2D1]" />
            <div>
              <h3 className="text-sm font-semibold text-white">Authenticated Investigator Session</h3>
              <span className="text-[10px] text-slate-400">Clerk Identity & Access Controls</span>
            </div>
          </div>
          <SignOutButton redirectUrl="/">
            <button
              type="button"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-medium transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </SignOutButton>
        </div>

        {isLoaded && user ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#071521] border border-white/5 space-y-1">
              <span className="text-slate-400 block text-[11px]">Investigator Name</span>
              <span className="font-semibold text-white">{user.fullName || user.firstName || 'Authorized Researcher'}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#071521] border border-white/5 space-y-1">
              <span className="text-slate-400 block text-[11px]">Primary Email</span>
              <span className="font-mono text-cyan-300 truncate block">
                {user.primaryEmailAddress?.emailAddress || 'N/A'}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-[#071521] border border-white/5 space-y-1">
              <span className="text-slate-400 block text-[11px]">Access Status</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Authorized Session
              </span>
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-[#071521] border border-white/5 text-xs text-slate-400 animate-pulse">
            Loading session identity...
          </div>
        )}
      </Card>


      {/* Backend API Integration Card */}
      <Card className="p-5 border-cyan-500/20 bg-[#0B2239]/90">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-4">
          <Database className="w-4 h-4 text-[#00C2D1]" />
          <div>
            <h3 className="text-sm font-semibold text-white">Backend API Integration</h3>
            <span className="text-[10px] text-slate-400">FastAPI Connection & Simulation Toggle</span>
          </div>
        </div>

        <div className="space-y-4 text-xs">
          {/* Demo mode toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#071521] border border-white/5">
            <div>
              <span className="font-semibold text-slate-200 block text-xs">
                Deterministic Simulation Feed (Demo Mode)
              </span>
              <span className="text-[11px] text-slate-400">
                When enabled, uses realistic, reproducible scientific mock datasets for presentations and offline testing.
              </span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={demoMode}
                onChange={e => handleToggleDemoMode(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00C2D1]"></div>
            </label>
          </div>

          {/* API URL input */}
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">
              FastAPI Base Endpoint (<code className="text-cyan-300">NEXT_PUBLIC_API_BASE_URL</code>)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={apiUrl}
                onChange={e => setApiUrl(e.target.value)}
                placeholder="http://localhost:8000/api/v1"
                className="flex-1 p-2.5 rounded-xl bg-[#071521] border border-white/10 text-slate-200 outline-none focus:border-cyan-500/40 font-mono text-xs"
              />
              <button
                type="button"
                onClick={handleSaveApiUrl}
                className="px-4 py-2 rounded-xl bg-[#123B56] hover:bg-[#1a496b] text-cyan-300 font-medium transition-colors border border-cyan-500/30 shrink-0"
              >
                Save URL
              </button>
            </div>
            <span className="text-[10px] text-slate-400 block">
              Default local FastAPI development server port is 8000
            </span>
          </div>

          {/* Test Connection */}
          <div className="p-3 rounded-xl bg-[#071521] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <div>
                <span className="font-semibold text-slate-200 block text-xs">Verify Live API Endpoint</span>
                <span className="text-[10px] text-slate-400">Pings /health and measures round-trip latency</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleTestConnection}
              disabled={testingConnection}
              className="px-3.5 py-1.5 rounded-xl bg-[#00C2D1] text-navy-950 font-bold hover:bg-[#39D5C8] transition-colors disabled:opacity-50 shrink-0"
            >
              {testingConnection ? 'Pinging...' : 'Test Connection'}
            </button>
          </div>

          {connectionResult.tested && (
            <div
              className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
                connectionResult.ok
                  ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300'
                  : 'bg-rose-950/30 border-rose-500/30 text-rose-300'
              }`}
            >
              {connectionResult.ok ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    Successfully reached FastAPI backend! Round-trip latency:{' '}
                    <strong>{connectionResult.latencyMs} ms</strong>
                  </span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>
                    Backend unreachable at {apiUrl}. Demo Mode recommended for preview. (
                    {connectionResult.error})
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Climatological Baseline Standards */}
      <Card className="p-5 border-white/10">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-4">
          <Sliders className="w-4 h-4 text-[#39D5C8]" />
          <div>
            <h3 className="text-sm font-semibold text-white">Default Scientific Parameters</h3>
            <span className="text-[10px] text-slate-400">Algorithm Standards</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">Default Climatology Base</label>
            <select
              value={climatologyBase}
              onChange={e => setClimatologyBase(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#071521] border border-white/10 text-slate-200 outline-none"
            >
              <option value="1991-2020">1991–2020 (WMO Standard)</option>
              <option value="1982-2011">1982–2011 (Satellite Base)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">Detection Threshold Percentile</label>
            <select
              value={percentile}
              onChange={e => setPercentile(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl bg-[#071521] border border-white/10 text-slate-200 outline-none"
            >
              <option value="90">90th Percentile (Hobday 2016)</option>
              <option value="95">95th Percentile (High Severity)</option>
              <option value="98">98th Percentile (Extreme)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">Display Temperature Unit</label>
            <select
              value={unitSystem}
              onChange={e => setUnitSystem(e.target.value as 'celsius' | 'kelvin')}
              className="w-full p-2.5 rounded-xl bg-[#071521] border border-white/10 text-slate-200 outline-none"
            >
              <option value="celsius">Celsius (°C)</option>
              <option value="kelvin">Kelvin (K)</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Scientific Citations & Acknowledgments */}
      <Card className="p-5 border-white/10 bg-[#071521]/60">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-3">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white">Academic Citation & Provenance</h3>
        </div>
        <div className="space-y-2 text-xs text-slate-400 leading-relaxed">
          <p>
            • <strong>Hobday, A. J., et al. (2016).</strong> A hierarchical approach to defining marine heatwaves. <em>Progress in Oceanography</em>, 141, 227-238.
          </p>
          <p>
            • <strong>Hobday, A. J., et al. (2018).</strong> Categorizing analysis of marine heatwaves for science and management. <em>Oceanography</em>, 31(2), 162-173.
          </p>
          <p>
            • <strong>Huang, B., et al. (2021).</strong> Improvements of the Daily Optimum Interpolation Sea Surface Temperature (DOISST) Version 2.1. <em>Journal of Climate</em>, 34(8), 2923-2939.
          </p>
        </div>
      </Card>
    </div>
  );
}
