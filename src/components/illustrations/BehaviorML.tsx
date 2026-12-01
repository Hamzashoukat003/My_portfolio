/** Conceptual visual for the Student Behavior Detection FYP — an image-processing
 *  + neural-network pipeline classifying activity. Not a real screenshot. */
const P = {
  node: "#262019", stroke: "rgba(255,255,255,0.10)", accent: "#C77B4E",
  accent2: "#E4D2B8", text: "#EBE4DB", muted: "#9a8f84", line: "rgba(199,123,78,0.45)",
};

export default function BehaviorML() {
  const layers = [
    { x: 250, n: 4 },
    { x: 330, n: 5 },
    { x: 410, n: 4 },
  ];
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Conceptual machine-learning pipeline">
      <defs>
        <linearGradient id="ml-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d1813" /><stop offset="1" stopColor="#141008" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#ml-bg)" />

      {/* input image frame with figure + bounding box */}
      <g transform="translate(40,96)">
        <rect x="0" y="0" width="150" height="150" rx="10" fill="#211b15" stroke={P.stroke} />
        <circle cx="75" cy="56" r="20" fill="rgba(255,255,255,0.18)" />
        <rect x="52" y="80" width="46" height="54" rx="10" fill="rgba(255,255,255,0.15)" />
        <rect x="40" y="30" width="70" height="112" rx="6" fill="none" stroke={P.accent} strokeWidth="2" strokeDasharray="5 4" />
        <text x="44" y="26" fill={P.accent} fontSize="9" fontFamily="var(--font-body),sans-serif">detected</text>
        <text x="0" y="168" fill={P.muted} fontSize="10" letterSpacing="0.1em" fontFamily="var(--font-body),sans-serif">IMAGE INPUT</text>
      </g>

      {/* edges input -> first layer */}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M190 171 L250 ${90 + i * 50}`} stroke={P.line} strokeWidth="1" />
      ))}

      {/* neural layers */}
      {layers.map((L, li) => (
        <g key={li}>
          {Array.from({ length: L.n }).map((_, ni) => {
            const y = 90 + ni * (170 / (L.n));
            return <circle key={ni} cx={L.x} cy={y} r="9" fill={P.node} stroke={P.accent} strokeWidth="1.3" />;
          })}
          {li < layers.length - 1 &&
            Array.from({ length: L.n }).map((_, a) =>
              Array.from({ length: layers[li + 1].n }).map((_, b) => (
                <path key={`${a}-${b}`}
                  d={`M${L.x + 9} ${90 + a * (170 / L.n)} L${layers[li + 1].x - 9} ${90 + b * (170 / layers[li + 1].n)}`}
                  stroke="rgba(199,123,78,0.18)" strokeWidth="0.7" />
              ))
            )}
        </g>
      ))}
      <text x="300" y="300" textAnchor="middle" fill={P.muted} fontSize="10" letterSpacing="0.1em" fontFamily="var(--font-body),sans-serif">NEURAL NETWORK</text>

      {/* output classification */}
      <g transform="translate(470,120)">
        <path d="M-50 51 L0 51" stroke={P.line} strokeWidth="1.2" />
        <rect x="0" y="0" width="132" height="44" rx="8" fill="#223020" stroke="#4e7a3e" />
        <circle cx="20" cy="22" r="6" fill="#7bd06a" />
        <text x="34" y="27" fill={P.text} fontSize="13" fontWeight="600" fontFamily="var(--font-body),sans-serif">Safe</text>
        <rect x="0" y="58" width="132" height="44" rx="8" fill="#33221f" stroke={P.accent} />
        <circle cx="20" cy="80" r="6" fill={P.accent} />
        <text x="34" y="85" fill={P.text} fontSize="13" fontWeight="600" fontFamily="var(--font-body),sans-serif">Suspicious</text>
        <text x="0" y="128" fill={P.muted} fontSize="10" letterSpacing="0.1em" fontFamily="var(--font-body),sans-serif">CLASSIFICATION</text>
      </g>

      <text x="20" y="346" fill={P.muted} fontSize="9.5" letterSpacing="0.12em" fontFamily="var(--font-body),sans-serif">
        CONCEPTUAL VISUALIZATION — NOT AN ACTUAL SCREENSHOT
      </text>
    </svg>
  );
}
