/**
 * Illustrative architecture visualization for the Generali Group modernization
 * work — connected nodes, architectural layers and subtle data-flow dots.
 * Not an actual company screenshot; purely a conceptual diagram.
 */
const A = {
  panel: "#1b1714",
  node: "#262019",
  stroke: "rgba(255,255,255,0.10)",
  accent: "#C77B4E",
  accent2: "#E4D2B8",
  text: "#EBE4DB",
  muted: "#9a8f84",
  line: "rgba(199,123,78,0.55)",
};

type Node = { x: number; y: number; w: number; h: number; label: string; sub?: string; strong?: boolean };

const NODES: Node[] = [
  { x: 48, y: 58, w: 132, h: 48, label: "CatMap", sub: "Platform" },
  { x: 254, y: 58, w: 132, h: 48, label: "DataBridge", sub: "Integration" },
  { x: 452, y: 50, w: 150, h: 60, label: "Risk Modeler / IRP", sub: "Intelligent Risk Platform", strong: true },
  { x: 250, y: 150, w: 140, h: 48, label: "RESTful APIs", sub: "C# · .NET", strong: true },
  { x: 48, y: 244, w: 136, h: 50, label: "SQL Server", sub: "Data store" },
  { x: 430, y: 240, w: 162, h: 58, label: "AWS Cloud", sub: "Infrastructure" },
];

// edges as paths (also used for animated flow dots)
const EDGES = [
  { d: "M180 82 L254 82", flow: true },
  { d: "M386 82 L452 80", flow: false },
  { d: "M320 106 L320 150", flow: true },
  { d: "M250 182 L150 244", flow: false },
  { d: "M390 180 L452 240", flow: true },
  { d: "M532 110 L520 240", flow: false },
];

export default function GeneraliArchitecture() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Illustrative system architecture">
      <defs>
        <pattern id="gg-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
        </pattern>
        <linearGradient id="gg-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d1813" />
          <stop offset="1" stopColor="#141008" />
        </linearGradient>
      </defs>

      <rect width="640" height="360" fill="url(#gg-bg)" />
      <rect width="640" height="360" fill="url(#gg-grid)" />
      <circle cx="520" cy="70" r="150" fill={A.accent} opacity="0.08" />

      {/* edges */}
      {EDGES.map((e, i) => (
        <g key={i}>
          <path d={e.d} fill="none" stroke={A.line} strokeWidth="1.5" strokeDasharray="3 4" />
          {e.flow && (
            <circle r="3" fill={A.accent2}>
              <animateMotion dur="2.4s" repeatCount="indefinite" path={e.d} />
            </circle>
          )}
        </g>
      ))}

      {/* nodes */}
      {NODES.map((n, i) => (
        <g key={i}>
          <rect
            x={n.x}
            y={n.y}
            width={n.w}
            height={n.h}
            rx="8"
            fill={A.node}
            stroke={n.strong ? A.accent : A.stroke}
            strokeWidth={n.strong ? 1.4 : 1}
          />
          <rect x={n.x} y={n.y} width="3" height={n.h} rx="1.5" fill={n.strong ? A.accent : "rgba(255,255,255,0.14)"} />
          <text x={n.x + 16} y={n.y + (n.sub ? 22 : n.h / 2 + 4)} fill={A.text} fontSize="13" fontFamily="var(--font-body), sans-serif" fontWeight="600">
            {n.label}
          </text>
          {n.sub && (
            <text x={n.x + 16} y={n.y + 38} fill={A.muted} fontSize="9.5" letterSpacing="0.08em" fontFamily="var(--font-body), sans-serif">
              {n.sub.toUpperCase()}
            </text>
          )}
        </g>
      ))}

      <text x="20" y="346" fill={A.muted} fontSize="9.5" letterSpacing="0.12em" fontFamily="var(--font-body), sans-serif">
        ILLUSTRATIVE ARCHITECTURE — NOT AN ACTUAL SCREENSHOT
      </text>
    </svg>
  );
}
