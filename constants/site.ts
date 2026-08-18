import type { ComponentType } from "react";
import {
  SiGithub,
  SiLeetcode,
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiDocker,
  SiKubernetes,
} from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { Sparkles } from "lucide-react";
import type { NavItem, SocialLink } from "@/types";

/**
 * Central source of truth for personal + site metadata.
 * Update the fields marked `TODO` with your real profile links.
 */
export const SITE = {
  name: "Prakhar Sharma",
  shortName: "Prakhar",
  initials: "PS",
  title: "Full-Stack / AI Engineer",
  role: "Full-Stack / AI Engineer",
  description:
    "Full-Stack / AI Engineer building AI platforms, agentic systems, developer tooling, and production-grade full-stack applications with Next.js, Node.js, MCP, and Kubernetes.",
  location: "Pune, Maharashtra, India",
  email: "prakharsharma752@gmail.com",
  phone: "+91 7999923489",
  url: "https://prakhar-portfolio-ashen.vercel.app",
  resumeUrl: "/resume.pdf", // TODO: drop your resume PDF into /public/resume.pdf
  availability: "Available for work",
} as const;

/** Typewriter roles cycled through in the hero. */
export const HERO_ROLES = [
  "MERN Stack Developer",
  "Next.js Developer",
  "AI Engineer",
  "MCP Developer",
  "Open Source Enthusiast",
  "Problem Solver",
] as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const SOCIALS = {
  github: "https://github.com/prakharsharma13",
  linkedin: "https://www.linkedin.com/in/prakhar-sharmaa/",
  leetcode: "https://leetcode.com/u/prakhars_13/",
  medium: "https://medium.com/@prakharsharma752", // TODO: confirm Medium handle
  twitter: "https://x.com/prakharsharma13", // TODO: confirm X/Twitter handle
  email: "mailto:prakharsharma752@gmail.com",
} as const;

/** GitHub username used by the GitHub API section (Phase 4). */
export const GITHUB_USERNAME = "prakharsharma13";

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: SOCIALS.github, icon: SiGithub },
  { label: "LinkedIn", href: SOCIALS.linkedin, icon: FaLinkedinIn },
  { label: "LeetCode", href: SOCIALS.leetcode, icon: SiLeetcode },
  { label: "Email", href: SOCIALS.email, icon: MdEmail },
];

/** Links shown in the hero "Connect" block. */
export const CONNECT_LINKS: SocialLink[] = [
  { label: "GitHub", href: SOCIALS.github, icon: SiGithub },
  { label: "LinkedIn", href: SOCIALS.linkedin, icon: FaLinkedinIn },
  { label: "Email", href: SOCIALS.email, icon: MdEmail },
];

/** Small "trusted technologies" row under the hero CTAs. */
export interface TechIcon {
  name: string;
  Icon: ComponentType<{ className?: string }>;
}

export const TRUSTED_TECH: TechIcon[] = [
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "React", Icon: SiReact },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Docker", Icon: SiDocker },
  { name: "Kubernetes", Icon: SiKubernetes },
  { name: "AI", Icon: Sparkles },
];
