'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Tooltip } from '@/components/ui/Tooltip';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  trend?: string;
  trendPositive?: boolean;
  timeReference: string;
  dataAvailability: string;
  tooltipText: string;
  icon: LucideIcon;
  variant?: 'cyan' | 'coral' | 'amber' | 'emerald';
  badge?: React.ReactNode;
}

export function KpiCard({
  title,
  value,
  unit,
  subtitle,
  trend,
  trendPositive,
  timeReference,
  dataAvailability,
  tooltipText,
  icon: Icon,
  variant = 'cyan',
  badge,
}: KpiCardProps) {
  const variantStyles = {
    cyan: {
      iconBg: 'bg-cyan-950/60 border-cyan-500/30 text-[#00C2D1]',
      glow: 'hover:border-cyan-500/40',
      valueColor: 'text-white',
    },
    coral: {
      iconBg: 'bg-rose-950/60 border-rose-500/30 text-[#FF795B]',
      glow: 'hover:border-rose-500/40',
      valueColor: 'text-[#FF795B]',
    },
    amber: {
      iconBg: 'bg-amber-950/60 border-amber-500/30 text-amber-400',
      glow: 'hover:border-amber-500/40',
      valueColor: 'text-amber-300',
    },
    emerald: {
      iconBg: 'bg-emerald-950/60 border-emerald-500/30 text-emerald-400',
      glow: 'hover:border-emerald-500/40',
      valueColor: 'text-emerald-300',
    },
  };

  const style = variantStyles[variant];

  return (
    <Card className={cn('p-4 sm:p-5 flex flex-col justify-between transition-all duration-200', style.glow)}>
      {/* Top row: Icon & Tooltip */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <div className={cn('w-9 h-9 rounded-xl border flex items-center justify-center shrink-0', style.iconBg)}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-300 block">{title}</span>
            <span className="text-[10px] text-slate-400 font-mono block">{timeReference}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {badge}
          <Tooltip content={tooltipText} />
        </div>
      </div>

      {/* Main Value Display */}
      <div className="my-3 flex items-baseline gap-1.5">
        <span className={cn('text-2xl sm:text-3xl font-extrabold tracking-tight', style.valueColor)}>
          {value}
        </span>
        {unit && <span className="text-sm font-semibold text-slate-400">{unit}</span>}
      </div>

      {/* Subtitle & Trend */}
      {subtitle && (
        <div className="text-xs text-slate-300 font-medium mb-2 truncate">
          {subtitle}
        </div>
      )}

      {/* Footer metadata: Source & Availability */}
      <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400">
        <span className="truncate max-w-[140px]" title={dataAvailability}>
          {dataAvailability}
        </span>
        {trend && (
          <span className={cn('font-medium', trendPositive ? 'text-rose-400' : 'text-emerald-400')}>
            {trend}
          </span>
        )}
      </div>
    </Card>
  );
}
