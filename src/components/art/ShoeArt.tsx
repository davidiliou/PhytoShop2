import { useId } from "react";

export function ShoeArt() {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;

  return (
    <svg className="product-svg" viewBox="0 0 720 460" role="img" aria-label="Chaussure futuriste TANGLUNE, roue avant déployée et application mobile">
      <defs>
        <radialGradient id={id("glow")} cx="34%" cy="62%" r="46%">
          <stop offset="0%" stopColor="#ffb020" stopOpacity="0.5" />
          <stop offset="60%" stopColor="#ff7a18" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#ff7a18" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("upper")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff6e8" />
          <stop offset="42%" stopColor="#e4c49a" />
          <stop offset="100%" stopColor="#8d5c2e" />
        </linearGradient>
        <linearGradient id={id("sole")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3c4454" />
          <stop offset="100%" stopColor="#12151c" />
        </linearGradient>
        <linearGradient id={id("phone")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c2433" />
          <stop offset="100%" stopColor="#0b0e14" />
        </linearGradient>
        <filter id={id("bloom")} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="250" cy="250" rx="210" ry="120" fill={`url(#${id("glow")})`} />
      <ellipse cx="250" cy="392" rx="170" ry="16" fill="#000" opacity="0.38" />

      <g stroke="#ffb020" strokeLinecap="round" opacity="0.55">
        <path d="M28 214h48" strokeWidth="3" />
        <path d="M18 196h34" strokeWidth="2" />
        <path d="M36 236h32" strokeWidth="2" />
      </g>

      <path d="M96 300 168 214 196 292Z" fill="#f6e7cf" />
      <path d="M168 214 332 196 348 292 196 300Z" fill={`url(#${id("upper")})`} />
      <path d="M332 196 392 156 446 188 452 292 348 300Z" fill="#c99662" />
      <path d="M392 156c18-20 46-18 58 6 6 14 4 20-8 28" fill="#f3e0c4" stroke="#7a4e24" strokeWidth="2" />
      <ellipse cx="414" cy="178" rx="26" ry="14" fill="#140e0a" />
      <path d="M392 176c12 8 30 8 44-2" fill="none" stroke="#ffb020" strokeWidth="2" />
      <path d="M446 188c10 8 12 28 8 52" fill="none" stroke="#6a4120" strokeWidth="8" strokeLinecap="round" />
      <path d="M186 230h150l6 54H176z" fill="#1b140f" opacity="0.78" />
      <path d="M204 246h120M202 262h124M208 278h108" stroke="#f6e7cf" strokeWidth="2" opacity="0.5" />
      <g fill="#ffb020">
        <circle cx="214" cy="252" r="3" />
        <circle cx="252" cy="250" r="3" />
        <circle cx="290" cy="250" r="3" />
        <circle cx="328" cy="252" r="3" />
      </g>
      <path d="M96 300c8 8 20 10 28 4" fill="none" stroke="#fff" strokeWidth="2" opacity="0.45" />

      <path d="M64 300h400c16 0 26 14 22 30-6 22-30 36-64 36H118c-36 0-62-12-70-32-6-14 2-34 16-34z" fill={`url(#${id("sole")})`} />
      <path d="M92 314h344" stroke="#ffb020" strokeWidth="4" strokeLinecap="round" filter={`url(#${id("bloom")})`} />
      <path d="M108 342h70M300 338h78" stroke="#8b93a6" strokeWidth="5" strokeLinecap="round" opacity="0.45" />

      <g filter={`url(#${id("bloom")})`}>
        <path d="M154 358v22M186 358v22" stroke="#ffe0a0" strokeWidth="5" strokeLinecap="round" />
        <path d="M154 380h32" stroke="#ffe0a0" strokeWidth="5" />
        <circle cx="170" cy="408" r="26" fill="#121212" stroke="#ffb020" strokeWidth="4" />
        <circle cx="170" cy="408" r="8" fill="#ffb020" />
        <path d="M170 390v36M152 408h36" stroke="#ffb020" strokeWidth="1.6" opacity="0.8" />
      </g>

      <g>
        <rect x="332" y="322" width="78" height="28" rx="10" fill="#0e1118" stroke="#ffb020" strokeWidth="2" />
        <circle cx="354" cy="336" r="9" fill="#1a1a1a" stroke="#ffb020" strokeWidth="2" />
        <path d="M388 330c8-8 16-8 22 0" fill="none" stroke="#ffb020" strokeWidth="2" strokeLinecap="round" />
      </g>

      <g>
        <rect x="520" y="78" width="146" height="268" rx="24" fill={`url(#${id("phone")})`} stroke="#ffb020" strokeWidth="2" />
        <rect x="532" y="98" width="122" height="214" rx="12" fill="#10151f" />
        <text x="593" y="128" textAnchor="middle" fill="#ffb020" fontFamily="Syne, sans-serif" fontSize="14" fontWeight="700">
          TANGLUNE
        </text>
        <text x="593" y="150" textAnchor="middle" fill="#c5ccd8" fontFamily="Manrope, sans-serif" fontSize="11">
          Bluetooth
        </text>
        <rect x="546" y="168" width="94" height="34" rx="10" fill="#222838" />
        <text x="593" y="190" textAnchor="middle" fill="#9aa3b5" fontFamily="Manrope, sans-serif" fontSize="12">
          Marche
        </text>
        <rect x="546" y="210" width="94" height="38" rx="10" fill="#ffb020" />
        <text x="593" y="234" textAnchor="middle" fill="#1a1208" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700">
          Roulettes
        </text>
        <text x="593" y="276" textAnchor="middle" fill="#f4f6fb" fontFamily="Manrope, sans-serif" fontSize="12">
          Déployées · 18 km
        </text>
        <circle cx="593" cy="324" r="8" fill="#ffb020" />
      </g>
      <path d="M486 176c16-26 16-50 0-74" fill="none" stroke="#ffb020" strokeWidth="2" opacity="0.75" />
      <path d="M500 184c22-34 22-66 0-98" fill="none" stroke="#ffb020" strokeWidth="2" opacity="0.35" />
    </svg>
  );
}
