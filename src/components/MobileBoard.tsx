"use client";

import { motion } from "framer-motion";

interface MobileBoardProps {
  onComponentClick: (id: string) => void;
}

const MOBILE_COMPONENTS = [
  { id: "cpu", label: "CPU", subtitle: "About Me", color: "var(--electric-blue)", icon: "[ ]" },
  { id: "ram", label: "RAM", subtitle: "Skills", color: "var(--copper)", icon: "|||" },
  { id: "pcie", label: "PCIe", subtitle: "Projects", color: "var(--alert-red)", icon: "===" },
  { id: "chipset", label: "Chipset", subtitle: "Experience", color: "var(--pcb-green-light)", icon: ":::" },
  { id: "bios", label: "BIOS", subtitle: "Education", color: "var(--copper-light)", icon: "[B]" },
  { id: "ethernet", label: "ETH", subtitle: "Contact", color: "var(--electric-blue)", icon: "[-]" },
  { id: "usb", label: "USB", subtitle: "Social", color: "var(--copper)", icon: "USB" },
  { id: "wifi", label: "WiFi", subtitle: "Hacker Lab", color: "var(--alert-red)", icon: "(((" },
  { id: "display", label: "DISPLAY", subtitle: "Resume", color: "#00ff88", icon: "[=]" },
];

export default function MobileBoard({ onComponentClick }: MobileBoardProps) {
  return (
    <div className="w-full max-w-sm mx-auto px-4 pt-20 pb-8">
      <div className="border-2 border-[var(--pcb-green-light)] rounded-xl p-4 bg-[var(--pcb-dark)]/50 relative">
        <div className="absolute top-2 left-3 text-[8px] font-[family-name:var(--font-mono)] text-[var(--text-dim)]">
          GUNDALA SYSTEMS v6.0
        </div>

        <div className="absolute top-2 right-3 flex gap-1">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-[var(--pcb-green-light)]/30" />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {MOBILE_COMPONENTS.map((comp, i) => (
            <motion.button
              key={comp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => onComponentClick(comp.id)}
              className="flex flex-col items-center gap-1 p-4 border border-[var(--pcb-green-light)]/50 rounded-lg bg-[var(--background)] hover:border-[var(--copper)] transition-all active:scale-95"
            >
              <span className="text-lg font-[family-name:var(--font-mono)] font-bold" style={{ color: comp.color }}>
                {comp.icon}
              </span>
              <span className="text-xs font-[family-name:var(--font-mono)] text-[var(--foreground)]">{comp.label}</span>
              <span className="text-[10px] text-[var(--text-dim)]">{comp.subtitle}</span>
            </motion.button>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-8">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="w-2 h-2 rounded-full border border-[var(--solder-silver)]/30" />
          ))}
        </div>
      </div>
    </div>
  );
}
