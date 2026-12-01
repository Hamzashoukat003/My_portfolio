/** Conceptual visual for the BYB ERP platform — inventory, sales and finance
 *  modules over a shared database with role-based access. Not a real screenshot. */
const P = {
  node: "#262019", stroke: "rgba(255,255,255,0.10)", accent: "#C77B4E",
  accent2: "#E4D2B8", text: "#EBE4DB", muted: "#9a8f84", line: "rgba(199,123,78,0.5)",
};

const MODS = [
  { x: 40, y: 56, label: "Inventory", sub: "Stock · SKUs" },
  { x: 250, y: 56, label: "Sales", sub: "Orders" },
  { x: 460, y: 56, label: "Finance", sub: "Ledger" },
];

export default function BybErp() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Conceptual ERP modules visualization">
      <defs>
        <linearGradient id="byb-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d1813" /><stop offset="1" stopColor="#141008" />
        </linearGradient>
        <pattern id="byb-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="360" fill="url(#byb-bg)" />
      <rect width="640" height="360" fill="url(#byb-grid)" />

      {/* module cards with mini metrics */}
      {MODS.map((m, i) => (
        <g key={i}>
          <rect x={m.x} y={m.y} width="140" height="92" rx="10" fill={P.node} stroke={P.stroke} />
          <rect x={m.x} y={m.y} width="140" height="3" rx="1.5" fill={P.accent} />
          <text x={m.x + 14} y={m.y + 26} fill={P.text} fontSize="14" fontWeight="600" fontFamily="var(--font-body),sans-serif">{m.label}</text>
          <text x={m.x + 14} y={m.y + 42} fill={P.muted} fontSize="9" letterSpacing="0.08em" fontFamily="var(--font-body),sans-serif">{m.sub.toUpperCase()}</text>
          {/* mini bars */}
          {[0, 1, 2, 3].map((b) => (
            <rect key={b} x={m.x + 16 + b * 20} y={m.y + 78 - (12 + b * 6)} width="12" height={12 + b * 6} rx="2" fill={b === 2 ? P.accent : "rgba(255,255,255,0.18)"} />
          ))}
          <path d={`M${m.x + 70} ${m.y + 92} L${m.x + 70} 210 L320 210`} fill="none" stroke={P.line} strokeWidth="1.3" strokeDasharray="3 4" />
        </g>
      ))}

      {/* central database */}
      <g transform="translate(260,196)">
        <ellipse cx="60" cy="14" rx="60" ry="14" fill={P.node} stroke={P.accent} strokeWidth="1.4" />
        <path d="M0 14 V54 A60 14 0 0 0 120 54 V14" fill={P.node} stroke={P.accent} strokeWidth="1.4" />
        <ellipse cx="60" cy="34" rx="60" ry="14" fill="none" stroke="rgba(255,255,255,0.12)" />
        <ellipse cx="60" cy="54" rx="60" ry="14" fill="none" stroke="rgba(255,255,255,0.12)" />
        <text x="60" y="88" textAnchor="middle" fill={P.text} fontSize="12" fontWeight="600" fontFamily="var(--font-body),sans-serif">SQL Server</text>
      </g>

      {/* RBAC lock */}
      <g transform="translate(486,236)">
        <rect x="0" y="12" width="40" height="30" rx="5" fill={P.node} stroke={P.accent} strokeWidth="1.3" />
        <path d="M8 12 V6 A12 12 0 0 1 32 6 V12" fill="none" stroke={P.accent} strokeWidth="2.4" />
        <circle cx="20" cy="26" r="3.5" fill={P.accent2} />
        <text x="20" y="58" textAnchor="middle" fill={P.muted} fontSize="9" letterSpacing="0.06em" fontFamily="var(--font-body),sans-serif">RBAC</text>
      </g>

      <text x="20" y="346" fill={P.muted} fontSize="9.5" letterSpacing="0.12em" fontFamily="var(--font-body),sans-serif">
        CONCEPTUAL VISUALIZATION — NOT AN ACTUAL SCREENSHOT
      </text>
    </svg>
  );
}
