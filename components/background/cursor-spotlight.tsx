"use client";

import { useEffect, useRef } from "react";

/**
 * A soft spotlight that tracks the pointer - the "interactive lighting"
 * layer. Writes CSS variables directly to the DOM node (no React re-render)
 * and throttles to one update per animation frame for a flat perf cost.
 * Fades in on first movement; disabled for coarse pointers + reduced motion.
 */
export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let raf = 0;
    let x = 0;
    let y = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);
        el.style.opacity = "1";
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="absolute inset-0 opacity-0 transition-opacity duration-700"
      style={{
        background:
          "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), var(--cursor-glow), transparent 62%)",
      }}
    />
  );
}
