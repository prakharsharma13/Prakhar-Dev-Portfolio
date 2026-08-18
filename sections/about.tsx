"use client";

import { Download, MapPin, Compass } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Counter } from "@/components/shared/counter";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { Portrait } from "@/components/shared/portrait";
import { SITE } from "@/constants/site";
import { STATS, FOCUS_TAGS, EXPLORING } from "@/constants/content";

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 px-6 py-28 sm:px-10 sm:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Intro - tight, scannable */}
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="About"
              title="I turn complex systems into products that feel effortless."
            />

            <Reveal delay={0.05} className="mt-7 max-w-xl space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Full-Stack / AI Engineer at{" "}
                <span className="text-foreground">Katonic AI</span>, working where
                AI meets infrastructure - the platforms, agents, and developer
                tooling that keep AI systems dependable in production.
              </p>
              <p>
                Day to day that spans the whole stack: React and Node product
                surfaces, MCP servers and agent tooling, and the Kubernetes
                infrastructure underneath - GPU allocation, multi-tenancy, and
                Prometheus-based monitoring. Outside work, I build full-stack
                products end-to-end, from developer tools to commerce.
              </p>
            </Reveal>

            {/* Focus */}
            <Reveal delay={0.1} className="mt-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground/60">
                Focus
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {FOCUS_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Currently exploring */}
            <Reveal delay={0.15} className="mt-7">
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground/60">
                <Compass className="size-3.5" /> Currently exploring
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {EXPLORING.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-accent-blue/25 bg-accent-blue/[0.06] px-3.5 py-1.5 font-mono text-xs text-accent-blue/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Profile card with portrait */}
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <ProfileCard />
            </Reveal>
          </div>
        </div>

        {/* Metrics */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <Counter stat={stat} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProfileCard() {
  return (
    <div className="surface relative overflow-hidden rounded-3xl p-6 sm:p-7">
      <div aria-hidden className="bloom absolute -inset-10 -z-0 opacity-60 blur-2xl" />

      <div className="relative">
        <div className="flex items-center gap-4">
          <Portrait className="size-16 shrink-0 rounded-2xl border border-border" />
          <div>
            <p className="text-lg font-semibold tracking-tight">{SITE.name}</p>
            <p className="text-sm text-muted-foreground">
              Full-Stack / AI Engineer
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground/80">
              <MapPin className="size-3" /> {SITE.location}
            </p>
          </div>
        </div>

        <div className="my-6 h-px bg-border" />

        <dl className="space-y-3.5 text-sm">
          {[
            ["Currently", "Engineer @ Katonic AI"],
            ["Building", "AI platforms & MCP tooling"],
            ["Open to", "Full-time & freelance"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-4">
              <dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground/70">
                {k}
              </dt>
              <dd className="text-right text-foreground/90">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex items-center gap-3">
          <Magnetic>
            <Button asChild size="sm">
              <a href={SITE.resumeUrl} download="Prakhar_Sharma_Resume.pdf" target="_blank" rel="noopener noreferrer">
                <Download /> Resume
              </a>
            </Button>
          </Magnetic>
          <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Available
          </span>
        </div>
      </div>
    </div>
  );
}
