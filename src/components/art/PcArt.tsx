import { useId } from "react";
import { ThermalCanvas } from "./ThermalCanvas";

export function PcArt() {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;

  return (
    <>
      <svg className="product-svg" viewBox="0 0 720 480" role="img" aria-label="Tour PC gamer CustomMade avec ventilateurs, GPU et cœur IA thermique">
        <defs>
          <radialGradient id={id("glow")} cx="42%" cy="48%" r="40%">
            <stop offset="0%" stopColor="#8b6cff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8b6cff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id("case")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#323a4d" />
            <stop offset="45%" stopColor="#161b26" />
            <stop offset="100%" stopColor="#0c1018" />
          </linearGradient>
          <linearGradient id={id("edge")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e4dcff" />
            <stop offset="100%" stopColor="#6a59c8" />
          </linearGradient>
          <filter id={id("bloom")} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="300" cy="240" rx="180" ry="160" fill={`url(#${id("glow")})`} />
        <ellipse cx="300" cy="430" rx="120" ry="14" fill="#000" opacity="0.35" />

        <path d="M168 48h250c18 0 30 12 30 30v330c0 22-14 36-36 40H196c-26-4-40-20-40-42V78c0-18 6-30 12-30z" fill={`url(#${id("case")})`} stroke={`url(#${id("edge")})`} strokeWidth="3" />
        <path d="M196 34h196c10 0 16 8 12 16l-8 14H196l-10-14c-4-8 0-16 10-16z" fill="#2a3142" />

        <rect x="196" y="78" width="196" height="292" rx="12" fill="#080c14" stroke="#7d6cff" strokeWidth="1.5" />

        <g fill="none" stroke="#8d82e6" strokeWidth="5">
          <circle cx="294" cy="128" r="26" />
          <circle cx="294" cy="196" r="26" />
          <circle cx="294" cy="264" r="26" />
        </g>
        <g stroke="#d9d0ff" strokeWidth="1.6" opacity="0.9">
          <path d="M294 110v36M278 128h32M294 178v36M278 196h32M294 246v36M278 264h32" />
        </g>
        <g fill="#1a1030" stroke="#c8b6ff" strokeWidth="2" filter={`url(#${id("bloom")})`}>
          <circle cx="294" cy="128" r="7" />
          <circle cx="294" cy="196" r="7" />
          <circle cx="294" cy="264" r="7" />
        </g>

        <rect x="214" y="308" width="160" height="42" rx="8" fill="#141026" stroke="#5ce1ff" strokeWidth="1.5" />
        <text x="294" y="334" textAnchor="middle" fill="#bfefff" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700">
          GPU LUMEN
        </text>

        <path d="M196 70c-30 36-38 90-18 160" fill="none" stroke="#5ce1ff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        <path d="M430 64c26 40 28 100 8 168" fill="none" stroke="#ff8a5b" strokeWidth="5" strokeLinecap="round" opacity="0.45" />

        <g fontFamily="Manrope, sans-serif" fontSize="13">
          <rect x="470" y="120" width="176" height="168" rx="16" fill="#121826" stroke="rgba(180,160,255,.5)" />
          <text x="490" y="150" fill="#c8b6ff" fontFamily="Syne, sans-serif" fontSize="14" fontWeight="700">
            IA THERMIQUE
          </text>
          <text x="490" y="180" fill="#e6e8f0">CPU 71° → 54°</text>
          <text x="490" y="204" fill="#e6e8f0">GPU 64° → 48°</text>
          <text x="490" y="228" fill="#e6e8f0">SSD surveillé</text>
          <text x="490" y="258" fill="#5ce1ff" fontWeight="700">
            Charge anticipée
          </text>
        </g>
        <rect x="470" y="304" width="176" height="78" rx="14" fill="#121826" stroke="rgba(180,160,255,.4)" />
        <text x="490" y="326" fill="#9aa3b5" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="700">
          COURBE THERMIQUE
        </text>

        <g fill="#8e97aa">
          <rect x="214" y="392" width="160" height="5" rx="2" />
          <rect x="214" y="404" width="160" height="5" rx="2" />
        </g>
        <circle cx="392" cy="400" r="6" fill="#3ee0a2" />
        <rect x="186" y="418" width="36" height="10" rx="3" fill="#2a3142" />
        <rect x="360" y="418" width="36" height="10" rx="3" fill="#2a3142" />
      </svg>
      <ThermalCanvas />
    </>
  );
}
