"use client";

import { CursorSpotlight } from "./cursor-spotlight";

/**
 * Global ambient background - a layered lighting rig rendered once behind
 * all content. Everything is GPU-friendly and pointer-events-none.
 *
 *   1. Dark base           (body background)
 *   2. Noise texture       - film grain, kills banding
 *   3. Subtle grid         - architectural structure, radially masked
 *   4. Large radial light  - top "screen light" spotlight
 *   5. Animated aurora      - drifting low-opacity radial pools
 *   6. Floating blobs       - soft blurred orbs, slow parallax drift
 *   7. Cursor spotlight     - interactive light that tracks the pointer
 *   8. Vignette             - settles content into a pool of light
 *
 * The site content renders above this as layer 9.
 */
export function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* 4 · Large radial lighting - a soft top wash plus an off-axis key
             light from the upper-left, so the scene is lit directionally. */}
      <div className="spotlight absolute inset-x-0 top-0 h-[75vh] opacity-70 dark:opacity-90" />
      <div
        aria-hidden
        className="absolute -left-[10%] -top-[15%] h-[70vh] w-[55vw]"
        style={{
          background:
            "radial-gradient(50% 50% at 40% 40%, var(--ambient-key), transparent 70%)",
        }}
      />

      {/* 3 · Grid, masked so it dissolves toward the edges. Kept subtler in
             light so it reads as texture, never a spreadsheet. */}
      <div
        className="absolute inset-0 bg-grid opacity-[0.55] dark:opacity-60"
        style={{
          maskImage:
            "radial-gradient(ellipse 78% 58% at 50% 34%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 58% at 50% 34%, black 35%, transparent 100%)",
        }}
      />

      {/* 5 · Animated aurora - ambient light, not shapes */}
      <div className="aurora absolute inset-0 animate-aurora opacity-40 blur-[70px] dark:opacity-[0.65]" />

      {/* 6 · Floating blurred blobs - soft ambient light, slow drift.
          Color is theme-driven (white in dark, a whisper of cool in light). */}
      <div
        className="absolute -left-24 top-1/4 size-[26rem] rounded-full blur-[110px] animate-blob"
        style={{ background: "var(--blob-color)" }}
      />
      <div
        className="absolute -right-32 top-1/3 size-[24rem] rounded-full blur-[120px] animate-blob"
        style={{ background: "var(--blob-color)", animationDelay: "-11s" }}
      />

      {/* 7 · Interactive cursor spotlight */}
      <CursorSpotlight />

      {/* 2 · Film grain */}
      <Noise />

      {/* 8 · Vignette */}
      <div
        className="absolute inset-0 opacity-70 dark:opacity-90"
        style={{
          background:
            "radial-gradient(125% 100% at 50% 0%, transparent 55%, color-mix(in oklab, var(--background) 92%, transparent) 100%)",
        }}
      />
    </div>
  );
}

/** Inline SVG feTurbulence noise, tiled and very low opacity. */
function Noise() {
  return (
    <div
      className="absolute inset-0 opacity-[0.035] mix-blend-overlay dark:opacity-[0.05]"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}
