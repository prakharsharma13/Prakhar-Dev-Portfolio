"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { FeaturedProject } from "@/components/projects/featured-project";
import { ProjectCard } from "@/components/projects/project-card";
import { CaseStudyModal } from "@/components/projects/case-study-modal";
import { FEATURED_PROJECT, OTHER_PROJECTS } from "@/constants/projects";
import type { Project } from "@/types";

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 px-6 py-28 sm:px-10 sm:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="left"
          eyebrow="Selected work"
          title="Products I've designed and shipped."
          description="A featured deep-dive, then a selection of things I've built end-to-end."
        />

        {/* Featured */}
        <div className="mt-14">
          <FeaturedProject project={FEATURED_PROJECT} />
        </div>

        {/* Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OTHER_PROJECTS.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 0.08}>
              <ProjectCard project={project} onOpen={setActive} />
            </Reveal>
          ))}
        </div>
      </div>

      <CaseStudyModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
