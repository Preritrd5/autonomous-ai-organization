import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import IntroSequence from "@/components/phase6/IntroSequence";
import DemoController from "@/components/phase6/DemoController";
import AmbientWhispers from "@/components/phase6/AmbientWhispers";
import OmiumTraceVisualizer from "@/components/phase6/OmiumTraceVisualizer";

export const metadata: Metadata = {
  title: "SOVEREIGN",
  description: "Autonomous AI Civilization Simulator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-black text-white antialiased min-h-screen flex flex-col overflow-x-hidden">
        <IntroSequence />
        <AmbientWhispers />
        <OmiumTraceVisualizer />
        <DemoController />
        
        <Navbar />
        <main className="flex-grow flex flex-col relative z-10 pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
