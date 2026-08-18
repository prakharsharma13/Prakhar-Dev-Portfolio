"use client";

import { useEffect, useMemo, useState, type ComponentType } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Activity,
  Cpu,
  Database,
  Globe,
  MessageSquareText,
  Rocket,
  SquareTerminal,
  User,
  Waypoints,
  Sparkles,
  Container,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { EASE_OUT } from "@/animations/variants";
import { Portrait } from "@/components/shared/portrait";

/* ------------------------------------------------------------------ */
/*  Model                                                              */
/* ------------------------------------------------------------------ */

type Icon = ComponentType<{ className?: string }>;

interface RNode {
  id: string;
  label: string;
  Icon: Icon;
  x: number; // design-space coords, canvas is 300 × 330
  y: number;
  hub?: boolean; // hovering a hub lights the whole graph
  portrait?: boolean; // render the monochrome portrait instead of an icon
}

interface REdge {
  from: string;
  to: string;
}

interface RMode {
  id: string;
  tab: string;
  nodes: RNode[];
  edges: REdge[];
  sequence: string[][]; // ordered wavefronts for the auto-loop
  statuses: string[]; // one live status per stage
}

const W = 300;
const H = 330;
const edgeKey = (e: REdge) => `${e.from}->${e.to}`;

const MODES: RMode[] = [
  {
    id: "profile",
    tab: "Profile",
    nodes: [
      { id: "prakhar", label: "Prakhar Sharma", Icon: User, x: 150, y: 28, hub: true, portrait: true },
      { id: "fse", label: "Full-Stack Engineer", Icon: Cpu, x: 150, y: 74 },
      { id: "aiplatform", label: "AI Platform", Icon: Sparkles, x: 150, y: 120 },
      { id: "mcp", label: "MCP Servers", Icon: Waypoints, x: 150, y: 166, hub: true },
      { id: "devtools", label: "Developer Tools", Icon: SquareTerminal, x: 150, y: 212 },
      { id: "infra", label: "Infrastructure", Icon: Container, x: 150, y: 258 },
      { id: "prod", label: "Production Systems", Icon: Rocket, x: 150, y: 304 },
    ],
    edges: [
      { from: "prakhar", to: "fse" },
      { from: "fse", to: "aiplatform" },
      { from: "aiplatform", to: "mcp" },
      { from: "mcp", to: "devtools" },
      { from: "devtools", to: "infra" },
      { from: "infra", to: "prod" },
    ],
    sequence: [
      ["prakhar"],
      ["fse"],
      ["aiplatform"],
      ["mcp"],
      ["devtools"],
      ["infra"],
      ["prod"],
    ],
    statuses: [
      "Available",
      "Engineering",
      "AI Platform",
      "MCP Active",
      "Tooling",
      "Deploying",
      "In Production",
    ],
  },
  {
    id: "runtime",
    tab: "Runtime",
    nodes: [
      { id: "user", label: "User Query", Icon: User, x: 150, y: 32 },
      { id: "agent", label: "Agent Runtime", Icon: Cpu, x: 150, y: 92, hub: true },
      { id: "github", label: "GitHub", Icon: SiGithub, x: 58, y: 158 },
      { id: "browser", label: "Browser", Icon: Globe, x: 150, y: 158 },
      { id: "db", label: "Database", Icon: Database, x: 242, y: 158 },
      { id: "gateway", label: "MCP Gateway", Icon: Waypoints, x: 150, y: 220, hub: true },
      { id: "llm", label: "LLM Engine", Icon: Activity, x: 150, y: 272 },
      { id: "res", label: "Streaming Response", Icon: MessageSquareText, x: 150, y: 312 },
    ],
    edges: [
      { from: "user", to: "agent" },
      { from: "agent", to: "github" },
      { from: "agent", to: "browser" },
      { from: "agent", to: "db" },
      { from: "github", to: "gateway" },
      { from: "browser", to: "gateway" },
      { from: "db", to: "gateway" },
      { from: "gateway", to: "llm" },
      { from: "llm", to: "res" },
    ],
    sequence: [
      ["user"],
      ["agent"],
      ["github", "browser", "db"],
      ["gateway"],
      ["llm"],
      ["res"],
    ],
    statuses: [
      "Connected",
      "Memory Active",
      "Tool Calling",
      "Sync Complete",
      "Streaming",
      "Response Ready",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function EngineeringRuntime() {
  const [modeIndex, setModeIndex] = useState(0);
  const [stage, setStage] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);
  const [reduced, setReduced] = useState(false);

  const [req, setReq] = useState(1284);
  const [latency, setLatency] = useState(46);
  const [spark, setSpark] = useState<number[]>(() =>
    Array.from({ length: 14 }, (_, i) => 30 + ((i * 13) % 34))
  );

  const mode = MODES[modeIndex];

  // Honour reduced-motion: freeze on a representative frame.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Auto-loop the wavefront through the current mode.
  useEffect(() => {
    if (reduced) {
      setStage(mode.sequence.length - 1);
      return;
    }
    const id = setInterval(() => {
      setStage((s) => {
        const next = s + 1;
        if (next > mode.sequence.length) {
          setReq((r) => r + 1); // one completed request per loop
          return 0;
        }
        return next;
      });
    }, 1400);
    return () => clearInterval(id);
  }, [reduced, mode.sequence.length]);

  // Advance metrics whenever the stage changes.
  useEffect(() => {
    const base = 38 + stage * 7 + (modeIndex === 1 ? 6 : 0);
    setLatency(base);
    setSpark((prev) => [...prev.slice(1), base]);
  }, [stage, modeIndex]);

  // Switch "tabs" every ~9s.
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setModeIndex((m) => (m + 1) % MODES.length);
      setStage(0);
    }, 9000);
    return () => clearInterval(id);
  }, [reduced]);

  const active = useMemo(
    () => deriveActive(mode, stage, hovered),
    [mode, stage, hovered]
  );

  const status = hovered
    ? "Inspecting"
    : mode.statuses[Math.min(stage, mode.statuses.length - 1)] ?? "Connected";

  /* --- cursor parallax / tilt --------------------------------------- */
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 18 });
  const sry = useSpring(ry, { stiffness: 120, damping: 18 });
  const rotateX = useTransform(srx, (v) => `${v}deg`);
  const rotateY = useTransform(sry, (v) => `${v}deg`);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
    const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
    ry.set(dx * 6);
    rx.set(-dy * 6);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    setHovered(null);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-sm"
      style={{ perspective: 1200 }}
    >
      {/* ambient glow */}
      <div aria-hidden className="bloom absolute -inset-10 -z-10 opacity-90 blur-2xl" />

      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        animate={{ opacity: 1, y: reduced ? 0 : [0, -8, 0], scale: 1 }}
        transition={{
          opacity: { duration: 0.9, ease: EASE_OUT, delay: 0.4 },
          scale: { duration: 0.9, ease: EASE_OUT, delay: 0.4 },
          y: reduced
            ? { duration: 0.9, delay: 0.4 }
            : { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="surface glow overflow-hidden rounded-2xl"
      >
        {/* ---- title bar ---- */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-foreground/20 dark:bg-white/15" />
            <span className="size-2.5 rounded-full bg-foreground/20 dark:bg-white/15" />
            <span className="size-2.5 rounded-full bg-foreground/20 dark:bg-white/15" />
          </span>
          <span className="ml-1.5 font-mono text-[11px] text-muted-foreground">
            engineering-runtime.tsx
          </span>
          <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] text-foreground/80">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-blue/70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent-blue" />
            </span>
            {status}
          </span>
        </div>

        {/* ---- tab bar (modes) ---- */}
        <div className="flex items-center gap-1 border-b border-border px-3 py-1.5">
          {MODES.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setModeIndex(i);
                setStage(0);
              }}
              className={`rounded-md px-2.5 py-1 font-mono text-[10px] transition-colors ${
                i === modeIndex
                  ? "bg-foreground/[0.06] text-foreground dark:bg-white/[0.06]"
                  : "text-muted-foreground/70 hover:text-foreground"
              }`}
            >
              {m.tab}
            </button>
          ))}
        </div>

        {/* ---- canvas ---- */}
        <div className="relative aspect-[300/330] w-full overflow-hidden">
          {/* faint internal grid */}
          <div className="bg-grid absolute inset-0 opacity-[0.5]" />
          {/* soft internal light */}
          <div className="bloom absolute inset-0 opacity-60" />

          {/* edges + particles */}
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="absolute inset-0 size-full"
            aria-hidden
          >
            {mode.edges.map((e) => {
              const a = mode.nodes.find((n) => n.id === e.from)!;
              const b = mode.nodes.find((n) => n.id === e.to)!;
              const on = active.edges.has(edgeKey(e));
              const len = Math.hypot(b.x - a.x, b.y - a.y);
              return (
                <g key={edgeKey(e)}>
                  <path
                    d={`M${a.x} ${a.y} L${b.x} ${b.y}`}
                    className={on ? "stroke-accent-blue/70" : "stroke-foreground/20 dark:stroke-white/[0.08]"}
                    strokeWidth={on ? 1.5 : 1}
                    fill="none"
                    style={{ transition: "stroke 0.5s ease" }}
                  />
                  {on && !reduced && (
                    <path
                      d={`M${a.x} ${a.y} L${b.x} ${b.y}`}
                      className="mcp-flow stroke-accent-blue"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      fill="none"
                      style={{ "--len": len } as React.CSSProperties}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* nodes */}
          {mode.nodes.map((node) => {
            const on = active.nodes.has(node.id);
            const dim = hovered !== null && !on;
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setHovered(node.id)}
                onFocus={() => setHovered(node.id)}
                onBlur={() => setHovered(null)}
                aria-label={node.label}
                style={{
                  left: `${(node.x / W) * 100}%`,
                  top: `${(node.y / H) * 100}%`,
                }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border px-2.5 py-1.5 backdrop-blur-sm transition-all duration-500 ${
                  on
                    ? "z-10 scale-[1.06] border-accent-blue/50 bg-accent-blue/[0.1] text-foreground shadow-[0_0_24px_-6px_rgba(96,165,250,0.55)]"
                    : "border-border bg-foreground/[0.03] text-muted-foreground hover:border-foreground/30 hover:text-foreground dark:bg-white/[0.03] dark:hover:border-white/25"
                } ${dim ? "opacity-40" : "opacity-100"}`}
              >
                {on && (
                  <span
                    aria-hidden
                    className="absolute -inset-px -z-10 rounded-lg border border-accent-blue/40 opacity-70 [animation:ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"
                  />
                )}
                <span className="flex items-center gap-1.5">
                  {node.portrait ? (
                    <Portrait className="size-4 rounded-full border border-foreground/20 dark:border-white/20" />
                  ) : (
                    <node.Icon
                      className={`size-3 ${on ? "text-accent-blue" : "text-current"}`}
                    />
                  )}
                  <span className="text-[10px] font-medium">{node.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* ---- footer ---- */}
        <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/70">
            Production AI Workflow
          </span>
          <div className="flex items-center gap-3 font-mono text-[10px] text-muted-foreground">
            <Sparkline data={spark} />
            <span className="tabular-nums text-foreground/70">{latency}ms</span>
            <span className="hidden tabular-nums sm:inline">
              {(req / 1000).toFixed(1)}k req
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function deriveActive(mode: RMode, stage: number, hovered: string | null) {
  if (hovered) {
    const node = mode.nodes.find((n) => n.id === hovered);
    if (node?.hub) {
      return {
        nodes: new Set(mode.nodes.map((n) => n.id)),
        edges: new Set(mode.edges.map(edgeKey)),
      };
    }
    const edges = mode.edges.filter((e) => e.from === hovered || e.to === hovered);
    return {
      nodes: new Set([hovered, ...edges.flatMap((e) => [e.from, e.to])]),
      edges: new Set(edges.map(edgeKey)),
    };
  }
  const cur = mode.sequence[stage] ?? [];
  const prev = stage > 0 ? mode.sequence[stage - 1] ?? [] : [];
  return {
    nodes: new Set(cur),
    edges: new Set(
      mode.edges
        .filter((e) => prev.includes(e.from) && cur.includes(e.to))
        .map(edgeKey)
    ),
  };
}

/** Tiny live activity graph in the footer. */
function Sparkline({ data }: { data: number[] }) {
  const max = Math.max(...data, 1);
  return (
    <span className="flex h-4 items-end gap-[2px]" aria-hidden>
      {data.map((v, i) => (
        <span
          key={i}
          className="w-[2px] rounded-full bg-foreground/30 transition-[height] duration-500 dark:bg-white/20"
          style={{ height: `${Math.max(12, (v / max) * 100)}%` }}
        />
      ))}
    </span>
  );
}
