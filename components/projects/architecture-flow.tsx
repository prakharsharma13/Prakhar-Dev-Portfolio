"use client";

import {
  Code2,
  Server,
  ShieldCheck,
  Database,
  Sparkles,
  CreditCard,
  type LucideIcon,
} from "lucide-react";

/**
 * Animated architecture diagram for the featured project - data continuously
 * streams along the edges (Client → API → Auth / DB / Storage). Nodes are
 * HTML (crisp icons + labels); edges + beads are SVG in a matched coordinate
 * space so everything lines up as the container scales.
 */

const W = 320;
const H = 220;

interface Node {
  id: string;
  label: string;
  sub: string;
  icon: LucideIcon;
  x: number;
  y: number;
  hub?: boolean;
}

const NODES: Node[] = [
  { id: "client", label: "Client", sub: "React", icon: Code2, x: 52, y: 110 },
  { id: "api", label: "API", sub: "Node · Express", icon: Server, x: 160, y: 110, hub: true },
  { id: "auth", label: "Auth", sub: "JWT", icon: ShieldCheck, x: 270, y: 34 },
  { id: "db", label: "MongoDB", sub: "chats", icon: Database, x: 270, y: 86 },
  { id: "llm", label: "LLM", sub: "streaming", icon: Sparkles, x: 270, y: 138 },
  { id: "pay", label: "Payments", sub: "Stripe", icon: CreditCard, x: 270, y: 190 },
];

const EDGES: [string, string, number][] = [
  ["client", "api", 0],
  ["api", "auth", 0.6],
  ["api", "db", 0.85],
  ["api", "llm", 1.1],
  ["api", "pay", 1.35],
];

const byId = (id: string) => NODES.find((n) => n.id === id)!;

export function ArchitectureFlow() {
  return (
    <div className="relative aspect-[320/220] w-full">
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
        {EDGES.map(([from, to, delay]) => {
          const a = byId(from);
          const b = byId(to);
          const len = Math.hypot(b.x - a.x, b.y - a.y);
          return (
            <g key={`${from}-${to}`}>
              <path
                d={`M${a.x} ${a.y} L${b.x} ${b.y}`}
                className="stroke-white/[0.1]"
                strokeWidth={1}
                fill="none"
              />
              <path
                d={`M${a.x} ${a.y} L${b.x} ${b.y}`}
                className="mcp-flow stroke-accent-blue"
                strokeWidth={2}
                strokeLinecap="round"
                fill="none"
                style={{ "--len": len, animationDelay: `${delay}s` } as React.CSSProperties}
              />
            </g>
          );
        })}
      </svg>

      {NODES.map((node) => (
        <div
          key={node.id}
          style={{ left: `${(node.x / W) * 100}%`, top: `${(node.y / H) * 100}%` }}
          className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border px-2.5 py-1.5 backdrop-blur-sm ${
            node.hub
              ? "border-accent-blue/40 bg-accent-blue/[0.08]"
              : "border-border bg-white/[0.04]"
          }`}
        >
          <node.icon
            className={`size-3.5 ${node.hub ? "text-accent-blue" : "text-muted-foreground"}`}
          />
          <span className="leading-tight">
            <span className="block text-[11px] font-medium text-foreground">
              {node.label}
            </span>
            <span className="block font-mono text-[9px] text-muted-foreground/70">
              {node.sub}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}
