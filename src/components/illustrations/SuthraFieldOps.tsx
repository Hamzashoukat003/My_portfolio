/**
 * Conceptual visualization for the Suthra Punjab field-operations work —
 * a map with GPS-verified customer visits and a mobile field-ops interface
 * (QR scanning, offline sync). Not a screenshot of the actual application.
 */
const S = {
  accent: "#C77B4E",
  accent2: "#E4D2B8",
  text: "#EBE4DB",
  muted: "#9a8f84",
  panel: "#241f19",
  stroke: "rgba(255,255,255,0.10)",
  road: "rgba(255,255,255,0.08)",
};

function Pin({ x, y, verified }: { x: number; y: number; verified?: boolean }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <ellipse cx="0" cy="15" rx="8" ry="3" fill="rgba(0,0,0,0.35)" />
      <path
        d="M0,-15 C7,-15 12,-10 12,-3 C12,5 0,15 0,15 C0,15 -12,5 -12,-3 C-12,-10 -7,-15 0,-15 Z"
        fill={verified ? S.accent : "#3a322a"}
        stroke={verified ? S.accent2 : S.accent}
        strokeWidth="1.2"
      />
      <circle cx="0" cy="-3" r="4.2" fill="#161210" />
      {verified && <path d="M-2,-3 L-0.4,-1 L2.4,-5" fill="none" stroke={S.accent2} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  );
}

export default function SuthraFieldOps() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Conceptual field-operations visualization">
      <defs>
        <linearGradient id="sp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d1813" />
          <stop offset="1" stopColor="#141008" />
        </linearGradient>
        <pattern id="sp-grid" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M26 0H0V26" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="640" height="360" fill="url(#sp-bg)" />
      <rect width="640" height="360" fill="url(#sp-grid)" />

      {/* ---- MAP (left) ---- */}
      <g>
        {/* roads */}
        <path d="M-10 120 Q160 90 430 150" fill="none" stroke={S.road} strokeWidth="10" strokeLinecap="round" />
        <path d="M40 -10 Q90 150 60 360" fill="none" stroke={S.road} strokeWidth="9" strokeLinecap="round" />
        <path d="M-10 250 Q200 230 420 290" fill="none" stroke={S.road} strokeWidth="8" strokeLinecap="round" />
        <path d="M250 -10 Q230 160 300 360" fill="none" stroke={S.road} strokeWidth="7" strokeLinecap="round" />

        {/* route between visits */}
        <path id="sp-route" d="M90 150 L210 110 L300 210 L390 180" fill="none" stroke={S.accent} strokeWidth="2" strokeDasharray="4 5" opacity="0.8" />
        <circle r="3.5" fill={S.accent2}>
          <animateMotion dur="3s" repeatCount="indefinite" path="M90 150 L210 110 L300 210 L390 180" />
        </circle>

        <Pin x={90} y={150} verified />
        <Pin x={210} y={110} verified />
        <Pin x={300} y={210} />
        <Pin x={390} y={180} verified />

        <text x="24" y="40" fill={S.muted} fontSize="10" letterSpacing="0.14em" fontFamily="var(--font-body), sans-serif">
          GPS-VERIFIED CUSTOMER VISITS
        </text>
      </g>

      {/* ---- PHONE (right) ---- */}
      <g transform="translate(446,52)">
        <rect x="0" y="0" width="150" height="258" rx="20" fill={S.panel} stroke={S.stroke} strokeWidth="1.3" />
        <rect x="10" y="12" width="130" height="234" rx="12" fill="#17130f" />
        {/* header */}
        <rect x="10" y="12" width="130" height="36" rx="12" fill={S.accent} opacity="0.9" />
        <text x="22" y="35" fill="#1c130d" fontSize="12" fontWeight="700" fontFamily="var(--font-body), sans-serif">Field Ops</text>
        {/* mini map */}
        <rect x="22" y="60" width="106" height="52" rx="7" fill="#221c16" stroke={S.stroke} />
        <path d="M30 100 Q60 74 120 92" fill="none" stroke={S.road} strokeWidth="4" />
        <g transform="translate(74,86) scale(0.6)"><Pin x={0} y={0} verified /></g>
        {/* list row */}
        <rect x="22" y="122" width="106" height="30" rx="6" fill="#221c16" />
        <circle cx="38" cy="137" r="7" fill={S.accent} opacity="0.8" />
        <rect x="52" y="131" width="50" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
        <rect x="52" y="140" width="34" height="3.5" rx="1.75" fill="rgba(255,255,255,0.15)" />
        {/* QR */}
        <g transform="translate(22,162)">
          <rect width="30" height="30" rx="4" fill="#221c16" stroke={S.stroke} />
          <rect x="6" y="6" width="6" height="6" fill={S.accent2} />
          <rect x="18" y="6" width="6" height="6" fill={S.accent2} />
          <rect x="6" y="18" width="6" height="6" fill={S.accent2} />
          <rect x="16" y="16" width="4" height="4" fill={S.accent2} />
          <rect x="22" y="20" width="4" height="4" fill={S.accent2} />
        </g>
        <text x="58" y="174" fill={S.text} fontSize="9" fontFamily="var(--font-body), sans-serif">QR scan</text>
        <text x="58" y="186" fill={S.muted} fontSize="8" fontFamily="var(--font-body), sans-serif">verify visit</text>
        {/* offline sync */}
        <g transform="translate(22,200)">
          <path d="M4 10 A9 9 0 1 1 7 16" fill="none" stroke={S.accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M7 16 L3 16 L4 20" fill="none" stroke={S.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <text x="46" y="214" fill={S.text} fontSize="9" fontFamily="var(--font-body), sans-serif">Offline sync</text>
        <text x="46" y="226" fill={S.muted} fontSize="8" fontFamily="var(--font-body), sans-serif">queued · 3</text>
      </g>

      <text x="24" y="346" fill={S.muted} fontSize="9.5" letterSpacing="0.12em" fontFamily="var(--font-body), sans-serif">
        CONCEPTUAL VISUALIZATION — NOT THE ACTUAL APP
      </text>
    </svg>
  );
}
