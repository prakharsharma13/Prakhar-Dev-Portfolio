import type { Project } from "@/types";

/**
 * Production-quality projects only - the portfolio's primary showcase.
 * These are NOT repeated in the GitHub section (which shows engineering
 * activity instead). Drop a real screenshot at /public/projects/<slug>.jpg
 * to replace the abstract preview.
 */
export const PROJECTS: Project[] = [
  {
    slug: "jobvault",
    title: "JobVault",
    tagline:
      "A full-stack job-search workspace built around Kanban workflows, application tracking, resume management, and analytics.",
    year: "2025",
    kind: "dashboard",
    thumbnail: "/projects/jobvault.jpg",
    category: "Full-Stack App",
    statuses: ["Full Stack", "Productivity", "SaaS"],
    description:
      "A full-stack workspace for running a job search like a pipeline - move applications through a Kanban board, keep resumes organized, and track progress with built-in analytics.",
    achievements: [
      "Kanban board to move applications through structured stages",
      "Centralized application tracking and resume management",
      "Analytics over the pipeline, backed by JWT authentication",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "JWT", "Tailwind"],
    github: "https://github.com/prakharsharma13", // TODO: JobVault repo URL
    demo: "",
    caseStudy: {
      problem:
        "A job search sprawls across email, spreadsheets, and browser tabs. It's easy to lose track of which stage each application is in and hard to see the whole pipeline at a glance.",
      motivation:
        "I wanted one workspace that treats a job search like a pipeline - every application tracked on a board, resumes in one place, and progress visible through analytics.",
      decisions: [
        "Next.js with TypeScript for a fast, type-safe UI with route-level code splitting.",
        "A Kanban model as the core abstraction so an application's stage is always explicit and draggable.",
        "MongoDB for flexible application documents that vary in shape per role and company.",
        "JWT authentication so the workspace is private and per-user.",
      ],
      architecture: ["Next.js client", "Node API", "Auth (JWT)", "MongoDB", "Resume storage", "Analytics"],
      challenges: [
        "Keeping the board's UI in sync with the server when moving applications between stages.",
        "Modeling application data so tracking and analytics stay consistent as the pipeline grows.",
      ],
      results: [
        "Turned a scattered, stressful process into one organized, trackable workspace.",
        "A single view of the whole pipeline, from applied to offer.",
      ],
      lessons: [
        "Choosing the Kanban stage as the core model kept the rest of the app simple.",
      ],
      future: ["Richer analytics across stages", "Reminders and follow-up nudges"],
    },
  },
  {
    slug: "codevitals",
    title: "CodeVitals",
    tagline:
      "An AI-powered repository health toolkit that analyzes codebases and exposes actionable diagnostics through an npm package and MCP interface.",
    year: "2025",
    kind: "codevitals",
    category: "Developer Tool",
    statuses: ["Open Source", "npm Package", "MCP Server"],
    description:
      "A developer tool that analyzes repository health and surfaces actionable diagnostics - shipped as an installable npm package and exposed over MCP so AI agents can call it directly.",
    achievements: [
      "Published as an installable npm package",
      "Exposes analysis to LLM agents over MCP as a callable tool",
      "Objective, actionable health diagnostics across a codebase",
    ],
    stack: ["Node.js", "TypeScript", "MCP", "npm", "CLI"],
    github: "https://github.com/prakharsharma13/codevitals",
    demo: "",
    caseStudy: {
      problem:
        "Teams have no fast, objective read on repository health - tests, docs, structure, risk - and nothing that plugs cleanly into AI agents.",
      motivation:
        "I wanted a tool that both a human and an agent could run in one command to get an honest picture of a codebase.",
      decisions: [
        "Shipped as an npm package for zero-friction install and CI use.",
        "Exposed the analysis over MCP so LLM agents can call it as a tool with a stable schema.",
        "Kept the core analyzers pure and composable so new checks are easy to add.",
      ],
      architecture: ["npm / CLI entry", "Analyzers (health checks)", "Report generator", "MCP server (tool interface)"],
      challenges: [
        "Designing MCP tool schemas that stay stable as checks evolve.",
        "Keeping analysis fast on large repositories.",
      ],
      results: [
        "One command yields a health report - usable in CI or by an AI agent.",
        "A real, published open-source developer tool, not a demo.",
      ],
      lessons: ["Treating the agent as a first-class consumer changed the API design for the better."],
      future: ["More language-aware checks", "Config presets per project type"],
    },
  },
  {
    slug: "seepcraft",
    title: "SeepCraft",
    tagline:
      "A production-focused e-commerce storefront for handcrafted home decor, engineered around reusable commerce components and a polished shopping experience.",
    year: "2025",
    kind: "gallery",
    thumbnail: "/projects/seepcraft.jpg",
    category: "Freelance Project",
    statuses: ["Freelance", "E-Commerce", "Production"],
    description:
      "A freelance e-commerce storefront for a handcrafted home-decor brand, built with Next.js and TypeScript around reusable product and commerce components.",
    achievements: [
      "Delivered as a real freelance client engagement",
      "Reusable product and commerce components across the storefront",
      "Fast, SEO-friendly catalog and product pages",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Commerce"],
    github: "https://github.com/prakharsharma13/seepcraft",
    demo: "", // TODO: live storefront URL if public
    caseStudy: {
      problem:
        "A handcrafted-decor brand needed a storefront that felt as premium as the products - not a generic template - while staying fast and easy to manage.",
      decisions: [
        "Structured the storefront around reusable product and commerce components to keep the frontend modular.",
        "Next.js and TypeScript for fast, SEO-friendly, type-safe catalog and product pages.",
        "A clean separation between catalog, cart, and checkout so the shopping flow stays maintainable.",
      ],
      architecture: ["Next.js storefront", "Typed catalog", "Cart & checkout", "Order flow"],
      challenges: [
        "Keeping image-heavy pages fast without sacrificing quality.",
        "Handling real commerce edge cases with a small, maintainable codebase.",
      ],
      results: [
        "A live, premium storefront delivered for a real client.",
        "A codebase the owner can actually run and grow.",
      ],
      lessons: ["Freelance work sharpens the instinct for scope, polish, and shipping."],
      future: ["Analytics + merchandising tools", "Richer product filtering"],
    },
  },
  {
    slug: "tempest",
    title: "Tempest",
    tagline:
      "An award-inspired cinematic web experience engineered around motion, visual hierarchy, and scroll-driven storytelling.",
    year: "2025",
    kind: "landing",
    thumbnail: "/projects/tempest.jpg",
    category: "UI Engineering",
    statuses: ["Motion Design", "Interaction"],
    description:
      "A cinematic web experience where motion, typography, and visual hierarchy carry the narrative - UI engineering applied to scroll-driven storytelling with Framer Motion and GSAP.",
    achievements: [
      "Scroll-driven, cinematic storytelling",
      "GPU-friendly transforms tuned for smooth 60fps motion",
      "Motion and typography treated as first-class design material",
    ],
    stack: ["Next.js", "Framer Motion", "GSAP", "Tailwind"],
    github: "https://github.com/prakharsharma13/tempest",
    demo: "",
    caseStudy: {
      problem:
        "Most portfolios prove engineering with logic, not feel. I wanted to prove craft extends to motion - a cinematic, award-caliber experience that still performs.",
      decisions: [
        "Scroll-driven storytelling that reveals the narrative as you move through the page.",
        "GPU-friendly transforms and careful orchestration to hold 60fps.",
        "Typography and spacing treated as first-class design material.",
      ],
      architecture: ["Scroll orchestration layer", "Animation components", "Motion timeline", "Rendered experience"],
      challenges: [
        "Keeping complex, continuous animation smooth across devices.",
        "Sequencing many moving parts without the page feeling busy.",
      ],
      results: ["A memorable, award-inspired showcase that feels engineered, not flashy."],
      lessons: ["Restraint is the hardest part of motion design - knowing what not to animate."],
      future: ["A reusable motion system extracted from it"],
    },
  },
  {
    slug: "mern-ai-gpt",
    title: "MERN-AI-GPT",
    tagline:
      "A full-stack AI chat platform with authentication, streaming LLM responses, and persistent conversation history.",
    year: "2024",
    kind: "chat",
    thumbnail: "/projects/mern-ai-gpt.jpg",
    featured: true,
    category: "Full-Stack AI App",
    statuses: ["Full Stack", "AI", "Streaming"],
    description:
      "A full-stack AI application built on the MERN stack - authenticated conversations, token-by-token streaming responses, and durable per-user chat history over a clean React/Node API.",
    achievements: [
      "Token-by-token streaming for a real-time chat feel",
      "Authenticated, per-user conversation history",
      "Clean React client over a Node/Express API",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "LLM", "JWT"],
    github: "https://github.com/prakharsharma13/MERN-AI-GPT",
    demo: "",
    caseStudy: {
      problem:
        "Most side-project chat apps feel like demos - no streaming, no history, no auth, and a UI that gets in the way.",
      motivation:
        "I wanted to build the full stack of a real AI chat product: authentication, a streaming interface, and durable history - not just a prompt box wired to an API.",
      decisions: [
        "Streamed responses over the wire so the interface feels alive instead of waiting on a spinner.",
        "Stored conversations in MongoDB keyed per user for durable, resumable history.",
        "Kept a clean React client / Node API boundary so each side could evolve independently.",
        "Added JWT authentication so it behaves like a real, multi-user product.",
      ],
      architecture: ["React client", "Node / Express API", "Auth (JWT)", "MongoDB", "LLM provider"],
      challenges: [
        "Rendering streamed tokens smoothly without layout thrash.",
        "Keeping conversation state consistent between the client and stored history.",
      ],
      results: [
        "A complete full-stack AI app - auth, streaming, and persistence - rather than a demo.",
        "A chat experience that feels immediate and stays out of the way.",
      ],
      lessons: ["Streaming is 20% of the work and 80% of the feel."],
      future: ["Tool calling and retrieval over user documents"],
    },
  },
];

export const FEATURED_PROJECT = PROJECTS.find((p) => p.featured)!;
export const OTHER_PROJECTS = PROJECTS.filter((p) => !p.featured);
