"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { ArrowLink } from "@/components/shared/arrow-link";
import { EngineeringRuntime } from "@/components/hero/engineering-runtime";
import { Connect } from "@/components/hero/connect";
import { SITE } from "@/constants/site";
import { EASE_OUT, fadeUp, staggerContainer } from "@/animations/variants";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -36]); // parallax: slower

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-32 pt-40 sm:px-10"
    >
      {/* Soft off-axis backlight behind the headline */}
      <div
        aria-hidden
        className="bloom pointer-events-none absolute -left-24 top-[28%] -z-0 hidden h-[36rem] w-[42rem] opacity-80 blur-2xl md:block"
      />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-10">
        {/* ---------------------------------------------------------------- */}
        {/*  Left · editorial text column (7/12)                             */}
        {/* ---------------------------------------------------------------- */}
        <motion.div
          style={{ y: textY, opacity }}
          className="flex flex-col items-start text-left lg:col-span-7"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/50 py-1.5 pl-2.5 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground backdrop-blur-md"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Available for work
            <span className="h-3 w-px bg-border" />
            <span className="text-foreground/60">Pune, IN</span>
          </motion.div>

          {/* Headline - the page's hero. Narrower measure, mixed opacity. */}
          <h1 className="mt-9 max-w-[15ch] text-balance text-[2.5rem] font-medium leading-[1.04] tracking-[-0.03em] sm:text-5xl md:text-[3.75rem]">
            <LineReveal delay={0.15}>
              <span className="text-foreground">Engineering AI</span>
            </LineReveal>
            <LineReveal delay={0.27}>
              <span className="text-foreground">platforms, developer</span>
            </LineReveal>
            <LineReveal delay={0.39}>
              <span className="text-[#5b6472] dark:text-muted-foreground/70">tools &amp; the systems</span>
            </LineReveal>
            <LineReveal delay={0.51}>
              <span className="text-[#5b6472] dark:text-muted-foreground/70">that ship them.</span>
            </LineReveal>
          </h1>

          {/* Spec line + identity */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.82, duration: 0.7 }}
            className="mt-10 space-y-3"
          >
            <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
              Agentic&nbsp;AI · MCP&nbsp;Servers · Kubernetes&nbsp;Infra
            </p>
            <p className="text-sm">
              <span className="font-medium text-foreground">{SITE.name}</span>
              <span className="mx-2 text-muted-foreground/40">-</span>
              <span className="text-muted-foreground">
                Full-Stack / AI Engineer @ Katonic AI
              </span>
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.92, duration: 0.7, ease: EASE_OUT }}
            className="mt-7 max-w-md text-pretty text-base leading-relaxed text-muted-foreground"
          >
            I design and ship production-grade web apps, AI platforms, and the
            developer tooling that runs them - turning complex systems into
            interfaces that feel effortless.
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={staggerContainer(0.08, 1.05)}
            initial="hidden"
            animate="visible"
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <motion.div variants={fadeUp}>
              <Magnetic>
                <Button asChild size="lg">
                  <a href="#projects">
                    View Work <ArrowUpRight />
                  </a>
                </Button>
              </Magnetic>
            </motion.div>
            <motion.div variants={fadeUp}>
              <ArrowLink href="#projects">Read case studies</ArrowLink>
            </motion.div>
          </motion.div>

          {/* Connect */}
          <Connect />
        </motion.div>

        {/* ---------------------------------------------------------------- */}
        {/*  Right · signature visual (5/12), parallax + float               */}
        {/* ---------------------------------------------------------------- */}
        <motion.div
          style={{ y: visualY, opacity }}
          className="hidden lg:col-span-5 lg:block"
        >
          <EngineeringRuntime />
        </motion.div>
      </div>

      {/* Scroll rail - bottom-right */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 right-6 z-10 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70 transition-colors hover:text-foreground sm:right-10 sm:flex"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-border">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 top-0 h-1/2 bg-foreground"
          />
        </span>
      </motion.a>
    </section>
  );
}

/**
 * Reveals a headline line by sliding it up from behind a clip mask - the
 * crisp, weighty entrance used by Linear / Apple marketing type.
 */
function LineReveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <motion.span
        initial={{ y: "115%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.85, ease: EASE_OUT, delay }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}
