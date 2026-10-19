'use client';

import React from 'react';
import { DashboardShell } from './DashboardShell';
import { Toaster } from 'sonner';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell>
      {children}
      <Toaster
        theme="dark"
        position="top-right"
        toastOptions={{
          style: {
            background: '#0B2239',
            border: '1px solid rgba(0, 194, 209, 0.3)',
            color: '#f1f5f9',
          },
        }}
      />
    </DashboardShell>
  );
}
