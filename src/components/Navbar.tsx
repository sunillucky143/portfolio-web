"use client";

import { motion } from "framer-motion";

interface NavbarProps {
  onComponentClick: (id: string) => void;
  onTerminalToggle: () => void;
}

const NAV_ITEMS = [
  { id: "cpu", label: "About" },
  { id: "ram", label: "Skills" },
  { id: "pcie", label: "Projects" },
  { id: "chipset", label: "Experience" },
  { id: "bios", label: "Education" },
  { id: "ethernet", label: "Contact" },
];

export default function Navbar({ onComponentClick, onTerminalToggle }: NavbarProps) {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-10 flex items-center justify-center px-6 py-3 bg-[var(--pcb-dark)]/80 backdrop-blur-md border-b border-[var(--pcb-green-light)]/30 gap-4"
    >
      <button
        onClick={() => onComponentClick("cpu")}
        className="font-[family-name:var(--font-mono)] text-sm font-bold text-[var(--copper)] hover:text-[var(--copper-light)] transition-colors"
      >
        GUNDALA.SYS
      </button>

      <div className="hidden md:flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onComponentClick(item.id)}
            className="px-3 py-1.5 text-xs font-[family-name:var(--font-mono)] text-[var(--text-dim)] hover:text-[var(--electric-blue)] hover:bg-[var(--pcb-green)]/20 rounded transition-colors"
          >
            {item.label}
          </button>
        ))}
        <button
          onClick={onTerminalToggle}
          className="px-3 py-1.5 text-xs font-[family-name:var(--font-mono)] font-bold text-[var(--electric-blue)] border border-[var(--electric-blue)] rounded hover:bg-[var(--electric-blue)] hover:text-[var(--pcb-dark)] transition-colors ml-1"
          title="Open Terminal (Ctrl+`)"
        >
          {">_"}
        </button>
      </div>
    </motion.nav>
  );
}
