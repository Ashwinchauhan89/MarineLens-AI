'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';
import { Footer } from './Footer';
import { RegionProvider, useRegion } from '@/context/RegionContext';

function InnerDashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { selectedRegionId, setSelectedRegionId } = useRegion();

  // If on the home landing page ('/') or auth routes ('/sign-in', '/sign-up'), render children directly without the dashboard sidebar/topbar
  if (pathname === '/' || pathname.startsWith('/sign-in') || pathname.startsWith('/sign-up')) {
    return <>{children}</>;
  }


  return (
    <div className="min-h-screen bg-[#071521] text-slate-100 flex flex-col">
      {/* Sidebar */}
      <Sidebar
        isMobileOpen={isMobileOpen}
        onMobileClose={() => setIsMobileOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col transition-all duration-300 lg:pl-64">
        {/* Top Navbar */}
        <TopNavbar
          onMobileMenuClick={() => setIsMobileOpen(true)}
          selectedRegion={selectedRegionId}
          onRegionChange={setSelectedRegionId}
        />

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}



export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <RegionProvider>
      <InnerDashboardShell>{children}</InnerDashboardShell>
    </RegionProvider>
  );
}

