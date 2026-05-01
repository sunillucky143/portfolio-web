"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { terminalCommands } from "@/data/portfolio";

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Terminal({ isOpen, onClose }: TerminalProps) {
  const [history, setHistory] = useState<
    { input: string; output: string }[]
  >([]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ w: 720, h: 400 });
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setPosition({ x: 0, y: 0 });
      setSize({ w: 720, h: 400 });
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent) => {
      setPosition({
        x: e.clientX - dragOffset.current.x,
        y: e.clientY - dragOffset.current.y,
      });
    };
    const onUp = () => setDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [dragging]);

  useEffect(() => {
    if (!resizing) return;
    const onMove = (e: MouseEvent) => {
      setSize({
        w: Math.max(400, resizeStart.current.w + (e.clientX - resizeStart.current.x)),
        h: Math.max(200, resizeStart.current.h + (e.clientY - resizeStart.current.y)),
      });
    };
    const onUp = () => setResizing(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [resizing]);

  const handleDragStart = (e: React.MouseEvent) => {
    dragOffset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    setDragging(true);
  };

  const handleResizeStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    resizeStart.current = { x: e.clientX, y: e.clientY, w: size.w, h: size.h };
    setResizing(true);
  };

  const executeCommand = useCallback(
    (cmd: string) => {
      const trimmed = cmd.trim().toLowerCase();

      if (trimmed === "clear") {
        setHistory([]);
        return;
      }

      if (trimmed === "exit") {
        onClose();
        return;
      }

      const output =
        terminalCommands[trimmed] ||
        terminalCommands[
          Object.keys(terminalCommands).find(
            (k) => k.toLowerCase() === trimmed
          ) || ""
        ] ||
        `bash: ${trimmed}: command not found. Type 'help' for available commands.`;

      setHistory((prev) => [...prev, { input: cmd, output }]);
      setCommandHistory((prev) => [cmd, ...prev]);
      setHistoryIndex(-1);
    },
    [onClose]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      executeCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed z-40 rounded-lg shadow-2xl overflow-hidden"
          style={{
            left: `calc(50% + ${position.x}px)`,
            top: `calc(50% + ${position.y}px)`,
            transform: "translate(-50%, -50%)",
            width: `min(${size.w}px, 95vw)`,
          }}
        >
          <div
            className="flex items-center justify-between px-4 py-2 border-b border-[var(--pcb-green-light)]/50 cursor-grab active:cursor-grabbing select-none"
            style={{ background: "rgba(26, 26, 26, 0.85)" }}
            onMouseDown={handleDragStart}
          >
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-110 transition-all"
                title="Close"
              />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <span className="text-xs font-[family-name:var(--font-mono)] text-[var(--text-dim)]">
              sunil@motherboard:~$
            </span>
            <span className="text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-dim)]/50">
              ESC
            </span>
          </div>

          <div
            ref={scrollRef}
            className="overflow-y-auto p-4 font-[family-name:var(--font-mono)] text-sm border-x border-b border-[var(--pcb-green-light)]/30 rounded-b-lg backdrop-blur-md relative"
            style={{ background: "rgba(10, 10, 10, 0.8)", height: `${size.h}px` }}
            onClick={() => inputRef.current?.focus()}
          >
            <div className="text-[var(--copper)] mb-2">
              Welcome to Gundala Systems Terminal v6.0
            </div>
            <div className="text-[var(--text-dim)] mb-4">
              Type &apos;help&apos; for available commands.
            </div>

            {history.map((entry, i) => (
              <div key={i} className="mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[var(--electric-blue)]">
                    sunil@motherboard
                  </span>
                  <span className="text-[var(--foreground)]">:</span>
                  <span className="text-[var(--copper)]">~$</span>
                  <span className="text-[var(--foreground)]">
                    {entry.input}
                  </span>
                </div>
                <pre className="text-[var(--solder-silver)] whitespace-pre-wrap mt-1 ml-2">
                  {entry.output}
                </pre>
              </div>
            ))}

            <div className="flex items-center gap-2">
              <span className="text-[var(--electric-blue)]">
                sunil@motherboard
              </span>
              <span className="text-[var(--foreground)]">:</span>
              <span className="text-[var(--copper)]">~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent border-none outline-none text-[var(--foreground)] caret-[var(--copper)]"
                autoFocus
                spellCheck={false}
                autoComplete="off"
              />
            </div>

            <div
              onMouseDown={handleResizeStart}
              className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize"
              style={{ background: "linear-gradient(135deg, transparent 50%, rgba(184,115,51,0.5) 50%)" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
