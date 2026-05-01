"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { bootLines } from "@/data/portfolio";

interface BootSequenceProps {
  onComplete: () => void;
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [complete, setComplete] = useState(false);

  const skipBoot = useCallback(() => {
    if (!complete) {
      setComplete(true);
      setTimeout(onComplete, 600);
    }
  }, [complete, onComplete]);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    bootLines.forEach((line, i) => {
      const timer = setTimeout(() => {
        setVisibleLines(i + 1);
      }, line.delay);
      timers.push(timer);
    });

    const finalTimer = setTimeout(() => {
      setComplete(true);
      setTimeout(onComplete, 2000);
    }, 3200);
    timers.push(finalTimer);

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  useEffect(() => {
    const handler = (e: KeyboardEvent | MouseEvent) => {
      e.preventDefault();
      skipBoot();
    };
    window.addEventListener("keydown", handler);
    window.addEventListener("click", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      window.removeEventListener("click", handler);
    };
  }, [skipBoot]);

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          className="fixed inset-0 z-50 bg-[var(--background)] flex items-center justify-center"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="w-full max-w-2xl px-6 font-[family-name:var(--font-mono)]">
            {bootLines.slice(0, visibleLines).map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className={`text-sm md:text-base leading-relaxed ${getLineStyle(
                  line
                )}`}
              >
                {line.style === "header" ? (
                  <span className="text-[var(--copper)] font-bold text-lg md:text-xl">
                    {line.text}
                  </span>
                ) : line.style === "divider" ? (
                  <span className="text-[var(--pcb-green-light)]">
                    {line.text}
                  </span>
                ) : line.style === "prompt" ? (
                  <span className="text-[var(--text-dim)] cursor-blink mt-2 inline-block">
                    {line.text}
                  </span>
                ) : (
                  <div className="flex justify-between">
                    <span className="text-[var(--foreground)]">{line.text}</span>
                    {"status" in line && line.status && (
                      <span
                        className={
                          line.status === "ARMED"
                            ? "text-[var(--alert-red)] font-bold"
                            : "text-[var(--electric-blue)]"
                        }
                      >
                        [{line.status}]
                      </span>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="absolute bottom-8 text-center text-xs text-[var(--text-dim)] font-[family-name:var(--font-mono)]">
            Press any key to skip...
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function getLineStyle(line: (typeof bootLines)[number]): string {
  if (line.style === "header") return "mb-1";
  if (line.style === "divider") return "mb-1";
  if (line.style === "prompt") return "mt-2";
  return "";
}
