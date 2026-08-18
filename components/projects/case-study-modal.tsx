"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ExternalLink, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { EASE_OUT } from "@/animations/variants";
import { ProjectThumbnail } from "./project-thumbnail";
import type { Project } from "@/types";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/** Full case-study overlay for a project. Rendered in a portal. */
export function CaseStudyModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Lenis hijacks the wheel event globally, so `overflow: hidden` on the
  // body can't stop it - we have to pause Lenis while the modal is open.
  const lenis = useLenis();

  // Keep a stable handler so effect identity doesn't churn.
  const close = useCallback(() => onClose(), [onClose]);

  // While open: lock body scroll, trap focus, close on Escape, and
  // restore focus to the triggering element on close.
  useEffect(() => {
    if (!project) return;

    // Remember what had focus so we can restore it later.
    triggerRef.current = document.activeElement as HTMLElement | null;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key === "Tab") {
        const panel = panelRef.current;
        if (!panel) return;
        const nodes = panel.querySelectorAll<HTMLElement>(FOCUSABLE);
        if (nodes.length === 0) {
          e.preventDefault();
          panel.focus();
          return;
        }
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Freeze the smooth-scroll engine so the page behind can't move.
    lenis?.stop();

    // Move focus into the modal. The panel is committed by the time this
    // effect runs, so focus synchronously rather than waiting on a frame.
    panelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      // Restore focus to whatever opened the modal.
      triggerRef.current?.focus?.();
    };
  }, [project, close, lenis]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md sm:p-6"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="surface flex max-h-[calc(100dvh-2rem)] w-full max-w-3xl flex-col overflow-hidden rounded-3xl outline-none sm:max-h-[calc(100dvh-3rem)]"
          >
            {/* Header - stays fixed while the body scrolls */}
            <div className="flex shrink-0 items-center justify-between gap-4 rounded-t-3xl border-b border-border bg-card/70 px-6 py-4 backdrop-blur-xl">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-lg font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  {project.year && (
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {project.year}
                    </span>
                  )}
                </div>
                <p className="truncate text-sm text-muted-foreground">
                  {project.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label={`Close ${project.title} case study`}
                className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-white/[0.03] text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent-blue/60"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Scrollable content region - data-lenis-prevent lets this
                scroll natively instead of Lenis capturing the wheel. */}
            <div
              data-lenis-prevent
              className="min-h-0 flex-1 space-y-8 overflow-y-auto overscroll-contain p-6"
            >
              {/* Preview + links */}
              <div className="overflow-hidden rounded-2xl border border-border">
                <ProjectThumbnail kind={project.kind} label={project.title} src={project.thumbnail} />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-4 py-2 text-sm text-foreground transition-colors hover:border-white/20"
                  >
                    <SiGithub className="size-4" /> Source
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-4 py-2 text-sm text-foreground transition-colors hover:border-white/20"
                  >
                    <ExternalLink className="size-4" /> Live demo
                  </a>
                )}
              </div>

              {/* Sections */}
              {project.caseStudy && (
                <div className="space-y-7">
                  <Prose label="Problem">{project.caseStudy.problem}</Prose>
                  {project.caseStudy.motivation && (
                    <Prose label="Why I built it">
                      {project.caseStudy.motivation}
                    </Prose>
                  )}
                  <ListBlock label="Technical decisions" items={project.caseStudy.decisions} />
                  <ListBlock label="Engineering challenges" items={project.caseStudy.challenges} />
                  <ListBlock label="Optimizations" items={project.caseStudy.optimizations} />
                  <ListBlock label="Results" items={project.caseStudy.results} />
                  <ListBlock label="Lessons learned" items={project.caseStudy.lessons} />
                  <ListBlock label="What's next" items={project.caseStudy.future} />
                </div>
              )}

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5 border-t border-border pt-6">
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="mb-2.5 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
      {children}
    </h4>
  );
}

function Prose({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section>
      <Label>{label}</Label>
      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {children}
      </p>
    </section>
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
