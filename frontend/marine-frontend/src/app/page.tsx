'use client';

import React, { useState } from 'react';
import { ApexNavbar } from '@/components/home/ApexNavbar';
import { ApexHero } from '@/components/home/ApexHero';
import { AsSeenOn } from '@/components/home/AsSeenOn';
import { ProgramBlue } from '@/components/home/ProgramBlue';
import { TopTours } from '@/components/home/TopTours';
import { ExplorePillars } from '@/components/home/ExplorePillars';
import { SardineRunSpotlight } from '@/components/home/SardineRunSpotlight';
import { WaltWhitmanQuote } from '@/components/home/WaltWhitmanQuote';
import { LiveOceanWidget } from '@/components/home/LiveOceanWidget';
import { TeamSection } from '@/components/home/TeamSection';
import { ApexFooter } from '@/components/home/ApexFooter';
import { BookingModal } from '@/components/home/BookingModal';

export default function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedAnalysis, setSelectedAnalysis] =
    useState<string | undefined>(undefined);

  const handleOpenBooking = (analysisType?: string) => {
    setSelectedAnalysis(analysisType);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedAnalysis(undefined);
  };

  return (
    <div className="min-h-screen bg-[#020d17] text-slate-100 flex flex-col font-sans selection:bg-[#00C2D1] selection:text-[#071521]">
      {/* Navigation Bar */}
      <ApexNavbar onOpenBooking={handleOpenBooking} />

      {/* Hero Section */}
      <ApexHero onOpenBooking={() => handleOpenBooking()} />

      {/* As Seen On media showcase */}
      <AsSeenOn />

      {/* Program Blue Conservation & Mission */}
      <ProgramBlue onOpenBooking={() => handleOpenBooking()} />

      {/* Top Baja Tours Grid & Detail Modals */}
      <TopTours onOpenBooking={handleOpenBooking} />

      {/* Explore. Discover. Be Inspired. (5 Core Pillars) */}
      <ExplorePillars />

      {/* Extreme Sardine Run Signature Expedition */}
      <SardineRunSpotlight onOpenBooking={handleOpenBooking} />

      {/* Walt Whitman Quote Banner */}
      <WaltWhitmanQuote />

      {/* Real-time MarineLens AI Ocean Telemetry & Satellite Sensor Widget */}
      <LiveOceanWidget />

      {/* Certified Guides & Marine Biologists Team */}
      <TeamSection />

      {/* Complete Footer with Contact & Location */}
      <ApexFooter onOpenBooking={handleOpenBooking} />

      {/* MarineLens AI Ocean Analysis Request */}
      <BookingModal
        key={`${isBookingOpen}-${selectedAnalysis ?? 'general'}`}
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        defaultAnalysis={selectedAnalysis}
      />
    </div>
  );
}
