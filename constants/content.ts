import {
  MonitorSmartphone,
  Server,
  Sparkles,
  TerminalSquare,
  Container,
  Database,
  Code2,
  Boxes,
  Building2,
  Bot,
  type LucideIcon,
} from "lucide-react";
import type {
  Capability,
  ExperienceItem,
  SkillGroup,
  Stat,
  TimelineItem,
} from "@/types";

/* ------------------------------------------------------------------ */
/*  Metrics - production-focused. Adjust values to taste.              */
/* ------------------------------------------------------------------ */
export const STATS: Stat[] = [
  { value: 1, suffix: "+", label: "Years shipping production software" },
  { value: 10, suffix: "+", label: "Projects built" },
  { value: 5, suffix: "+", label: "AI agent / MCP integrations" },
  { value: 6, suffix: "+", label: "Production deployments" },
];

/** Short "what I care about" tags shown in the About intro. */
export const FOCUS_TAGS = [
  "AI Platforms",
  "MCP Servers",
  "Developer Tooling",
  "Production Systems",
];

/** Currently exploring - signals where the growth is headed. */
export const EXPLORING = [
  "Agentic AI",
  "MCP",
  "Kubernetes",
  "AI Infrastructure",
];

/* ------------------------------------------------------------------ */
/*  What I build - value-first, with real examples on hover.          */
/* ------------------------------------------------------------------ */
export const CAPABILITIES: Capability[] = [
  {
    title: "Frontend Systems",
    icon: MonitorSmartphone,
    description: "Interfaces that make complex products feel effortless.",
    stack: ["Next.js", "React", "TypeScript", "Framer Motion"],
    built: ["JobVault", "AI Platform UI", "MERN-AI-GPT"],
  },
  {
    title: "Backend APIs",
    icon: Server,
    description: "Reliable APIs that scale with products, not prototypes.",
    stack: ["Node.js", "Express", "REST", "Auth"],
    built: ["JobVault API", "Auth systems"],
  },
  {
    title: "AI Integrations",
    icon: Sparkles,
    description: "LLMs and agents wired into products people actually ship.",
    stack: ["MCP", "AI Agents", "Streaming"],
    built: ["MCP servers", "Agent tooling", "MERN-AI-GPT"],
  },
  {
    title: "Developer Tooling",
    icon: TerminalSquare,
    description: "Tools that remove friction and make teams faster.",
    stack: ["CLIs", "MCP Tools", "Automation"],
    built: ["CodeVitals", "MCP tooling", "Internal automations"],
  },
  {
    title: "Infrastructure",
    icon: Container,
    description: "Deploys that stay boring, repeatable, and safe.",
    stack: ["Docker", "Kubernetes", "CI/CD"],
    built: ["Containerized services", "AI platform infra"],
  },
  {
    title: "Databases",
    icon: Database,
    description: "Data models that hold up as products grow.",
    stack: ["MongoDB", "Redis", "PostgreSQL"],
    built: ["JobVault", "Platform data layer"],
  },
];

/* ------------------------------------------------------------------ */
/*  The stack, by how I actually use it. Honest tiers:                 */
/*    production - shipped professionally · working - hands-on         */
/*  (Currently-learning tech lives in AI_LEARNING below, not here.)    */
/* ------------------------------------------------------------------ */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Full-Stack",
    skills: [
      { name: "React", status: "production" },
      { name: "Next.js", status: "production" },
      { name: "TypeScript", status: "production" },
      { name: "JavaScript", status: "production" },
      { name: "Node.js", status: "production" },
      { name: "Express", status: "working" },
      { name: "REST APIs", status: "working" },
    ],
  },
  {
    title: "AI & Agent Engineering",
    skills: [
      { name: "MCP", status: "production" },
      { name: "AI Agents", status: "working" },
      { name: "Agentic AI", status: "working" },
      { name: "LLM Integration", status: "working" },
      { name: "Tool Calling", status: "working" },
      { name: "AI Workflows", status: "working" },
      { name: "Streaming AI", status: "working" },
      { name: "Prompt Engineering", status: "working" },
    ],
  },
  {
    title: "Infrastructure",
    skills: [
      { name: "Docker", status: "production" },
      { name: "Kubernetes", status: "production" },
      { name: "NFS", status: "working" },
      { name: "Prometheus", status: "working" },
      { name: "CI/CD", status: "working" },
      { name: "Cloud Infra", status: "working" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", status: "production" },
      { name: "PostgreSQL", status: "working" },
      { name: "Redis", status: "working" },
    ],
  },
];

/** The AI-Engineering foundations I'm actively learning (exploring tier). */
export const AI_LEARNING = [
  "Python",
  "Machine Learning",
  "Deep Learning",
  "PyTorch",
  "LLM Systems",
  "RAG",
  "Vector Databases",
  "Embeddings",
  "LangChain / LangGraph",
  "AI Evaluation",
  "Model Serving",
];

