"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "@/animations/variants";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/** Fade + rise into view once. The default entrance for Phase 2+ content. */
export function Reveal({ children, delay = 0, y = 22, className }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
