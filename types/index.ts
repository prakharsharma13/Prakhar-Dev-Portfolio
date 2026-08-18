import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

export interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

export interface Skill {
  name: string;
  icon: IconType;
  /** Proficiency 0–100, used for the progress animation. */
  level: number;
  /** Tailwind color used for the hover glow, e.g. "#61DAFB". */
  color: string;
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: Skill[];
}

/** How much real-world depth a skill carries - drives a subtle visual tier. */
export type SkillStatus = "production" | "working" | "exploring";

export interface SkillEntry {
  name: string;
  status: SkillStatus;
}

export interface SkillGroup {
  title: string;
  skills: SkillEntry[];
}

export interface Capability {
  title: string;
  /** Value-first one-liner: what this creates, not what it is. */
  description: string;
  icon: LucideIcon;
  stack: string[];
  /** Real things built with this capability, revealed on hover. */
  built: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  /** Optional employment type, e.g. "Internship". */
  type?: string;
  period: string;
  location: string;
  /** Case-study structure - tells a story, not a resume bullet list. */
  challenge?: string;
  owned: string[];
  decisions?: string[];
  impact?: string[];
  lessons?: string[];
  stack: string[];
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** The present stage - rendered with the blue accent as "Current". */
  current?: boolean;
}

export interface CaseStudy {
  problem: string;
  motivation?: string;
  decisions?: string[];
  architecture?: string[];
  challenges?: string[];
  optimizations?: string[];
  lessons?: string[];
  results?: string[];
  future?: string[];
}

export type ThumbKind =
  | "dashboard"
  | "chat"
  | "gallery"
  | "music"
  | "auth"
  | "editor"
  | "estate"
  | "landing"
  | "codevitals";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  year?: string;
  kind?: ThumbKind;
  /** Small pill above the title, e.g. "Open Source", "SaaS Platform". */
  category?: string;
  /** What the project IS (distinct from tech): Production, Live, AI, etc. */
  statuses?: string[];
  achievements: string[];
  stack: string[];
  featured?: boolean;
  thumbnail?: string;
  github?: string;
  demo?: string;
  caseStudy?: CaseStudy;
}
