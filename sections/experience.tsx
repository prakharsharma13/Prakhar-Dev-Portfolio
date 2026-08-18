"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { EASE_OUT } from "@/animations/variants";
import { EXPERIENCES, JOURNEY, EDUCATION, BUILDING_TOWARD } from "@/constants/content";
import type { ExperienceItem } from "@/types";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 px-6 py-28 sm:px-10 sm:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="left"
          eyebrow="Experience"
          title="Shipping real software, in production."
        />

        <div className="mt-14 space-y-4">
          {EXPERIENCES.map((exp, i) => (
            <Reveal key={`${exp.company}-${exp.period}`} delay={i * 0.08}>
              <ExperienceCard exp={exp} />
            </Reveal>
          ))}
        </div>

        {/* Education */}
        <div id="education" className="mt-16 scroll-mt-24">
          <Reveal>
            <h3 className="mb-6 font-mono text-sm uppercase tracking-[0.16em] text-muted-foreground">
              Education
            </h3>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="surface flex flex-col gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-4">
                <div className="edge-light grid size-12 shrink-0 place-items-center rounded-xl border border-border bg-white/[0.05] text-foreground">
                  <GraduationCap className="size-5" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold tracking-tight">
                    {EDUCATION.degree}
                  </h4>
                  <p className="mt-1 text-muted-foreground">
                    {EDUCATION.school} · {EDUCATION.location}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground/60">
                    {EDUCATION.period}
                  </p>
                </div>
              </div>
              <span className="shrink-0 self-start rounded-full border border-accent-blue/30 bg-accent-blue/[0.06] px-3.5 py-1.5 font-mono text-xs text-accent-blue sm:self-center">
                {EDUCATION.score}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Coding journey timeline */}
        <div className="mt-24">
          <Reveal>
            <h3 className="font-mono text-sm uppercase tracking-[0.16em] text-muted-foreground">
              The path here
            </h3>
          </Reveal>
          <Timeline />

          {/* Where the journey is heading next */}
          <Reveal>
            <div className="mt-12 rounded-2xl border border-border bg-foreground/[0.02] p-6 dark:bg-white/[0.02] sm:p-7">
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-blue">
                Currently building toward
              </h4>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Going deeper into AI Engineering - from Python and ML
                fundamentals to LLM systems, RAG, agent architectures,
                evaluation, and production AI.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {BUILDING_TOWARD.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-full border border-accent-blue/25 bg-accent-blue/[0.06] px-3 py-1.5 font-mono text-xs text-accent-blue/90"
                  >
                    <span className="size-1.5 rounded-full bg-accent-blue" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ exp }: { exp: ExperienceItem }) {
  return (
    <div className="surface rounded-2xl p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="size-2 rounded-full bg-accent-blue shadow-[0_0_12px_rgba(96,165,250,0.7)]" />
            <h3 className="text-xl font-semibold tracking-tight">{exp.role}</h3>
            {exp.type && (
              <span className="rounded-full border border-accent-blue/30 bg-accent-blue/[0.06] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-blue">
                {exp.type}
              </span>
            )}
          </div>
          <p className="mt-1.5 pl-[18px] text-muted-foreground">
            <span className="text-foreground">{exp.company}</span> · {exp.location}
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-xs text-muted-foreground">
          {exp.period}
        </span>
      </div>

      {/* Challenge */}
      {exp.challenge && (
        <div className="mt-6">
          <Label>The challenge</Label>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {exp.challenge}
          </p>
        </div>
      )}

      {/* Case-study grid */}
      <div className="mt-7 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
        <ListBlock label="What I owned" items={exp.owned} />
        <ListBlock label="Engineering decisions" items={exp.decisions} />
        <ListBlock label="Impact" items={exp.impact} />
        <ListBlock label="Lessons learned" items={exp.lessons} />
      </div>

      {/* Tech */}
      <div className="mt-7 border-t border-border pt-5">
        <Label>Technologies</Label>
        <div className="flex flex-wrap gap-1.5">
          {exp.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-white/[0.02] px-2 py-1 font-mono text-[11px] text-muted-foreground/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="mb-2.5 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
      {children}
    </h4>
  );
}

function ListBlock({ label, items }: { label: string; items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <section>
      <Label>{label}</Label>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
          >
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent-blue/70" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Timeline() {
  return (
    <div className="relative mt-8 pl-8">
      <motion.span
        aria-hidden
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
        className="absolute bottom-2 left-[9px] top-2 w-px origin-top bg-gradient-to-b from-accent-blue/50 via-border to-transparent"
      />

      <ol className="space-y-9">
        {JOURNEY.map((item, i) => (
          <li key={item.title} className="relative">
            <Reveal delay={i * 0.05}>
              <span
                className={`absolute -left-8 top-0.5 grid size-[19px] place-items-center rounded-full border bg-card ${
                  item.current
                    ? "border-accent-blue/60 shadow-[0_0_14px_-2px_rgba(96,165,250,0.65)]"
                    : "border-border"
                }`}
              >
                <item.icon
                  className={`size-3 ${
                    item.current ? "text-accent-blue" : "text-muted-foreground"
                  }`}
                />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="flex items-center gap-2">
                  <span
                    className={`font-mono text-xs uppercase tracking-[0.14em] ${
                      item.current ? "text-accent-blue" : "text-muted-foreground/70"
                    }`}
                  >
                    {item.year}
                  </span>
                  {item.current && (
                    <span className="rounded-full border border-accent-blue/30 bg-accent-blue/[0.08] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-blue">
                      Current
                    </span>
                  )}
                </span>
                <h4 className="text-base font-semibold tracking-tight">
                  {item.title}
                </h4>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
