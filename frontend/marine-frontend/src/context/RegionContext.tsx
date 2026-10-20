'use client';

import React, { createContext, useContext, useState } from 'react';
import { OCEAN_REGIONS, DEFAULT_REGION } from '@/constants/regions';
import { RegionInfo } from '@/types/marine';

interface RegionContextType {
  selectedRegionId: string;
  selectedRegion: RegionInfo;
  setSelectedRegionId: (id: string) => void;
}

const RegionContext = createContext<RegionContextType>({
  selectedRegionId: DEFAULT_REGION.id,
  selectedRegion: DEFAULT_REGION,
  setSelectedRegionId: () => {},
});

export function RegionProvider({ children }: { children: React.ReactNode }) {
  const [selectedRegionId, setSelectedRegionIdState] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('marinelens_selected_region');
        if (stored && OCEAN_REGIONS.some(r => r.id === stored)) {
          return stored;
        }
      } catch {
        // Fallback to default
      }
    }
    return DEFAULT_REGION.id;
  });

  const setSelectedRegionId = (id: string) => {
    setSelectedRegionIdState(id);
    if (typeof window !== 'undefined') {
      localStorage.setItem('marinelens_selected_region', id);
    }
  };

  const selectedRegion = OCEAN_REGIONS.find(r => r.id === selectedRegionId) || DEFAULT_REGION;

  return (
    <RegionContext.Provider value={{ selectedRegionId, selectedRegion, setSelectedRegionId }}>
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  return useContext(RegionContext);
}
