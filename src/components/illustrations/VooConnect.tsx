/** Conceptual visual for VooConnect — a social media interface concept
 *  (profile, post, subscription). Not a real screenshot. */
const P = {
  node: "#262019", stroke: "rgba(255,255,255,0.10)", accent: "#C77B4E",
  accent2: "#E4D2B8", text: "#EBE4DB", muted: "#9a8f84",
};

export default function VooConnect() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Conceptual social media interface">
      <defs>
        <linearGradient id="voo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d1813" /><stop offset="1" stopColor="#141008" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#voo-bg)" />
      <circle cx="150" cy="150" r="150" fill={P.accent} opacity="0.06" />

      {/* phone */}
      <g transform="translate(250,34)">
        <rect x="0" y="0" width="190" height="300" rx="24" fill={P.node} stroke={P.stroke} strokeWidth="1.3" />
        <rect x="12" y="14" width="166" height="272" rx="14" fill="#17130f" />
        {/* profile header */}
        <circle cx="42" cy="46" r="16" fill={P.accent} opacity="0.85" />
        <rect x="66" y="38" width="70" height="6" rx="3" fill="rgba(255,255,255,0.35)" />
        <rect x="66" y="50" width="46" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
        <rect x="150" y="38" width="22" height="18" rx="9" fill={P.accent} />
        <text x="161" y="51" textAnchor="middle" fill="#1c130d" fontSize="9" fontWeight="700" fontFamily="var(--font-body),sans-serif">★</text>
        {/* post card */}
        <rect x="18" y="76" width="154" height="104" rx="10" fill={P.node} stroke={P.stroke} />
        <rect x="18" y="76" width="154" height="66" rx="10" fill="#2f2720" />
        <path d="M40 132 L70 104 L96 126 L120 100 L150 132 Z" fill={P.accent} opacity="0.5" />
        <circle cx="64" cy="100" r="8" fill={P.accent2} opacity="0.7" />
        {/* actions */}
        <g transform="translate(28,156)" stroke={P.accent} strokeWidth="1.8" fill="none" strokeLinecap="round">
          <path d="M0 6 C0 0 8 0 8 6 C8 0 16 0 16 6 C16 11 8 16 8 16 C8 16 0 11 0 6 Z" />
          <circle cx="40" cy="8" r="7" />
          <path d="M72 2 L84 8 L72 14 L75 8 Z" fill={P.accent} />
        </g>
        {/* second post lines */}
        <rect x="18" y="192" width="154" height="10" rx="5" fill="rgba(255,255,255,0.14)" />
        <rect x="18" y="208" width="110" height="10" rx="5" fill="rgba(255,255,255,0.1)" />
        {/* bottom nav */}
        <rect x="12" y="258" width="166" height="28" rx="10" fill="#211a15" />
        {[30, 70, 110, 150].map((cx, i) => (
          <circle key={i} cx={cx} cy={272} r={i === 0 ? 5 : 4} fill={i === 0 ? P.accent : "rgba(255,255,255,0.25)"} />
        ))}
      </g>

      <text x="70" y="70" fill={P.muted} fontSize="11" letterSpacing="0.14em" fontFamily="var(--font-body),sans-serif">PROFILES · SHARING</text>
      <text x="70" y="92" fill={P.muted} fontSize="11" letterSpacing="0.14em" fontFamily="var(--font-body),sans-serif">SUBSCRIPTIONS</text>

      <text x="20" y="346" fill={P.muted} fontSize="9.5" letterSpacing="0.12em" fontFamily="var(--font-body),sans-serif">
        CONCEPTUAL VISUALIZATION — NOT AN ACTUAL SCREENSHOT
      </text>
    </svg>
  );
}
