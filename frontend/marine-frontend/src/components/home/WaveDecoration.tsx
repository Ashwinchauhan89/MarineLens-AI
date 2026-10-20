'use client';

import React from 'react';

interface WaveDecorationProps {
  className?: string;
  color?: string;
}

export function WaveDecoration({ className = '', color = '#00C2D1' }: WaveDecorationProps) {
  return (
    <div className={`flex items-center gap-1.5 overflow-hidden ${className}`}>
      <svg width="60" height="28" viewBox="5 0 80 60" className="shrink-0">
        <path
          className="wave-stroke"
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          d="M 0 37.5 c 7.68 0 7.17 -15 15 -15 s 7.17 15 15 15 s 7.17 -15 15 -15 s 7.17 15 15 15 s 7.17 -15 15 -15 s 7.17 15 15 15 s 7.17 -15 15 -15 s 7.17 15 15 15 s 7.17 -15 15 -15 s 7.17 15 15 15"
        />
      </svg>
      <svg width="60" height="28" viewBox="5 0 80 60" className="shrink-0 hidden sm:block">
        <path
          className="wave-stroke"
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          d="M 0 37.5 c 7.68 0 7.17 -15 15 -15 s 7.17 15 15 15 s 7.17 -15 15 -15 s 7.17 15 15 15 s 7.17 -15 15 -15 s 7.17 15 15 15 s 7.17 -15 15 -15 s 7.17 15 15 15 s 7.17 -15 15 -15 s 7.17 15 15 15"
        />
      </svg>
    </div>
  );
}
