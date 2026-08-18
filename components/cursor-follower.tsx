"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * An elegant custom cursor for fine-pointer devices: a small exact dot plus
 * a lagging ring that expands over interactive elements. The native cursor
 * is kept (never hidden) so text selection and inputs stay usable.
 * Disabled on touch + reduced-motion.
 */
export function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 28, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 300, damping: 28, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement;
      setHovering(!!el.closest("a, button, [role='button'], input, textarea, [data-cursor='hover']"));
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[130]">
      {/* exact dot */}
      <motion.span
        style={{ x, y }}
        className="absolute -ml-[3px] -mt-[3px] size-1.5 rounded-full bg-foreground"
      />
      {/* lagging ring (outer follows pointer; inner is centered + sized) */}
      <motion.span style={{ x: ringX, y: ringY }} className="absolute left-0 top-0">
        <motion.span
          initial={false}
          animate={{
            width: hovering ? 44 : 28,
            height: hovering ? 44 : 28,
            opacity: hovering ? 1 : 0.5,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="block -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-blue/60"
        />
      </motion.span>
    </div>
  );
}
