"use client";

import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import BootSequence from "@/components/BootSequence";
import Navbar from "@/components/Navbar";
import SectionPanel from "@/components/SectionPanel";
import Terminal from "@/components/Terminal";
import MobileBoard from "@/components/MobileBoard";
import OnboardingOverlay from "@/components/OnboardingOverlay";
import ResumeViewer from "@/components/ResumeViewer";

const Motherboard3D = lazy(() => import("@/components/Motherboard3D"));

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "`" && e.ctrlKey) {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        if (terminalOpen) setTerminalOpen(false);
        else if (activeSection) setActiveSection(null);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [terminalOpen, activeSection]);

  const handleBootComplete = useCallback(() => {
    setBooting(false);
  }, []);

  const handleComponentClick = useCallback((id: string) => {
    if (id === "display") {
      setResumeOpen(true);
    } else {
      setActiveSection(id);
    }
  }, []);

  if (booting) {
    return <BootSequence onComplete={handleBootComplete} />;
  }

  return (
    <main className="h-screen w-screen overflow-hidden bg-[var(--background)]">
      <Navbar
        onComponentClick={handleComponentClick}
        onTerminalToggle={() => setTerminalOpen(true)}
      />

      {isMobile ? (
        <div className="h-full overflow-y-auto">
          <MobileBoard onComponentClick={handleComponentClick} />
        </div>
      ) : (
        <Suspense
          fallback={
            <div className="h-full flex items-center justify-center">
              <div className="font-[family-name:var(--font-mono)] text-[var(--text-dim)] text-sm">
                Initializing 3D viewport...
              </div>
            </div>
          }
        >
          <Motherboard3D onComponentClick={handleComponentClick} />
        </Suspense>
      )}

      <SectionPanel activeSection={activeSection} onClose={() => setActiveSection(null)} />
      <Terminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
      <ResumeViewer isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <OnboardingOverlay onComponentClick={handleComponentClick} />
    </main>
  );
}
