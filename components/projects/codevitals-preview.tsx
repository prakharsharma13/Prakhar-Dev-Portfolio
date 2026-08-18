/**
 * Bespoke preview for the CodeVitals open-source developer tool - styled like
 * a documentation hero (Prisma / shadcn / Turborepo), NOT a SaaS dashboard.
 * Pure SVG (viewBox 800×500 = 16:10) so it scales crisply at any size.
 */

const ACCENT = "#4F8CFF";
const OK = "#42D392";
const TXT = "#E8E8EF";
const SUB = "#8B8B96";
const MUT = "#5C5C66";
const PANEL = "rgba(255,255,255,0.025)";
const BORDER = "rgba(255,255,255,0.09)";

const mono = "ui-monospace, 'SF Mono', Menlo, monospace";
const sans = "ui-sans-serif, system-ui, sans-serif";

function Badge({
  x,
  w,
  label,
  accent,
}: {
  x: number;
  w: number;
  label: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={28}
        width={w}
        height={22}
        rx={11}
        fill={accent ? "rgba(79,140,255,0.1)" : "rgba(255,255,255,0.03)"}
        stroke={accent ? "rgba(79,140,255,0.4)" : BORDER}
      />
      <text
        x={x + w / 2}
        y={43}
        textAnchor="middle"
        fontFamily={mono}
        fontSize={10.5}
        fill={accent ? ACCENT : SUB}
      >
        {label}
      </text>
    </g>
  );
}

function Metric({
  x,
  y,
  label,
  value,
  color = TXT,
}: {
  x: number;
  y: number;
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <g>
      <text x={x} y={y} fontFamily={sans} fontSize={9.5} fill={SUB}>
        {label}
      </text>
      <text x={x} y={y + 20} fontFamily={mono} fontSize={17} fontWeight={600} fill={color}>
        {value}
      </text>
    </g>
  );
}

