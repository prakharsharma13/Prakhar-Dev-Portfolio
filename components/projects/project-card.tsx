"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { TiltCard } from "./tilt-card";
import { ProjectThumbnail } from "./project-thumbnail";
import type { Project } from "@/types";

/** Premium product-showcase card - preview → category → title → pitch → tech → status → actions. */
export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  const hasCase = !!project.caseStudy;

  return (
    <TiltCard className="flex flex-col hover:shadow-[0_30px_70px_-30px_rgba(96,165,250,0.32)]">
      <ProjectThumbnail
        kind={project.kind}
        label={project.title}
        src={project.thumbnail}
      />

      <div className="flex flex-1 flex-col p-5">
        {/* Category */}
        {project.category && (
          <span className="w-fit rounded-full border border-border bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            {project.category}
          </span>
        )}

        {/* Title */}
        <h3 className="mt-3 text-lg font-semibold tracking-tight">
          {project.title}
        </h3>

        {/* Product pitch */}
        <p className="mt-1.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>

        {/* Tech stack (max 4) */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-muted-foreground/80"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Status badges (what it IS) */}
        {project.statuses && project.statuses.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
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

        {/* Actions */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/[0.03] px-3 py-1.5 text-xs text-foreground/90 transition-colors hover:border-white/20"
              >
                <SiGithub className="size-3.5" /> GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/[0.03] px-3 py-1.5 text-xs text-foreground/90 transition-colors hover:border-white/20"
              >
                <ExternalLink className="size-3.5" /> Live Demo
              </a>
            )}
          </div>

          {hasCase && (
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              Case Study
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )}
        </div>
      </div>
    </TiltCard>
  );
}
