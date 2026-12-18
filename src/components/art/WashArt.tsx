import { useId } from "react";

export function WashArt() {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;
  const pots = [
    [248, 210],
    [292, 206],
    [336, 210],
    [252, 268],
    [300, 264],
    [344, 270],
  ];

  return (
    <svg className="product-svg" viewBox="0 0 720 460" role="img" aria-label="Laveur de laboratoire Shimadzu Wash Auto">
      <defs>
        <linearGradient id={id("steel")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7fafc" />
          <stop offset="28%" stopColor="#c5d0dc" />
          <stop offset="55%" stopColor="#eef3f8" />
          <stop offset="100%" stopColor="#8ea0b3" />
        </linearGradient>
        <linearGradient id={id("glass")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d7f1ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0A66C2" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id={id("water")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7ecbff" />
          <stop offset="100%" stopColor="#004B87" />
        </linearGradient>
        <filter id={id("shadow")} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#102033" floodOpacity="0.25" />
        </filter>
      </defs>
      <ellipse cx="360" cy="400" rx="180" ry="16" fill="#102033" opacity="0.16" />
      <g filter={`url(#${id("shadow")})`}>
        <rect x="150" y="70" width="340" height="310" rx="22" fill={`url(#${id("steel")})`} stroke="#5d7084" strokeWidth="2" />
        <rect x="168" y="96" width="230" height="250" rx="14" fill="#071422" />
        <rect x="176" y="104" width="214" height="234" rx="10" fill={`url(#${id("glass")})`} />
        <path d="M190 120c18 40 18 90 0 150" fill="none" stroke="#fff" strokeWidth="6" opacity="0.35" strokeLinecap="round" />
        {pots.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="28" height="36" rx="6" fill="#e8eef4" stroke="#8aa0b8" />
            <rect x={x + 4} y={y + 8} width="20" height="16" rx="3" fill={`url(#${id("water")})`} opacity="0.85" />
            <path d={`M ${x + 6} ${y - 18} q 8 10 16 0`} fill="none" stroke="#7ecbff" strokeWidth="2" />
          </g>
        ))}
        <rect x="412" y="110" width="58" height="210" rx="10" fill="#12324f" />
        <circle cx="441" cy="150" r="14" fill="#F26522" />
        <circle cx="441" cy="190" r="8" fill="#3ee0a2" />
        <rect x="424" y="220" width="34" height="8" rx="3" fill="#7ecbff" />
        <rect x="424" y="238" width="34" height="8" rx="3" fill="#d7e4f2" />
        <text x="320" y="360" textAnchor="middle" fill="#004B87" fontFamily="Syne, sans-serif" fontSize="16" fontWeight="700">
          WASH AUTO
        </text>
      </g>
    </svg>
  );
}
