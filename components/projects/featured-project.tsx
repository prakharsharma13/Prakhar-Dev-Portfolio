"use client";

import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { ProjectThumbnail } from "./project-thumbnail";
import { ArchitectureFlow } from "./architecture-flow";
import type { Project } from "@/types";

/** The hero of the Projects section - a full JobVault case study. */
export function FeaturedProject({ project }: { project: Project }) {
  const cs = project.caseStudy;

  return (
    <Reveal>
      <div className="surface relative overflow-hidden rounded-3xl">
        <div className="bloom absolute -inset-10 -z-0 opacity-50 blur-3xl" />

        <div className="relative p-6 sm:p-9">
          {/* Header */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-blue/30 bg-accent-blue/[0.06] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-blue">
                  <Star className="size-3" /> Featured
                </span>
                {project.category && (
                  <span className="rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {project.category}
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                {project.title}
              </h3>
              <p className="mt-2 text-lg text-muted-foreground">{project.tagline}</p>
              {project.statuses && project.statuses.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.statuses.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/[0.02] px-2.5 py-1 text-[11px] text-foreground/80"
                    >
                      <span className="size-1.5 rounded-full bg-accent-blue/70" />
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-3">
              {project.github && (
                <Magnetic>
                  <Button asChild size="sm" variant="outline">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <SiGithub /> Source
                    </a>
                  </Button>
                </Magnetic>
              )}
              {project.demo && (
                <Magnetic>
                  <Button asChild size="sm">
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink /> Live demo
                    </a>
                  </Button>
                </Magnetic>
              )}
            </div>
          </div>

          {/* Mockup + problem */}
          <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="glow overflow-hidden rounded-xl border border-border"
            >
              <ProjectThumbnail kind={project.kind} label={project.title} src={project.thumbnail} />
            </motion.div>

            <div className="space-y-5">
              {cs?.problem && (
                <div>
                  <SectionLabel>The problem</SectionLabel>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {cs.problem}
                  </p>
                </div>
              )}
              {cs?.motivation && (
                <div>
                  <SectionLabel>Why I built it</SectionLabel>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {cs.motivation}
                  </p>
                </div>
              )}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-white/[0.02] px-2 py-1 font-mono text-[11px] text-muted-foreground/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Architecture */}
          <div className="mt-10 rounded-2xl border border-border bg-white/[0.015] p-6">
            <SectionLabel>Architecture &amp; data flow</SectionLabel>
            <div className="mx-auto mt-4 max-w-lg">
              <ArchitectureFlow />
            </div>
          </div>

          {/* Case study grid */}
          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            <ListBlock label="Technical decisions" items={cs?.decisions} />
            <ListBlock label="Engineering challenges" items={cs?.challenges} />
            <ListBlock label="Optimizations" items={cs?.optimizations} />
            <ListBlock label="Production learnings" items={cs?.lessons} />
            <ListBlock label="Results" items={cs?.results} />
            <ListBlock label="What's next" items={cs?.future} />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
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
      <SectionLabel>{label}</SectionLabel>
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
