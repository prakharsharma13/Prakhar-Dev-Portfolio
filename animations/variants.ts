import type { Variants, Transition } from "framer-motion";

/**
 * Shared Framer Motion variants + transitions.
 * Reused across sections so motion feels consistent everywhere.
 */

export const EASE_OUT: Transition["ease"] = [0.22, 1, 0.36, 1];
export const SPRING: Transition = { type: "spring", stiffness: 260, damping: 26 };
export const SOFT_SPRING: Transition = { type: "spring", stiffness: 140, damping: 20 };

/** Fade + rise. The default entrance for most content. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

/** Parent container that staggers its children. */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Default viewport config for whileInView so sections reveal once. */
export const VIEWPORT = { once: true, margin: "-80px" } as const;
