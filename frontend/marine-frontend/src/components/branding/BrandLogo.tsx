'use client';

import Image from 'next/image';
import { Waves } from 'lucide-react';
import { useState } from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
  iconSize?: number;
  showTagline?: boolean;
}

export function BrandLogo({
  compact = false,
  className = '',
  iconSize = 40,
  showTagline = false,
}: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className={`flex min-w-0 items-center gap-3 ${className}`}>
      <span
        className="inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C2D1] via-[#0EA5E9] to-[#123B56] p-1 shadow-lg shadow-cyan-900/30"
        style={{ width: iconSize, height: iconSize }}
        aria-hidden="true"
      >
        {imageFailed ? (
          <Waves className="h-5 w-5 text-white" aria-hidden="true" />
        ) : (
          <Image
            src="/marinelens-mark.svg"
            alt=""
            width={iconSize}
            height={iconSize}
            className="h-full w-full object-contain"
            onError={() => setImageFailed(true)}
          />
        )}
      </span>

      {compact ? (
        <span className="sr-only">MarineLens AI</span>
      ) : (
        <span className="flex min-w-0 flex-col">
          <span className="flex items-center gap-1.5 truncate text-sm font-bold tracking-tight text-white">
            MarineLens <span className="text-[#00C2D1]">AI</span>
          </span>

          {showTagline && (
            <span className="text-[10px] uppercase tracking-wider text-cyan-400/80">
              Ocean Heatwave System
            </span>
          )}
        </span>
      )}
    </div>
  );
}
