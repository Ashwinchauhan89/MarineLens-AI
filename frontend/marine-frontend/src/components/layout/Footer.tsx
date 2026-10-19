import React from 'react';
import Link from 'next/link';
import { Compass, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 bg-[#071521] py-6 px-4 sm:px-6 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-[#00C2D1]/20 flex items-center justify-center text-[#00C2D1]">
            <Compass className="w-3.5 h-3.5" />
          </div>
          <span className="font-semibold text-slate-200">MarineLens AI</span>
          <span className="text-slate-600">|</span>
          <span>Indian Ocean Marine Heatwave Intelligence</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px]">
          <Link href="/data-sources" className="hover:text-[#00C2D1] transition-colors">
            Data Catalogs
          </Link>
          <Link href="/reports" className="hover:text-[#00C2D1] transition-colors">
            Diagnostic Reports
          </Link>
          <Link href="/settings" className="hover:text-[#00C2D1] transition-colors">
            Climatology Baseline
          </Link>
          <a
            href="https://www.ncei.noaa.gov/products/optimum-interpolation-sst"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 hover:text-[#00C2D1] transition-colors"
          >
            NOAA OISST <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="text-[11px] text-slate-500">
          Academic Research Platform • Major Project Implementation
        </div>
      </div>
    </footer>
  );
}
