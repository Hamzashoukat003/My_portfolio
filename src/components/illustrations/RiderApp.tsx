/** Conceptual visual for the Rider (Ride Safr) app — route tracking with
 *  pickup/drop points and ETA. Not a real screenshot. */
const P = {
  node: "#262019", stroke: "rgba(255,255,255,0.10)", accent: "#C77B4E",
  accent2: "#E4D2B8", text: "#EBE4DB", muted: "#9a8f84", road: "rgba(255,255,255,0.08)",
};

function Pin({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <ellipse cx="0" cy="14" rx="7" ry="2.5" fill="rgba(0,0,0,0.35)" />
      <path d="M0,-14 C7,-14 11,-9 11,-3 C11,4 0,14 0,14 C0,14 -11,4 -11,-3 C-11,-9 -7,-14 0,-14 Z" fill={P.accent} stroke={P.accent2} strokeWidth="1.1" />
      <circle cx="0" cy="-3" r="4" fill="#161210" />
      <text x="0" y="-22" textAnchor="middle" fill={P.muted} fontSize="9" fontFamily="var(--font-body),sans-serif">{label}</text>
    </g>
  );
}

export default function RiderApp() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Conceptual ride booking visualization">
      <defs>
        <linearGradient id="ride-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d1813" /><stop offset="1" stopColor="#141008" />
        </linearGradient>
        <pattern id="ride-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="360" fill="url(#ride-bg)" />
      <rect width="640" height="360" fill="url(#ride-grid)" />

      {/* roads */}
      <path d="M-10 90 Q180 60 460 140" fill="none" stroke={P.road} strokeWidth="10" strokeLinecap="round" />
      <path d="M80 -10 Q120 160 70 360" fill="none" stroke={P.road} strokeWidth="9" />
      <path d="M-10 270 Q220 250 470 300" fill="none" stroke={P.road} strokeWidth="8" />

      {/* route */}
      <path id="ride-route" d="M110 120 L220 150 L300 110 L410 170" fill="none" stroke={P.accent} strokeWidth="2.4" strokeDasharray="5 5" />
      {/* moving car dot */}
      <g>
        <rect x="-9" y="-6" width="18" height="12" rx="3" fill={P.accent2}>
          <animateMotion dur="3.2s" repeatCount="indefinite" path="M110 120 L220 150 L300 110 L410 170" rotate="auto" />
        </rect>
      </g>
      <Pin x={110} y={120} label="PICKUP" />
      <Pin x={410} y={170} label="DROP" />

      {/* ETA card */}
      <g transform="translate(430,214)">
        <rect x="0" y="0" width="172" height="96" rx="12" fill={P.node} stroke={P.stroke} />
        <text x="16" y="28" fill={P.muted} fontSize="10" letterSpacing="0.1em" fontFamily="var(--font-body),sans-serif">ESTIMATED</text>
        <text x="16" y="56" fill={P.text} fontSize="22" fontWeight="700" fontFamily="var(--font-body),sans-serif">12 min</text>
        <text x="16" y="78" fill={P.accent2} fontSize="12" fontFamily="var(--font-body),sans-serif">4.3 km · scheduled</text>
      </g>

      <text x="24" y="44" fill={P.muted} fontSize="11" letterSpacing="0.14em" fontFamily="var(--font-body),sans-serif">ROUTE TRACKING</text>

      <text x="20" y="346" fill={P.muted} fontSize="9.5" letterSpacing="0.12em" fontFamily="var(--font-body),sans-serif">
        CONCEPTUAL VISUALIZATION — NOT AN ACTUAL SCREENSHOT
      </text>
    </svg>
  );
}