export function CodeVitalsPreview() {
  return (
    <svg
      viewBox="0 0 800 500"
      className="size-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="CodeVitals - an open-source npm package that analyzes repository health with AI and MCP support"
    >
      <defs>
        <linearGradient id="cv-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0c0c11" />
          <stop offset="1" stopColor="#08080b" />
        </linearGradient>
        <radialGradient id="cv-glow" cx="0.2" cy="0" r="0.9">
          <stop offset="0" stopColor="rgba(79,140,255,0.16)" />
          <stop offset="1" stopColor="rgba(79,140,255,0)" />
        </radialGradient>
      </defs>

      <rect width="800" height="500" fill="url(#cv-bg)" />
      <rect width="800" height="500" fill="url(#cv-glow)" />

      {/* ---- Header ---- */}
      <rect x="20" y="24" width="30" height="30" rx="9" fill="rgba(79,140,255,0.12)" stroke="rgba(79,140,255,0.35)" />
      <path d="M28 39 l5 5 l9 -11" fill="none" stroke={ACCENT} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="60" y="44" fontFamily={mono} fontSize="17" fontWeight="600" fill={TXT}>
        codevitals
      </text>
      <Badge x={430} w={48} label="npm" />
      <Badge x={486} w={62} label="v1.0.0" />
      <Badge x={556} w={86} label="TypeScript" />
      <Badge x={650} w={130} label="MCP Compatible" accent />

      {/* ---- Left: VS Code file tree ---- */}
      <rect x="20" y="72" width="300" height="248" rx="12" fill={PANEL} stroke={BORDER} />
      <g>
        <circle cx="38" cy="90" r="4" fill="#3a3a44" />
        <circle cx="52" cy="90" r="4" fill="#3a3a44" />
        <circle cx="66" cy="90" r="4" fill="#3a3a44" />
        <text x="86" y="94" fontFamily={mono} fontSize="9.5" fill={MUT} letterSpacing="1">
          EXPLORER
        </text>
      </g>
      <line x1="20" y1="108" x2="320" y2="108" stroke={BORDER} />
      {/* tree */}
      {[
        { x: 42, y: 132, t: "codevitals", folder: true },
        { x: 58, y: 156, t: "src", folder: true },
        { x: 78, y: 180, t: "analyzer.ts", ext: "ts" },
        { x: 78, y: 204, t: "report.ts", ext: "ts" },
        { x: 78, y: 228, t: "mcp.ts", ext: "ts", hot: true },
        { x: 78, y: 252, t: "index.ts", ext: "ts" },
        { x: 58, y: 276, t: "package.json", ext: "json" },
        { x: 58, y: 300, t: "README.md", ext: "md" },
      ].map((n) => (
        <g key={n.t}>
          {n.folder ? (
            <path
              d={`M${n.x - 14} ${n.y - 7} h9 l2 3 h5 v7 h-16 z`}
              fill={n.t === "codevitals" ? "rgba(79,140,255,0.5)" : "rgba(255,255,255,0.28)"}
            />
          ) : (
            <rect
              x={n.x - 13}
              y={n.y - 8}
              width="7"
              height="9"
              rx="1.5"
              fill={n.ext === "ts" ? (n.hot ? ACCENT : "rgba(79,140,255,0.55)") : "rgba(255,255,255,0.22)"}
            />
          )}
          <text
            x={n.x}
            y={n.y}
            fontFamily={mono}
            fontSize="12.5"
            fill={n.folder ? TXT : n.hot ? ACCENT : SUB}
            fontWeight={n.folder ? 600 : 400}
          >
            {n.t}
          </text>
        </g>
      ))}

      {/* ---- Right: terminal + health report ---- */}
      <rect x="336" y="72" width="444" height="248" rx="12" fill={PANEL} stroke={BORDER} />
      <circle cx="354" cy="90" r="4" fill="#3a3a44" />
      <circle cx="368" cy="90" r="4" fill="#3a3a44" />
      <circle cx="382" cy="90" r="4" fill="#3a3a44" />
      <text x="402" y="94" fontFamily={mono} fontSize="9.5" fill={MUT}>
        codevitals - zsh
      </text>
      <line x1="336" y1="108" x2="780" y2="108" stroke={BORDER} />

      <text x="356" y="132" fontFamily={mono} fontSize="12.5" fill={SUB}>
        <tspan fill={ACCENT}>$</tspan> npm install codevitals
      </text>
      <text x="356" y="154" fontFamily={mono} fontSize="12.5" fill={SUB}>
        <tspan fill={OK}>✔</tspan> Repository scanned
      </text>
      <line x1="356" y1="168" x2="760" y2="168" stroke={BORDER} strokeDasharray="2 4" />

      {/* health grid */}
      <Metric x={356} y={196} label="Repository Health" value="94/100" color={ACCENT} />
      <Metric x={570} y={196} label="Security Issues" value="0" color={OK} />
      <Metric x={356} y={244} label="Unused Dependencies" value="2" />
      <Metric x={570} y={244} label="Duplicate Code" value="3%" />
      <Metric x={356} y={292} label="AI Suggestions" value="14" color={ACCENT} />
      <g>
        <text x={570} y={292} fontFamily={sans} fontSize="9.5" fill={SUB}>
          MCP Ready
        </text>
        <text x={570} y={312} fontFamily={mono} fontSize="17" fontWeight={600} fill={OK}>
          ✓
        </text>
      </g>

      {/* ---- Bottom-left: architecture ---- */}
      <rect x="20" y="336" width="452" height="144" rx="12" fill={PANEL} stroke={BORDER} />
      <text x="38" y="360" fontFamily={mono} fontSize="9.5" fill={MUT} letterSpacing="1">
        ARCHITECTURE
      </text>
      {/* nodes */}
      <ArchNode x={36} y={392} w={96} label="GitHub Repo" />
      <ArchNode x={172} y={392} w={116} label="CodeVitals Engine" accent />
      <ArchNode x={342} y={370} w={104} label="AI Score" small />
      <ArchNode x={342} y={402} w={104} label="Report" small />
      <ArchNode x={342} y={434} w={104} label="MCP Server" small />
      {/* arrows */}
      <line x1="132" y1="408" x2="170" y2="408" stroke={MUT} strokeWidth="1.4" markerEnd="url(#cv-arrow)" />
      <path d="M288 408 h20 v-24 h30" fill="none" stroke={MUT} strokeWidth="1.4" markerEnd="url(#cv-arrow)" />
      <path d="M288 408 h34" fill="none" stroke={MUT} strokeWidth="1.4" markerEnd="url(#cv-arrow)" />
      <path d="M288 408 h20 v24 h30" fill="none" stroke={MUT} strokeWidth="1.4" markerEnd="url(#cv-arrow)" />
      <defs>
        <marker id="cv-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M2 2 L8 5 L2 8" fill="none" stroke={MUT} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* ---- Bottom-right: code snippet ---- */}
      <rect x="488" y="336" width="292" height="144" rx="12" fill={PANEL} stroke={BORDER} />
      <text x="506" y="360" fontFamily={mono} fontSize="9.5" fill={MUT}>
        example.ts
      </text>
      <line x1="488" y1="370" x2="780" y2="370" stroke={BORDER} />
      <g fontFamily={mono} fontSize="11">
        <text x="506" y="392">
          <tspan fill={ACCENT}>import</tspan>
          <tspan fill={SUB}> {"{ analyze }"} </tspan>
          <tspan fill={ACCENT}>from</tspan>
          <tspan fill={OK}> &quot;codevitals&quot;</tspan>
        </text>
        <text x="506" y="418">
          <tspan fill={ACCENT}>const</tspan>
          <tspan fill={TXT}> report </tspan>
          <tspan fill={SUB}>= </tspan>
          <tspan fill={ACCENT}>await</tspan>
          <tspan fill={TXT}> analyze</tspan>
          <tspan fill={SUB}>({"{"}</tspan>
        </text>
        <text x="524" y="436" fill={SUB}>
          repo: <tspan fill={OK}>&quot;owner/project&quot;</tspan>
        </text>
        <text x="506" y="454" fill={SUB}>{"})"}</text>
        <text x="506" y="472">
          <tspan fill={SUB}>console.</tspan>
          <tspan fill={TXT}>log</tspan>
          <tspan fill={SUB}>(report.score)</tspan>
        </text>
      </g>
    </svg>
  );
}

function ArchNode({
  x,
  y,
  w,
  label,
  accent,
  small,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  accent?: boolean;
  small?: boolean;
}) {
  const h = small ? 22 : 32;
  return (
    <g>
      <rect
        x={x}
        y={y - h / 2}
        width={w}
        height={h}
        rx={7}
        fill={accent ? "rgba(79,140,255,0.1)" : "rgba(255,255,255,0.03)"}
        stroke={accent ? "rgba(79,140,255,0.4)" : BORDER}
      />
      <text
        x={x + w / 2}
        y={y + 4}
        textAnchor="middle"
        fontFamily={mono}
        fontSize={small ? 10 : 11.5}
        fill={accent ? ACCENT : SUB}
      >
        {label}
      </text>
    </g>
  );
}
