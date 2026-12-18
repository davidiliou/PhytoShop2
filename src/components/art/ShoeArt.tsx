import { useId } from "react";

const WHEELS = [
  { cx: 168, cy: 372, r: 30 },
  { cx: 214, cy: 348, r: 24 },
  { cx: 292, cy: 366, r: 28 },
  { cx: 338, cy: 342, r: 22 },
];

export function ShoeArt() {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;

  return (
    <svg className="product-svg" viewBox="0 0 760 480" role="img" aria-label="Chaussure TANGLUNE avec 4 roues déployables">
      <defs>
        <radialGradient id={id("glow")} cx="40%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#ffb080" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffb080" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("mesh")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8ef" />
          <stop offset="40%" stopColor="#e7c49a" />
          <stop offset="100%" stopColor="#8a5528" />
        </linearGradient>
        <linearGradient id={id("sole")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a5364" />
          <stop offset="45%" stopColor="#232833" />
          <stop offset="100%" stopColor="#10131a" />
        </linearGradient>
        <linearGradient id={id("rubber")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3a3a" />
          <stop offset="55%" stopColor="#141414" />
          <stop offset="100%" stopColor="#050505" />
        </linearGradient>
        <radialGradient id={id("hub")} cx="35%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#f4f7fb" />
          <stop offset="45%" stopColor="#b7c2ce" />
          <stop offset="100%" stopColor="#5d6b78" />
        </radialGradient>
        <linearGradient id={id("phone")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#243044" />
          <stop offset="100%" stopColor="#0c1018" />
        </linearGradient>
        <filter id={id("soft")} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <ellipse cx="280" cy="250" rx="210" ry="120" fill={`url(#${id("glow")})`} />
      <ellipse cx="280" cy="410" rx="190" ry="18" fill="#102033" opacity="0.18" />

      <path d="M92 286c34-62 92-96 168-102 58-4 104 10 142 8 46-2 78 22 96 58 8 16 10 36 4 52H118c-22 2-32-8-26-16z" fill={`url(#${id("mesh")})`} />
      <path d="M128 250c40-28 90-40 140-36" fill="none" stroke="#fff" strokeWidth="7" opacity="0.45" strokeLinecap="round" />
      <path d="M150 214h168l8 62H142z" fill="#1c140e" opacity="0.55" />
      <path d="M168 230h132M166 248h136M170 266h120" stroke="#f6e7cf" strokeWidth="1.6" opacity="0.55" />
      <g fill="#1a120c">
        <circle cx="186" cy="246" r="3.2" />
        <circle cx="224" cy="244" r="3.2" />
        <circle cx="262" cy="244" r="3.2" />
        <circle cx="300" cy="246" r="3.2" />
      </g>
      <path d="M186 246c12-14 26-14 38 0M224 244c12-12 26-12 38 2" fill="none" stroke="#1a120c" strokeWidth="2" />
      <path d="M390 176c22-18 52-12 64 14 6 14 2 24-8 32" fill="#f4e2c6" stroke="#7a4e24" strokeWidth="2" />
      <ellipse cx="424" cy="188" rx="22" ry="12" fill="#140e0a" />
      <path d="M448 198c12 10 16 36 8 70" fill="none" stroke="#6a4120" strokeWidth="8" strokeLinecap="round" />
      <path d="M110 268c18 10 30 8 42-4" fill="none" stroke="#fff" strokeWidth="2" opacity="0.5" />

      <path d="M78 300h392c18 0 28 16 22 32-8 24-36 40-74 40H140c-42 0-74-14-82-36-6-16 4-36 20-36z" fill={`url(#${id("sole")})`} />
      <path d="M104 316h340" stroke="#F26522" strokeWidth="4" strokeLinecap="round" />
      <path d="M118 348h64M250 344h70M360 340h48" stroke="#8b93a6" strokeWidth="5" strokeLinecap="round" opacity="0.4" />
      <g fill="#07090d">
        <ellipse cx="168" cy="332" rx="26" ry="8" />
        <ellipse cx="214" cy="318" rx="20" ry="6" />
        <ellipse cx="292" cy="328" rx="24" ry="7" />
        <ellipse cx="338" cy="316" rx="18" ry="6" />
      </g>

      {WHEELS.map((wheel) => (
        <g key={`${wheel.cx}-${wheel.cy}`} filter={`url(#${id("soft")})`}>
          <ellipse cx={wheel.cx} cy={wheel.cy + wheel.r * 0.72} rx={wheel.r * 0.8} ry={6} fill="#102033" opacity="0.2" />
        </g>
      ))}
      {WHEELS.map((wheel) => (
        <g key={`w-${wheel.cx}`}>
          <path d={`M ${wheel.cx - 6} 332 v ${wheel.cy - wheel.r - 332 + 4}`} stroke="#d7dee8" strokeWidth="4" strokeLinecap="round" />
          <circle cx={wheel.cx} cy={wheel.cy} r={wheel.r} fill={`url(#${id("rubber")})`} />
          <circle cx={wheel.cx} cy={wheel.cy} r={wheel.r - 3} fill="none" stroke="#2b2b2b" strokeWidth="2" />
          {Array.from({ length: 10 }, (_, index) => (
            <line
              key={index}
              x1={wheel.cx}
              y1={wheel.cy - wheel.r + 2}
              x2={wheel.cx}
              y2={wheel.cy - wheel.r + 9}
              stroke="#0a0a0a"
              strokeWidth="2"
              transform={`rotate(${index * 36} ${wheel.cx} ${wheel.cy})`}
            />
          ))}
          <circle cx={wheel.cx} cy={wheel.cy} r={wheel.r * 0.42} fill={`url(#${id("hub")})`} />
          <circle cx={wheel.cx} cy={wheel.cy} r={wheel.r * 0.16} fill="#4e5964" />
          <circle cx={wheel.cx - wheel.r * 0.1} cy={wheel.cy - wheel.r * 0.12} r={wheel.r * 0.06} fill="#fff" opacity="0.85" />
          <path
            d={`M ${wheel.cx - wheel.r * 0.15} ${wheel.cy - wheel.r + 3} A ${wheel.r} ${wheel.r} 0 0 1 ${wheel.cx + wheel.r * 0.55} ${wheel.cy - wheel.r * 0.35}`}
            fill="none"
            stroke="#fff"
            strokeWidth="1.6"
            opacity="0.35"
          />
        </g>
      ))}

      <g>
        <rect x="530" y="86" width="150" height="270" rx="24" fill={`url(#${id("phone")})`} stroke="#F26522" strokeWidth="2" />
        <rect x="542" y="106" width="126" height="214" rx="12" fill="#10151f" />
        <text x="605" y="138" textAnchor="middle" fill="#F26522" fontFamily="Syne, sans-serif" fontSize="14" fontWeight="700">
          TANGLUNE
        </text>
        <text x="605" y="160" textAnchor="middle" fill="#c5ccd8" fontFamily="Manrope, sans-serif" fontSize="11">
          4 roues
        </text>
        <rect x="556" y="178" width="98" height="34" rx="10" fill="#222838" />
        <text x="605" y="200" textAnchor="middle" fill="#9aa3b5" fontFamily="Manrope, sans-serif" fontSize="12">
          Marche
        </text>
        <rect x="556" y="220" width="98" height="38" rx="10" fill="#F26522" />
        <text x="605" y="244" textAnchor="middle" fill="#1a1208" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700">
          Déployées
        </text>
        <text x="605" y="286" textAnchor="middle" fill="#f4f6fb" fontFamily="Manrope, sans-serif" fontSize="12">
          Bluetooth · 18 km
        </text>
      </g>
    </svg>
  );
}
