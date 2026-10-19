import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'cyan' | 'teal' | 'amber' | 'orange' | 'coral' | 'red' | 'outline';
  dot?: boolean;
}

export function Badge({
  children,
  className,
  variant = 'default',
  dot = false,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: 'bg-navy-800 text-slate-300 border-white/10',
    cyan: 'bg-cyan-950/60 text-[#00C2D1] border-[#00C2D1]/30',
    teal: 'bg-teal-950/60 text-[#39D5C8] border-[#39D5C8]/30',
    amber: 'bg-amber-950/50 text-amber-300 border-amber-500/30',
    orange: 'bg-orange-950/50 text-orange-300 border-orange-500/30',
    coral: 'bg-rose-950/50 text-[#FF795B] border-[#FF795B]/40',
    red: 'bg-red-950/60 text-red-400 border-red-500/40',
    outline: 'bg-transparent text-slate-300 border-slate-700',
  };

  const dotColors = {
    default: 'bg-slate-400',
    cyan: 'bg-[#00C2D1]',
    teal: 'bg-[#39D5C8]',
    amber: 'bg-amber-400',
    orange: 'bg-orange-400',
    coral: 'bg-[#FF795B]',
    red: 'bg-red-500',
    outline: 'bg-slate-400',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotColors[variant])} />}
      {children}
    </span>
  );
}
