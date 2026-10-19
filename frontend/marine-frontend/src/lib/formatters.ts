import { MhwCategory } from '@/types/marine';

export function formatTemp(value: number | undefined | null, unit = '°C', precision = 1): string {
  if (value === undefined || value === null || isNaN(value)) return '—';
  return `${value.toFixed(precision)}${unit}`;
}

export function formatAnomaly(value: number | undefined | null, precision = 2): string {
  if (value === undefined || value === null || isNaN(value)) return '—';
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value.toFixed(precision)}°C`;
}

export function formatPercent(value: number | undefined | null, precision = 1): string {
  if (value === undefined || value === null || isNaN(value)) return '—';
  return `${(value * 100).toFixed(precision)}%`;
}

export function formatDate(dateString: string | undefined | null): string {
  if (!dateString) return '—';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function formatIsoDate(d: Date): string {
  return d.toISOString().split('T')[0];
}

export function getCategoryStyles(category: MhwCategory | string | null | undefined): {
  badgeClass: string;
  dotColor: string;
  label: string;
  borderClass: string;
  hexColor: string;
} {
  switch (category) {
    case 'Moderate':
      return {
        badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
        dotColor: 'bg-amber-400',
        label: 'Cat I: Moderate',
        borderClass: 'border-amber-500/30',
        hexColor: '#FACC15',
      };
    case 'Strong':
      return {
        badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
        dotColor: 'bg-orange-400',
        label: 'Cat II: Strong',
        borderClass: 'border-orange-500/30',
        hexColor: '#FB923C',
      };
    case 'Severe':
      return {
        badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
        dotColor: 'bg-rose-400',
        label: 'Cat III: Severe',
        borderClass: 'border-rose-500/30',
        hexColor: '#FF795B',
      };
    case 'Extreme':
      return {
        badgeClass: 'bg-red-900/30 text-red-400 border-red-500/50',
        dotColor: 'bg-red-500',
        label: 'Cat IV: Extreme',
        borderClass: 'border-red-500/50',
        hexColor: '#DC2626',
      };
    default:
      return {
        badgeClass: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
        dotColor: 'bg-slate-400',
        label: 'Normal',
        borderClass: 'border-slate-500/20',
        hexColor: '#94A3B8',
      };
  }
}

export function formatCoordinates(lat: number, lon: number): string {
  const latStr = `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'}`;
  const lonStr = `${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`;
  return `${latStr}, ${lonStr}`;
}
