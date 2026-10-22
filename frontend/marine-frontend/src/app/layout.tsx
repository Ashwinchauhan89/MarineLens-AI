import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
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
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#00C2D1",
          colorBackground: "#071b2d",
          colorForeground: "#ffffff",
          colorInput: "#0B2239",
          colorInputForeground: "#ffffff",
        },
      }}
    >

      <html lang="en" className="dark h-full antialiased">
        <body className="min-h-full flex flex-col bg-[#071521] text-slate-100 font-sans">
          <Providers>{children}</Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}

