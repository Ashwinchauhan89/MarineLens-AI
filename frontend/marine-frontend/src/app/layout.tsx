import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";

export const metadata: Metadata = {
  title: "MarineLens AI — Marine Heatwave Detection & Forecasting System",
  description: "AI-based scientific platform for marine heatwave monitoring, detection, and forecasting in the Indian Ocean, Arabian Sea, and Bay of Bengal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#071521] text-slate-100 font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
