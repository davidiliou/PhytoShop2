import { useId } from "react";

export function FoodArt() {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;

  return (
    <svg className="product-svg" viewBox="0 0 720 460" role="img" aria-label="Robot cuisinier Pudducc IA Food derrière un comptoir de cafétéria">
      <defs>
        <linearGradient id={id("metal")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#d5dee8" />
          <stop offset="100%" stopColor="#7d8b9c" />
        </linearGradient>
        <linearGradient id={id("arm")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4f7fb" />
          <stop offset="100%" stopColor="#8b98a8" />
        </linearGradient>
        <linearGradient id={id("counter")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="100%" stopColor="#d7e0ea" />
        </linearGradient>
        <radialGradient id={id("pan")} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#6a6a6a" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </radialGradient>
      </defs>
      <ellipse cx="360" cy="400" rx="220" ry="18" fill="#102033" opacity="0.14" />
      <rect x="70" y="300" width="500" height="28" rx="6" fill={`url(#${id("counter")})`} stroke="#b7c4d2" />
      <rect x="70" y="328" width="500" height="46" rx="8" fill="#004B87" />
      <path d="M120 250c20 30 18 50 0 70" fill="none" stroke={`url(#${id("arm")})`} strokeWidth="16" strokeLinecap="round" />
      <circle cx="118" cy="248" r="12" fill="#c5d0dc" stroke="#5d6b78" strokeWidth="3" />
      <ellipse cx="150" cy="286" rx="36" ry="12" fill={`url(#${id("pan")})`} />
      <path d="M168 286h46" stroke="#2a2a2a" strokeWidth="6" strokeLinecap="round" />
      <path d="M150 268c8-16 18-16 28-4" fill="none" stroke="#d7dde6" strokeWidth="3" opacity="0.7" />
      <g>
        <rect x="230" y="120" width="170" height="190" rx="28" fill={`url(#${id("metal")})`} stroke="#6d7c8d" strokeWidth="2" />
        <rect x="258" y="142" width="114" height="70" rx="12" fill="#071422" />
        <text x="315" y="174" textAnchor="middle" fill="#7ecbff" fontFamily="Syne, sans-serif" fontSize="16" fontWeight="700">
          IA FOOD
        </text>
        <text x="315" y="194" textAnchor="middle" fill="#d7e7f5" fontFamily="Manrope, sans-serif" fontSize="11">
          2 commandes
        </text>
        <circle cx="315" cy="250" r="16" fill="#F26522" />
        <rect x="286" y="276" width="58" height="10" rx="4" fill="#8ea0b3" />
      </g>
      <path d="M400 180c30 10 48 40 40 78" fill="none" stroke={`url(#${id("arm")})`} strokeWidth="14" strokeLinecap="round" />
      <circle cx="438" cy="262" r="11" fill="#d5dee8" stroke="#5d6b78" strokeWidth="3" />
      <rect x="448" y="250" width="46" height="28" rx="6" fill="#fff" stroke="#F26522" strokeWidth="2" />
      <path d="M458 250v-16h26v16" fill="none" stroke="#F26522" strokeWidth="3" />
      <g>
        <rect x="520" y="150" width="120" height="200" rx="16" fill="#101820" stroke="#F26522" strokeWidth="2" />
        <text x="580" y="188" textAnchor="middle" fill="#F26522" fontFamily="Syne, sans-serif" fontSize="13" fontWeight="700">
          IA FOOD
        </text>
        <rect x="536" y="206" width="88" height="28" rx="8" fill="#1c2838" />
        <text x="580" y="225" textAnchor="middle" fill="#fff" fontFamily="Manrope, sans-serif" fontSize="11">
          Sans gluten
        </text>
        <rect x="536" y="244" width="88" height="28" rx="8" fill="#F26522" />
        <text x="580" y="263" textAnchor="middle" fill="#1a1208" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="700">
          Commander
        </text>
      </g>
    </svg>
  );
}
