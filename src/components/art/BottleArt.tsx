import { useId } from "react";

const SIPS = ["Yuzu", "Fraise des bois", "Menthe glacée", "Mangue-passion"];

export function BottleArt() {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;

  return (
    <>
      <svg className="product-svg" viewBox="0 0 720 460" role="img" aria-label="Canette Power Ade caméléon aux saveurs changeantes">
        <defs>
          <radialGradient id={id("glow")} cx="50%" cy="55%" r="46%">
            <stop offset="0%" stopColor="#ff4d9a" stopOpacity="0.4" />
            <stop offset="45%" stopColor="#3dffc5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#3dffc5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id("can")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f7fbff" />
            <stop offset="18%" stopColor="#c5d0dc" />
            <stop offset="50%" stopColor="#f4f7fb" />
            <stop offset="82%" stopColor="#9aa8b8" />
            <stop offset="100%" stopColor="#eef3f8" />
          </linearGradient>
          <linearGradient id={id("liquid")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffe56b" />
            <stop offset="28%" stopColor="#ff4d8d" />
            <stop offset="58%" stopColor="#3dffc5" />
            <stop offset="100%" stopColor="#4db6ff" />
          </linearGradient>
          <clipPath id={id("clip")}>
            <rect x="292" y="118" width="136" height="250" rx="28" />
          </clipPath>
          <filter id={id("soft")} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <ellipse cx="360" cy="250" rx="210" ry="140" fill={`url(#${id("glow")})`} />

        <g className="orbit orbit-a">
          <circle cx="150" cy="150" r="28" fill="#ffe56b" />
          <text x="150" y="154" textAnchor="middle" fill="#1a1408" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="700">
            Yuzu
          </text>
        </g>
        <g className="orbit orbit-b">
          <circle cx="560" cy="128" r="32" fill="#ff4d8d" />
          <text x="560" y="124" textAnchor="middle" fill="#fff" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="700">
            Fraise
          </text>
          <text x="560" y="138" textAnchor="middle" fill="#fff" fontFamily="Manrope, sans-serif" fontSize="10">
            des bois
          </text>
        </g>
        <g className="orbit orbit-c">
          <circle cx="168" cy="330" r="30" fill="#3dffc5" />
          <text x="168" y="334" textAnchor="middle" fill="#06241c" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="700">
            Menthe
          </text>
        </g>
        <g className="orbit orbit-d">
          <circle cx="575" cy="318" r="34" fill="#ff8a3d" />
          <text x="575" y="314" textAnchor="middle" fill="#2a1206" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="700">
            Mangue
          </text>
          <text x="575" y="328" textAnchor="middle" fill="#2a1206" fontFamily="Manrope, sans-serif" fontSize="10">
            passion
          </text>
        </g>

        <g className="hue-spin">
          <ellipse cx="360" cy="300" rx="78" ry="120" fill={`url(#${id("liquid")})`} opacity="0.45" filter={`url(#${id("soft")})`} />
        </g>

        <path d="M318 86h84c8 0 12 6 12 12v16H306V98c0-6 4-12 12-12z" fill="#1b212b" />
        <rect x="300" y="108" width="120" height="16" rx="4" fill="#d5dde6" />
        <path d="M292 124h136c10 0 18 8 20 18v214c0 28-24 48-52 48h-72c-28 0-52-20-52-48V142c2-10 10-18 20-18z" fill={`url(#${id("can")})`} />
        <g clipPath={`url(#${id("clip")})`} className="hue-spin">
          <rect x="292" y="176" width="136" height="210" fill={`url(#${id("liquid")})`} />
          <path d="M292 196c24 16 48-16 72 0s48-10 64 6v-40H292z" fill="#fff" opacity="0.28" />
          <path d="M300 250c20 18 40-8 70 4 20 8 36 6 50-4" fill="none" stroke="#fff" strokeWidth="3" opacity="0.35" />
          <path d="M308 310c24 14 40-12 74 2 18 8 30 6 42-2" fill="none" stroke="#fff" strokeWidth="3" opacity="0.28" />
        </g>
        <path d="M318 150h18c40 40 40 120 8 200" fill="none" stroke="#fff" strokeWidth="8" opacity="0.35" strokeLinecap="round" />

        <text x="360" y="236" textAnchor="middle" fill="#1a120c" fontFamily="Syne, sans-serif" fontSize="18" fontWeight="800">
          POWER
        </text>
        <text x="360" y="258" textAnchor="middle" fill="#1a120c" fontFamily="Syne, sans-serif" fontSize="16" fontWeight="800">
          ADE
        </text>
        <text x="360" y="292" textAnchor="middle" fill="#fff" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="700" letterSpacing="1.5">
          CAMÉLÉON
        </text>

        <path d="M470 210c16 8 22 20 16 34" fill="none" stroke="#ff4d8d" strokeWidth="3" strokeLinecap="round" />
        <circle cx="492" cy="252" r="5" fill="#3dffc5" />
        <circle cx="250" cy="214" r="4" fill="#ffe56b" />
        <circle cx="236" cy="246" r="3" fill="#4db6ff" />
      </svg>
      <div className="sip-cycle" aria-hidden="true">
        {SIPS.map((sip) => (
          <span key={sip}>{sip}</span>
        ))}
      </div>
    </>
  );
}
