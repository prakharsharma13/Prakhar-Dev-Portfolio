"use client";

import { Compass } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import { CAPABILITIES, AI_LEARNING } from "@/constants/content";
import type { SkillEntry } from "@/types";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 px-6 py-28 sm:px-10 sm:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="left"
          eyebrow="What I build"
          title="Engineering across the whole stack."
          description="Not a list of logos - the value I create, and what I've built doing it."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, i) => (
            <Reveal key={cap.title} delay={(i % 3) * 0.08}>
              <SpotlightCard className="h-full p-6">
                <div className="flex h-full flex-col">
                  <div className="edge-light grid size-11 place-items-center rounded-xl border border-border bg-white/[0.05] text-foreground transition-transform duration-300 group-hover:scale-105">
                    <cap.icon className="size-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {cap.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cap.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-white/[0.02] px-2 py-1 font-mono text-[11px] text-muted-foreground/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Hover reveal - real things built with this capability */}
                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <div className="mt-4 border-t border-border pt-3 opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground/50">
                          Built
                        </span>
                        <div className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 text-sm text-foreground/80">
                          {cap.built.map((b, j) => (
                            <span key={b} className="flex items-center gap-2">
                              {j > 0 && (
                                <span className="size-1 rounded-full bg-accent-blue/60" />
                              )}
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* --------------------------------------------------------------- */}
        {/*  Currently deepening - the AI Engineering transition            */}
        {/* --------------------------------------------------------------- */}
        <div className="mt-16 sm:mt-20">
          <Reveal>
            <SpotlightCard className="p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-lg border border-accent-blue/30 bg-accent-blue/[0.08] text-accent-blue">
                  <Compass className="size-4" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight">
                  Currently deepening my AI Engineering stack
                </h3>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                I already build on real AI platforms and production systems.
                Now I&apos;m going deeper into the engineering foundations behind
                modern AI - Python and ML fundamentals, LLM application
                architecture, RAG, agents, and evaluation.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {AI_LEARNING.map((name) => (
                  <SkillPill key={name} skill={{ name, status: "exploring" }} />
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Status-aware pills + legend - three understated tiers.            */
/* ------------------------------------------------------------------ */

const DOT: Record<SkillEntry["status"], string> = {
  production: "bg-foreground/60",
  working: "border border-muted-foreground/50",
  exploring: "bg-accent-blue",
};

const PILL: Record<SkillEntry["status"], string> = {
  production:
    "border-border bg-foreground/[0.02] text-foreground/85 dark:bg-white/[0.02]",
  working:
    "border-border bg-foreground/[0.02] text-muted-foreground dark:bg-white/[0.02]",
  exploring: "border-accent-blue/25 bg-accent-blue/[0.06] text-accent-blue/90",
};

function SkillPill({ skill }: { skill: SkillEntry }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs ${PILL[skill.status]}`}
    >
      <span className={`size-1.5 shrink-0 rounded-full ${DOT[skill.status]}`} />
      {skill.name}
    </span>
  );
}

