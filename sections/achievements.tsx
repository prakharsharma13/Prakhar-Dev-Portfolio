"use client";

import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { ACHIEVEMENTS } from "@/constants/extras";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative scroll-mt-24 px-6 py-24 sm:px-10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="left"
          eyebrow="Milestones"
          title="Certifications & recognition."
        />

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.06}>
              <div className="surface flex items-center gap-3.5 rounded-xl p-4 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/15">
                <div className="edge-light grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-white/[0.05] text-muted-foreground">
                  <a.icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-medium">{a.title}</h3>
                  <p className="truncate text-xs text-muted-foreground">
                    {a.issuer}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-muted-foreground/50">
                  {a.year}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
