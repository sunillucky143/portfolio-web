"use client";

import { useEffect, useRef, useState } from "react";

const ASCII_CHARS = " .,:;+*?%S#@";

interface AsciiPortraitProps {
  src: string;
  cols?: number;
}

export default function AsciiPortrait({ src, cols = 50 }: AsciiPortraitProps) {
  const [ascii, setAscii] = useState<{ char: string; opacity: number }[][] | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const img = document.createElement("img");
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const charRatio = 0.4;
      const rows = Math.round((cols * (img.naturalHeight / img.naturalWidth)) * charRatio);

      canvas.width = cols;
      canvas.height = rows;
      ctx.drawImage(img, 0, 0, cols, rows);

      const imageData = ctx.getImageData(0, 0, cols, rows);
      const pixels = imageData.data;
      const result: { char: string; opacity: number }[][] = [];

      for (let y = 0; y < rows; y++) {
        const row: { char: string; opacity: number }[] = [];
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const r = pixels[i];
          const g = pixels[i + 1];
          const b = pixels[i + 2];
          const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          const charIndex = Math.floor(brightness * (ASCII_CHARS.length - 1));
          const char = ASCII_CHARS[charIndex];
          const opacity = 0.3 + brightness * 0.7;

          row.push({ char, opacity });
        }
        result.push(row);
      }
      setAscii(result);
    };
    img.src = src;
  }, [src, cols]);

  return (
    <div className="flex justify-center">
      <canvas ref={canvasRef} style={{ display: "none" }} />
      {ascii && (
        <pre
          className="select-none rounded-lg border-2 border-[var(--copper)] p-2"
          style={{
            background: "#000",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "6px",
            lineHeight: 1,
            letterSpacing: "1px",
            overflow: "hidden",
          }}
        >
          {ascii.map((row, y) => (
            <div key={y} style={{ whiteSpace: "pre", height: "6px" }}>
              {row.map((pixel, x) => (
                <span key={x} style={{ color: `rgba(255,255,255,${pixel.opacity})` }}>
                  {pixel.char}
                </span>
              ))}
            </div>
          ))}
        </pre>
      )}
    </div>
  );
}
