import { useId } from "react";

const SPOKES = Array.from({ length: 18 }, (_, index) => index * 20);

export function TeleporterArt() {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;

  return (
    <svg
      className="product-svg"
      viewBox="0 0 900 700"
      role="img"
      aria-label="Grande cabine téléporteur Téléflash, plateforme omnidirectionnelle et lueur bleue"
    >
      <defs>
        <radialGradient id={id("fog")} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#d7f1ff" stopOpacity="0.95" />
          <stop offset="18%" stopColor="#49b4ff" stopOpacity="0.75" />
          <stop offset="42%" stopColor="#1d5bff" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#0a1c55" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("metal")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e7f2ff" />
          <stop offset="35%" stopColor="#8ea4bd" />
          <stop offset="100%" stopColor="#1a2738" />
        </linearGradient>
        <linearGradient id={id("glass")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9f3ff" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#1a62ff" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id={id("beam")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4fbff" stopOpacity="0.15" />
          <stop offset="35%" stopColor="#7ad0ff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#123a9a" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={id("floor")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a4ea8" />
          <stop offset="100%" stopColor="#070c18" />
        </linearGradient>
        <filter id={id("bloom")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={id("soft")} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>

      <ellipse cx="450" cy="390" rx="340" ry="230" fill={`url(#${id("fog")})`} filter={`url(#${id("soft")})`} />
      <ellipse cx="450" cy="560" rx="250" ry="36" fill="#02040a" opacity="0.45" />

      <path
        d="M250 500C220 340 280 132 450 104c170 28 230 236 200 396"
        fill="none"
        stroke={`url(#${id("metal")})`}
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M272 486C250 346 302 156 450 132c148 24 200 214 178 354"
        fill="none"
        stroke="#8fd4ff"
        strokeWidth="2.5"
        opacity="0.85"
      />

      <path d="M338 190c-28 90-24 190 18 310h188c42-120 46-220 18-310-40 24-96 36-112 36s-78-14-112-36z" fill={`url(#${id("beam")})`} />

      <path d="M236 250c-46 70-46 160 8 250l86 12c-28-78-24-160 22-250z" fill={`url(#${id("glass")})`} stroke="#bfe6ff" strokeWidth="1.6" />
      <path d="M664 250c46 70 46 160-8 250l-86 12c28-78 24-160-22-250z" fill={`url(#${id("glass")})`} stroke="#bfe6ff" strokeWidth="1.6" />
      <path d="M300 214c-18 8-34 40-28 92" fill="none" stroke="#fff" strokeWidth="3" opacity="0.28" strokeLinecap="round" />
      <path d="M600 214c18 8 34 40 28 92" fill="none" stroke="#fff" strokeWidth="3" opacity="0.28" strokeLinecap="round" />

      <g filter={`url(#${id("bloom")})`}>
        <ellipse cx="450" cy="156" rx="158" ry="30" fill="none" stroke="#9ad8ff" strokeWidth="7" />
        <ellipse cx="450" cy="156" rx="112" ry="16" fill="none" stroke="#f3fbff" strokeWidth="2" />
      </g>

      <path d="M300 196 268 508" stroke={`url(#${id("metal")})`} strokeWidth="11" strokeLinecap="round" />
      <path d="M600 196 632 508" stroke={`url(#${id("metal")})`} strokeWidth="11" strokeLinecap="round" />

      <g filter={`url(#${id("bloom")})`} fill="none" stroke="#c5ecff" strokeWidth="1.5">
        <path d="M378 348 318 156" />
        <path d="M522 348 582 156" />
        <path d="M450 338 450 172" />
        <path d="M414 346 390 160" opacity="0.7" />
        <path d="M486 346 510 160" opacity="0.7" />
      </g>
      <ellipse cx="450" cy="352" rx="84" ry="18" fill="none" stroke="#e7f6ff" strokeWidth="5" filter={`url(#${id("bloom")})`} />

      <g transform="translate(450 518) scale(1 0.4)">
        <circle r="214" fill={`url(#${id("floor")})`} stroke="#d7efff" strokeWidth="8" vectorEffect="non-scaling-stroke" />
        <circle r="156" fill="none" stroke="#49b4ff" strokeWidth="4" vectorEffect="non-scaling-stroke" />
        <circle r="92" fill="#10285f" stroke="#f4fbff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        {SPOKES.map((angle) => (
          <line
            key={angle}
            x1="100"
            y1="0"
            x2="206"
            y2="0"
            transform={`rotate(${angle})`}
            stroke="#9ad7ff"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>

      <g fill="#e7f6ff" filter={`url(#${id("bloom")})`}>
        <circle cx="410" cy="250" r="2.4" />
        <circle cx="492" cy="286" r="1.8" />
        <circle cx="438" cy="220" r="1.5" />
        <circle cx="520" cy="240" r="2.2" />
        <circle cx="388" cy="320" r="1.6" />
        <circle cx="470" cy="300" r="1.4" />
        <circle cx="450" cy="260" r="2" />
      </g>

      <path d="M332 560h236l-22 42H354z" fill="#101826" stroke="#7ecbff" strokeWidth="1.4" />
      <text x="450" y="586" textAnchor="middle" fill="#d7f1ff" fontFamily="Syne, sans-serif" fontSize="15" fontWeight="700" letterSpacing="3">
        TÉLÉFLASH
      </text>
    </svg>
  );
}
