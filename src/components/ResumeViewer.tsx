"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ResumeViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeViewer({ isOpen, onClose }: ResumeViewerProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ w: 700, h: 550 });
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ x: 0, y: 0, w: 0, h: 0 });

  useEffect(() => {
    if (isOpen) {
      setPosition({ x: 0, y: 0 });
      setSize({ w: 700, h: 550 });
    }
  }, [isOpen]);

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
        h: Math.max(300, resizeStart.current.h + (e.clientY - resizeStart.current.y)),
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

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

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
            top: `calc(38% + ${position.y}px)`,
            transform: "translate(-50%, -50%)",
            width: `min(${size.w}px, 95vw)`,
            height: `min(${size.h}px, 90vh)`,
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
              resume.pdf
            </span>
            <a
              href="/resume.pdf"
              download
              className="text-[10px] font-[family-name:var(--font-mono)] text-[var(--electric-blue)] hover:text-[var(--copper)] transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              [download]
            </a>
          </div>

          <div
            className="w-full border-x border-b border-[var(--pcb-green-light)]/30 rounded-b-lg backdrop-blur-md relative"
            style={{
              background: "rgba(10, 10, 10, 0.8)",
              height: "calc(100% - 36px)",
            }}
          >
            <iframe
              src="/resume.pdf"
              className="w-full h-full rounded-b-lg"
              style={{ border: "none" }}
              title="Resume"
            />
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
