import {
  Award,
  GraduationCap,
  Trophy,
  GitPullRequestArrow,
  Sparkles,
  TerminalSquare,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Achievements - trimmed, production-focused (no DSA).               */
/* ------------------------------------------------------------------ */
export interface Achievement {
  title: string;
  issuer: string;
  year: string;
  icon: LucideIcon;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "AI Platform Engineering",
    issuer: "Katonic AI",
    year: "2025",
    icon: Sparkles,
  },
  {
    title: "Developer Tooling & MCP",
    issuer: "Open source",
    year: "Ongoing",
    icon: TerminalSquare,
  },
  {
    title: "Open-Source Contributions",
    issuer: "GitHub",
    year: "Ongoing",
    icon: GitPullRequestArrow,
  },
  {
    title: "Google IT Support Certificate",
    issuer: "Google · Coursera",
    year: "2023",
    icon: Award,
  },
  {
    title: "NPTEL Certification",
    issuer: "NPTEL",
    year: "2022",
    icon: GraduationCap,
  },
  {
    title: "Hackathon Participant",
    issuer: "Multiple events",
    year: "2022–23",
    icon: Trophy,
  },
];
