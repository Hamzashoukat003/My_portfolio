/** Conceptual visual for ANS — a mobile network-package interface concept
 *  (packages, usage tracking). Not a real screenshot. */
const P = {
  node: "#262019", stroke: "rgba(255,255,255,0.10)", accent: "#C77B4E",
  accent2: "#E4D2B8", text: "#EBE4DB", muted: "#9a8f84",
};
const PKGS = [
  { y: 150, name: "Daily", v: "2 GB" },
  { y: 196, name: "Weekly", v: "12 GB" },
  { y: 242, name: "Monthly", v: "50 GB" },
];

export default function AnsNetwork() {
  const r = 34, C = 2 * Math.PI * r, used = 0.68;
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Conceptual network package interface">
      <defs>
        <linearGradient id="ans-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d1813" /><stop offset="1" stopColor="#141008" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#ans-bg)" />

      {/* phone */}
      <g transform="translate(60,34)">
        <rect x="0" y="0" width="200" height="300" rx="24" fill={P.node} stroke={P.stroke} strokeWidth="1.3" />
        <rect x="12" y="14" width="176" height="272" rx="14" fill="#17130f" />
        {/* usage ring */}
        <g transform="translate(100,74)">
          <circle r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="8" />
          <circle r={r} fill="none" stroke={P.accent} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={`${C * used} ${C}`} transform="rotate(-90)" />
          <text y="-2" textAnchor="middle" fill={P.text} fontSize="15" fontWeight="700" fontFamily="var(--font-body),sans-serif">68%</text>
          <text y="12" textAnchor="middle" fill={P.muted} fontSize="8" fontFamily="var(--font-body),sans-serif">used</text>
        </g>
        {/* package rows */}
        {PKGS.map((p, i) => (
          <g key={i} transform={`translate(0,${p.y - 34})`}>
            <rect x="18" y="0" width="164" height="36" rx="8" fill={i === 1 ? "#33281f" : P.node} stroke={i === 1 ? P.accent : P.stroke} />
            <text x="32" y="22" fill={P.text} fontSize="12" fontWeight="600" fontFamily="var(--font-body),sans-serif">{p.name}</text>
            <text x="170" y="22" textAnchor="end" fill={P.accent2} fontSize="11" fontFamily="var(--font-body),sans-serif">{p.v}</text>
          </g>
        ))}
      </g>

      {/* signal + labels */}
      <g transform="translate(420,120)">
        {[0, 1, 2, 3].map((b) => (
          <rect key={b} x={b * 22} y={40 - (14 + b * 10)} width="14" height={14 + b * 10} rx="2" fill={b < 3 ? P.accent : "rgba(255,255,255,0.2)"} />
        ))}
        <text x="0" y="78" fill={P.muted} fontSize="11" letterSpacing="0.12em" fontFamily="var(--font-body),sans-serif">USAGE TRACKING</text>
        <text x="0" y="98" fill={P.muted} fontSize="11" letterSpacing="0.12em" fontFamily="var(--font-body),sans-serif">EXPIRY ALERTS</text>
        <text x="0" y="118" fill={P.muted} fontSize="11" letterSpacing="0.12em" fontFamily="var(--font-body),sans-serif">PACKAGE ACTIVATION</text>
      </g>

      <text x="20" y="346" fill={P.muted} fontSize="9.5" letterSpacing="0.12em" fontFamily="var(--font-body),sans-serif">
        CONCEPTUAL VISUALIZATION — NOT AN ACTUAL SCREENSHOT
      </text>
    </svg>
  );
}