/** A tighter set for the journey's closing "building toward" note. */
export const BUILDING_TOWARD = [
  "Python",
  "Machine Learning",
  "LLM Systems",
  "RAG",
  "AI Agents",
  "LangGraph",
  "Vector Databases",
  "AI Evaluation",
];

/* ------------------------------------------------------------------ */
/*  Experience - a case study, not a resume.                          */
/* ------------------------------------------------------------------ */
export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Katonic AI",
    role: "Full-Stack / AI Engineer",
    period: "Jun 2025 - Present",
    location: "Remote",
    challenge:
      "Take an MLOps and AI platform from single-tenant to multi-tenant production - spanning the React/Node product surface, Kubernetes infrastructure and GPU scheduling, and a shift from generative to agentic AI.",
    owned: [
      "Developed and operated Apps, Model Deployments, and Workspaces end-to-end across the full stack on Kubernetes-based infrastructure.",
      "Built a monitoring dashboard for resource usage, storage volumes, and network performance from Prometheus metrics for real-time operational visibility.",
      "Deployed MCP servers and integrated them with AI agents to enable tool calling and workflow automation.",
      "Built text-to-speech into the chat system to make conversational AI experiences feel more natural.",
    ],
    decisions: [
      "Implemented GPU slicing and allocation across multi-tenant and single-tenant architectures to optimize workspace and model-deployment resource utilization.",
      "Implemented agent guardrails and policy controls to keep agentic workflows reliable, secure, and governable.",
      "Contributed to migrating the platform from single-tenant to multi-tenant to improve scalability and collaboration.",
      "Contributed to the platform's shift from generative AI workflows toward an agentic AI architecture.",
    ],
    impact: [
      "Gave teams real-time visibility into compute, storage, and network health.",
      "Improved platform scalability and collaboration through the multi-tenant migration and tuned GPU allocation.",
      "Raised platform stability by debugging issues across frontend, backend, APIs, deployments, MCP integrations, and infrastructure.",
    ],
    lessons: [
      "Multi-tenancy is an architecture decision, not a feature - isolation and resource limits have to be designed in from the start.",
      "Agent reliability comes from guardrails and observability, not from the model alone.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "Kubernetes",
      "Docker",
      "MCP",
      "Agentic AI",
      "LLMs",
      "Prometheus",
      "REST APIs",
    ],
  },
  {
    company: "Katonic AI",
    role: "Full Stack Engineer",
    type: "Internship",
    period: "Jan 2025 - May 2025 · 5 mos",
    location: "Remote",
    owned: [
      "Developed and maintained full-stack applications built on generative-AI technologies.",
      "Designed and implemented responsive React and Next.js interfaces for AI-driven platforms, tuned for smooth interaction and performance.",
      "Built a file manager on the MERN stack with NFS and Kubernetes, enabling centralized, scalable dataset storage without external tools.",
      "Collaborated with cross-functional teams to design and implement scalable solutions.",
    ],
    impact: [
      "Optimized backend services for AI-powered platforms.",
      "Improved the end-user experience across AI-driven products.",
    ],
    stack: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "NFS",
      "Kubernetes",
      "Generative AI",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Education                                                          */
/* ------------------------------------------------------------------ */
export const EDUCATION = {
  degree: "B.Tech - Computer Science (AI & ML)",
  school: "Oriental Institute of Science and Technology",
  location: "Bhopal, India",
  period: "2021 - 2025", // TODO: confirm exact years
  score: "CGPA 7.2",
};

/* ------------------------------------------------------------------ */
/*  Coding journey - growth over time, not a list of achievements.     */
/* ------------------------------------------------------------------ */
export const JOURNEY: TimelineItem[] = [
  {
    year: "2021",
    title: "The first commit",
    description:
      "Fell for the web - turning ideas into things people could actually click and use.",
    icon: Code2,
  },
  {
    year: "2022",
    title: "Thinking in systems",
    description:
      "Moved from pages to products - components, state, and APIs that fit together.",
    icon: Boxes,
  },
  {
    year: "2023",
    title: "Full-stack, end to end",
    description:
      "Shipped complete MERN applications - auth, data, and polished frontends in production.",
    icon: Server,
  },
  {
    year: "2024",
    title: "Production engineering",
    description:
      "Focused on scalable architecture, cloud deployments, and backend systems people actually relied on.",
    icon: Building2,
  },
  {
    year: "2025",
    title: "AI platform engineering",
    description:
      "Joined Katonic AI - building AI platform surfaces on Kubernetes-based, GPU-scheduled, multi-tenant MLOps infrastructure.",
    icon: Bot,
  },
  {
    year: "2026",
    title: "Agentic AI & AI Engineering",
    description:
      "Shipped MCP servers and agentic AI at Katonic, and started going deeper into the foundations behind intelligent systems - Python, LLM applications, RAG, evaluation, and model-driven workflows.",
    icon: Sparkles,
    current: true,
  },
];

export type { LucideIcon };
