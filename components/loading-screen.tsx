"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/constants/site";

/**
 * Brief intro sequence: animated initials + a filling progress bar, then a
 * smooth fade into the hero. Shows once per session; skipped for
 * reduced-motion. Content renders underneath so SEO/first paint is unaffected.
 */
export function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("intro-seen");
    if (reduced || seen) {
      setDone(true);
      return;
    }
    sessionStorage.setItem("intro-seen", "1");

    const started = performance.now();
    const DURATION = 1200;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - started) / DURATION, 1);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);
    // Safety net so the screen never gets stuck.
    const failsafe = setTimeout(() => setDone(true), 2600);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(failsafe);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background"
        >
          <div className="spotlight absolute inset-0 opacity-60" />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col items-center"
          >
            <div className="edge-light grid size-16 place-items-center rounded-2xl border border-border bg-white/[0.05] text-2xl font-semibold tracking-tight">
              {SITE.initials}
            </div>

            <div className="mt-7 h-px w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-accent-blue to-accent-purple"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="mt-3 font-mono text-[11px] tabular-nums text-muted-foreground">
              {progress}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
