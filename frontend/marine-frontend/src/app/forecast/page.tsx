'use client';

import React, { useState, useEffect } from 'react';
import { useRegion } from '@/context/RegionContext';
import { FORECAST_MODELS } from '@/constants/models';
import { marineService } from '@/services/marine-service';
import { ForecastResponse, ForecastModelInfo } from '@/types/marine';
import { ForecastChart } from '@/components/charts/ForecastChart';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import {
  BrainCircuit,
  Sliders,
  Send,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Layers,
  Calendar,
  Sparkles,
  BarChart2,
  ShieldAlert,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { toast } from 'sonner';

export default function ForecastLabPage() {
  const { selectedRegion, selectedRegionId } = useRegion();

  const [selectedModelId, setSelectedModelId] = useState<string>(FORECAST_MODELS[0].id);
  const [selectedHorizon, setSelectedHorizon] = useState<number>(14);
  const [loading, setLoading] = useState(true);
  const [forecast, setForecast] = useState<ForecastResponse | null>(null);

  const selectedModel = FORECAST_MODELS.find(m => m.id === selectedModelId) || FORECAST_MODELS[0];

  const handleRunForecast = async () => {
    try {
      setLoading(true);
      const res = await marineService.runForecast({
        region: selectedRegionId,
        horizonDays: selectedHorizon,
        modelId: selectedModelId,
      });
      setForecast(res);
      toast.success(`${selectedModel.name} forecast generated for ${selectedHorizon}-day horizon`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Forecasting request failed';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    const fetchForecast = async () => {
      try {
        const res = await marineService.runForecast({
          region: selectedRegionId,
          horizonDays: selectedHorizon,
          modelId: selectedModelId,
        });
        if (!ignore) {
          setForecast(res);
        }
      } catch (err: unknown) {
        if (!ignore) {
          const msg = err instanceof Error ? err.message : 'Forecasting request failed';
          toast.error(msg);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchForecast();
    return () => {
      ignore = true;
    };
  }, [selectedRegionId, selectedModelId, selectedHorizon]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/5 pb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-[#00C2D1]" />
              Experimental Forecast Lab
            </h1>
            <Badge variant="teal" dot>
              Deep Learning AI/ML
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Short-term 7–30 day predictive models for sea surface temperature and candidate marine heatwaves
          </p>
        </div>

        {/* Region */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Target Region:</span>
          <span className="font-semibold text-cyan-300 bg-[#0B2239] px-3 py-1.5 rounded-xl border border-white/10">
            {selectedRegion.name}
          </span>
        </div>
      </div>

      {/* Model Selection and Controls */}
      <Card className="p-5 border-cyan-500/20 bg-[#0B2239]/90">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#00C2D1]" />
            <h3 className="text-sm font-semibold text-white">Forecast Setup & Model Selector</h3>
          </div>
          <span className="text-[11px] text-slate-400">
            Independent Test Set Evaluation (2021–2024)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Model selection */}
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">Predictive Model</label>
            <select
              value={selectedModelId}
              onChange={e => setSelectedModelId(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#071521] border border-white/10 text-slate-200 outline-none focus:border-cyan-500/40"
            >
              {FORECAST_MODELS.map(m => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.architecture.split(' ')[0]})
                </option>
              ))}
            </select>
            <span className="text-[10px] text-cyan-400/80 block">{selectedModel.architecture}</span>
          </div>

          {/* Horizon selection */}
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium block">Forecast Horizon</label>
            <div className="grid grid-cols-3 gap-2">
              {[7, 14, 30].map(h => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setSelectedHorizon(h)}
                  disabled={!selectedModel.supportedHorizons.includes(h)}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                    selectedHorizon === h
                      ? 'bg-[#00C2D1] text-navy-950 border-[#00C2D1] shadow-md shadow-cyan-900/40'
                      : selectedModel.supportedHorizons.includes(h)
                      ? 'bg-[#071521] text-slate-300 border-white/10 hover:border-cyan-500/30'
                      : 'bg-[#071521]/40 text-slate-600 border-transparent cursor-not-allowed'
                  }`}
                >
                  {h} Days
                </button>
              ))}
            </div>
            <span className="text-[10px] text-slate-400 block">Lead time projection from initialization</span>
          </div>

          {/* Run button */}
          <div className="space-y-1.5 flex flex-col justify-end">
            <button
              type="button"
              onClick={handleRunForecast}
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#00C2D1] to-[#39D5C8] text-navy-950 font-bold flex items-center justify-center gap-2 hover:opacity-95 transition-opacity disabled:opacity-50 shadow-lg shadow-cyan-900/30"
            >
              <Send className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Generating Inference...' : 'Generate Model Forecast'}</span>
            </button>
            <span className="text-[10px] text-slate-400 text-center block">
              Calculates 95% uncertainty envelope
            </span>
          </div>
        </div>
      </Card>

      {/* Main Forecast Chart */}
      {forecast && <ForecastChart forecast={forecast} />}

      {/* Model Transparency & Validation Metrics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Validation Scorecard */}
        <Card className="p-5 border-white/10">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-3">
            <BarChart2 className="w-4 h-4 text-[#00C2D1]" />
            <div>
              <h3 className="text-sm font-semibold text-white">Model Validation Scorecard</h3>
              <span className="text-[10px] text-slate-400">
                Evaluation on test set ({selectedModel.validationPeriod})
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs mb-4">
            <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
              <span className="text-[10px] text-slate-400 block mb-1">Mean Absolute Error</span>
              <span className="text-xl font-bold text-cyan-300 font-mono">
                {selectedModel.metrics.mae}°C
              </span>
              <span className="text-[10px] text-slate-400 block mt-1">Lower is better</span>
            </div>

            <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
              <span className="text-[10px] text-slate-400 block mb-1">Root Mean Square Error</span>
              <span className="text-xl font-bold text-cyan-300 font-mono">
                {selectedModel.metrics.rmse}°C
              </span>
              <span className="text-[10px] text-slate-400 block mt-1">Penalty on large errors</span>
            </div>

            <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
              <span className="text-[10px] text-slate-400 block mb-1">F1-Score</span>
              <span className="text-xl font-bold text-emerald-400 font-mono">
                {selectedModel.metrics.f1Score}
              </span>
              <span className="text-[10px] text-slate-400 block mt-1">Harmonic mean</span>
            </div>

            <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
              <span className="text-[10px] text-slate-400 block mb-1">Detection Precision</span>
              <span className="text-lg font-bold text-slate-200 font-mono">
                {(selectedModel.metrics.precision * 100).toFixed(1)}%
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">True positive rate</span>
            </div>

            <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
              <span className="text-[10px] text-slate-400 block mb-1">Detection Recall</span>
              <span className="text-lg font-bold text-slate-200 font-mono">
                {(selectedModel.metrics.recall * 100).toFixed(1)}%
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Coverage of events</span>
            </div>

            <div className="p-3 rounded-xl bg-[#071521] border border-white/5">
              <span className="text-[10px] text-slate-400 block mb-1">Inference Speed</span>
              <span className="text-lg font-bold text-teal-300 font-mono">~32 ms</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">GPU batch time</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed border-t border-white/5 pt-3">
            Metrics calculated over independent hold-out test sequence (2021–2024). Accuracy degrades gradually from Day 7 (MAE 0.22°C) to Day 30 (MAE 0.44°C).
          </p>
        </Card>

        {/* Model Architecture & Training Transparency */}
        <Card className="p-5 border-white/10">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-3">
            <Cpu className="w-4 h-4 text-[#39D5C8]" />
            <div>
              <h3 className="text-sm font-semibold text-white">{selectedModel.name} Specification</h3>
              <span className="text-[10px] text-slate-400">Architecture & Input Features</span>
            </div>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <p className="leading-relaxed text-slate-300 text-[11px] bg-[#071521] p-3 rounded-xl border border-white/5">
              {selectedModel.description}
            </p>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
                <span className="text-slate-400 block">Training Period:</span>
                <span className="font-semibold text-slate-200">{selectedModel.trainingPeriod}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#071521] border border-white/5">
                <span className="text-slate-400 block">Framework:</span>
                <span className="font-semibold text-cyan-300">{selectedModel.version}</span>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-semibold text-slate-300 block mb-1.5">
                Multi-Variate Atmospheric & Oceanic Input Features:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedModel.inputVariables.map((v, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md bg-[#123B56]/60 border border-cyan-500/20 text-cyan-200 text-[10px]"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Prominent Ethical & Scientific Warning Notice */}
      <div className="p-4 rounded-2xl bg-amber-950/25 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-200/90 leading-relaxed shadow-lg">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <strong className="text-amber-300 block font-semibold text-sm">
            Ethical AI Research Notice & Maritime Safety Boundary
          </strong>
          <p>
            The predictions generated in Forecast Lab are derived from experimental machine learning architectures developed for university academic research. They are NOT certified by the Indian Meteorological Department (IMD) or the Indian National Centre for Ocean Information Services (INCOIS) for commercial vessel routing, commercial fishing advisories, or coastal disaster evacuation.
          </p>
        </div>
      </div>
    </div>
  );
}
