"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface OnboardingOverlayProps {
  onComponentClick: (id: string) => void;
}

const GUIDE_ITEMS = [
  { id: "cpu", label: "About Me", icon: "[ ]", color: "var(--electric-blue)" },
  { id: "ram", label: "Skills", icon: "|||", color: "var(--copper)" },
  { id: "pcie", label: "Projects", icon: "===", color: "var(--alert-red)" },
  { id: "chipset", label: "Experience", icon: ":::", color: "var(--pcb-green-light)" },
  { id: "bios", label: "Education", icon: "[B]", color: "var(--copper-light)" },
  { id: "ethernet", label: "Contact", icon: "[-]", color: "var(--electric-blue)" },
];

export default function OnboardingOverlay({ onComponentClick }: OnboardingOverlayProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
  };

  const handleClick = (id: string) => {
    dismiss();
    onComponentClick(id);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={dismiss}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ delay: 0.1, type: "spring", damping: 20 }}
            className="max-w-md mx-4 p-6 rounded-xl border border-[var(--copper)]/60 bg-[var(--pcb-dark)]/95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-5">
              <h2 className="text-[var(--foreground)] font-[family-name:var(--font-mono)] text-xl font-bold mb-0.5">
                SUNIL GUNDALA
              </h2>
              <h3 className="text-[var(--copper)] font-[family-name:var(--font-mono)] text-sm font-bold mb-2">
                Welcome to The Motherboard
              </h3>
              <p className="text-[var(--solder-silver)] text-sm">
                This is an interactive portfolio. Click on any component on the board -or use the quick links below.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-5">
              {GUIDE_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleClick(item.id)}
                  className="flex flex-col items-center gap-1 p-3 rounded-lg border border-[var(--pcb-green-light)]/40 bg-[var(--background)] hover:border-[var(--copper)] transition-all active:scale-95"
                >
                  <span className="text-sm font-[family-name:var(--font-mono)] font-bold" style={{ color: item.color }}>
                    {item.icon}
                  </span>
                  <span className="text-[10px] text-[var(--solder-silver)]">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <p className="text-[10px] text-[var(--text-dim)] font-[family-name:var(--font-mono)]">
                Orbit: drag | Zoom: scroll | Click: explore
              </p>
              <button
                onClick={dismiss}
                className="px-4 py-1.5 text-xs font-[family-name:var(--font-mono)] text-[var(--pcb-dark)] bg-[var(--copper)] rounded hover:bg-[var(--copper-light)] transition-colors font-bold"
              >
                GOT IT
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
