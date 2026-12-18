import { useId } from "react";

const STAR_PATH = "M10 1.6 12.5 7.1 18.4 7.7 14 11.7 15.3 17.6 10 14.6 4.7 17.6 6 11.7 1.6 7.7 7.5 7.1Z";

export function Stars({ value }: { value: number }) {
  const uid = useId().replace(/:/g, "");
  const label = `Note de ${value.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} sur 5`;

  return (
    <span className="stars" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.max(0, Math.min(1, value - index));
        const gradientId = `${uid}-star-${index}`;
        return (
          <svg key={gradientId} viewBox="0 0 20 20" className="star" aria-hidden="true">
            <defs>
              <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
                <stop offset={`${fill * 100}%`} stopColor="currentColor" />
                <stop offset={`${fill * 100}%`} stopColor="rgba(255,255,255,0.18)" />
              </linearGradient>
            </defs>
            <path d={STAR_PATH} fill={`url(#${gradientId})`} />
          </svg>
        );
      })}
    </span>
  );
}
