"use client";

import { motion } from "framer-motion";
import {
  BookMarked,
  Users,
  UserPlus,
  GitCommitHorizontal,
  FolderGit2,
  Tag,
  GitPullRequest,
  Check,
  Hammer,
  GraduationCap,
  Compass,
  type LucideIcon,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { SOCIALS } from "@/constants/site";
import { CURRENT_FOCUS, PINNED_TECH, OSS_HIGHLIGHTS } from "@/constants/github";
import type { GitHubData, ContribDay } from "@/lib/github";

export function GitHubDashboard({ data }: { data: GitHubData }) {
  if (!data.ok || !data.profile) {
    return (
      <Reveal>
        <div className="surface rounded-2xl p-8 text-center">
          <p className="text-muted-foreground">
            Live GitHub stats are momentarily unavailable.
          </p>
          <Magnetic>
            <Button asChild size="sm" className="mt-4">
              <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer">
                <SiGithub /> View profile
              </a>
            </Button>
          </Magnetic>
        </div>
      </Reveal>
    );
  }

  const { profile, languages, weeks, totalContributions, activity } = data;

  const stats = [
    { icon: BookMarked, value: profile.publicRepos, label: "Repositories" },
    { icon: GitCommitHorizontal, value: totalContributions, label: "Contributions this year" },
    { icon: Users, value: profile.followers, label: "Followers" },
    { icon: UserPlus, value: profile.following, label: "Following" },
  ];

  const focusIcons = [Hammer, GraduationCap, Compass];

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="surface rounded-2xl p-5">
              <s.icon className="size-4 text-muted-foreground" />
              <div className="mt-3 text-2xl font-semibold tabular-nums sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Heatmap + languages */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className="surface flex h-full flex-col rounded-2xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-medium">Contribution activity</h3>
              <span className="font-mono text-xs text-muted-foreground">
                {totalContributions} in the last year
              </span>
            </div>
            <Heatmap weeks={weeks} />
            <Legend />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="surface flex h-full flex-col rounded-2xl p-6">
            <h3 className="mb-4 text-sm font-medium">Top languages</h3>
            <LanguageBar languages={languages} />
          </div>
        </Reveal>
      </div>

      {/* Recent activity + current focus */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className="surface h-full rounded-2xl p-6">
            <h3 className="mb-5 text-sm font-medium">Recent engineering activity</h3>
            {activity.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Recent activity is momentarily unavailable - see the full profile.
              </p>
            ) : (
              <ul className="space-y-1">
                {activity.map((a, i) => {
                  const ActIcon = ACTIVITY_ICON[a.kind] ?? GitCommitHorizontal;
                  return (
                  <li key={i}>
                    <a
                      href={a.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group -mx-2 flex items-start gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-white/[0.03]"
                    >
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md border border-border bg-white/[0.03]">
                        <ActIcon className="size-3.5 text-accent-blue" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm text-foreground/90">
                          {a.message}
                        </span>
                        <span className="mt-0.5 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <BookMarked className="size-3" /> {a.repo}
                          </span>
                          <span className="text-muted-foreground/40">·</span>
                          <span>{a.when}</span>
                        </span>
                      </span>
                    </a>
                  </li>
                  );
                })}
              </ul>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="surface h-full rounded-2xl p-6">
            <h3 className="mb-5 text-sm font-medium">Current focus</h3>
            <div className="space-y-5">
              {CURRENT_FOCUS.map((group, i) => {
                const Icon = focusIcons[i] ?? Compass;
                return (
                  <div key={group.label}>
                    <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground/60">
                      <Icon className="size-3.5" /> {group.label}
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((it) => (
                        <span
                          key={it}
                          className="rounded-full border border-border bg-white/[0.03] px-2.5 py-1 text-xs text-foreground/90"
                        >
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Pinned technologies + open-source highlights */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="surface h-full rounded-2xl p-6">
            <h3 className="mb-4 text-sm font-medium">Pinned technologies</h3>
            <div className="flex flex-wrap gap-2">
              {PINNED_TECH.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-border bg-white/[0.02] px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-white/20 hover:text-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="surface h-full rounded-2xl p-6">
            <h3 className="mb-4 text-sm font-medium">Open-source highlights</h3>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {OSS_HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full border border-accent-blue/30 bg-accent-blue/[0.06]">
                    <Check className="size-3 text-accent-blue" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* Profile button */}
      <Reveal>
        <div className="flex justify-center pt-2">
          <Magnetic>
            <Button asChild variant="outline">
              <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer">
                <SiGithub /> View GitHub profile
              </a>
            </Button>
          </Magnetic>
        </div>
      </Reveal>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const ACTIVITY_ICON: Record<string, LucideIcon> = {
  push: GitCommitHorizontal,
  create: FolderGit2,
  release: Tag,
  pr: GitPullRequest,
};

function levelClass(level: number) {
  switch (level) {
    case 1:
      return "bg-accent-blue/25";
    case 2:
      return "bg-accent-blue/45";
    case 3:
      return "bg-accent-blue/70";
    case 4:
      return "bg-accent-blue";
    default:
      return "bg-white/[0.05]";
  }
}

function Heatmap({ weeks }: { weeks: (ContribDay | null)[][] }) {
  if (weeks.length === 0) {
    return <p className="text-sm text-muted-foreground">No recent activity data.</p>;
  }
  return (
    <div className="flex-1 overflow-x-auto">
      <div className="flex gap-[3px]">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((day, di) => (
              <motion.span
                key={di}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: Math.min(wi * 0.006, 0.4) }}
                title={day ? `${day.count} on ${day.date}` : undefined}
                className={`size-[10px] rounded-[2px] ${
                  day ? levelClass(day.level) : "bg-transparent"
                }`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Legend() {
  return (
    <div className="mt-4 flex items-center justify-end gap-1.5 font-mono text-[10px] text-muted-foreground">
      Less
      {[0, 1, 2, 3, 4].map((l) => (
        <span key={l} className={`size-[10px] rounded-[2px] ${levelClass(l)}`} />
      ))}
      More
    </div>
  );
}

function LanguageBar({ languages }: { languages: { name: string; percent: number }[] }) {
  if (languages.length === 0) {
    return <p className="text-sm text-muted-foreground">No language data.</p>;
  }
  const shades = [0.28, 0.2, 0.14, 0.09, 0.07];
  const segColor = (i: number) =>
    i === 0 ? "var(--accent-blue)" : `rgba(255,255,255,${shades[i] ?? 0.07})`;

  return (
    <div className="flex flex-1 flex-col justify-between">
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.04]">
        {languages.map((l, i) => (
          <motion.span
            key={l.name}
            initial={{ width: 0 }}
            whileInView={{ width: `${l.percent}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: segColor(i) }}
          />
        ))}
      </div>
      <ul className="mt-5 space-y-2.5">
        {languages.map((l, i) => (
          <li key={l.name} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              <span
                className={`size-2.5 rounded-full ${i === 0 ? "bg-accent-blue/80" : "bg-white/20"}`}
              />
              {l.name}
            </span>
            <span className="font-mono text-xs tabular-nums text-muted-foreground/70">
              {l.percent}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
