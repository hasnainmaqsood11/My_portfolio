import { useId } from "react";

// The HM ribbon: H and M share the middle pillar. Drawn back to front; `n` is the order it unfolds in.
// Each facet: [n, path, gradient from x1 y1 to x2 y2, first colour, last colour]
export const FACETS = [
  [1, "M13.6 29.2 27.4 22.3V35.3L13.6 42.2Z", [14, 0, 27, 0], "#1f42d6", "#5b93ff"],
  [3, "M38.6 9.4 48.5 25V44L38.6 28.4Z", [39, 0, 49, 0], "#3a22b8", "#7d5cff"],
  [4, "M48.5 25 58.4 9.4V28.4L48.5 44Z", [49, 0, 58, 0], "#b9a2ff", "#6a35ee"],
  [0, "M2 10 14 4V54L2 60Z", [0, 4, 0, 60], "#9ad8ff", "#2b67ff"],
  [2, "M27 4 39 10V60L27 54Z", [0, 4, 0, 60], "#a9bcff", "#4457ff"],
  [5, "M70 4 58 10V60L70 54Z", [0, 4, 0, 60], "#d9c4ff", "#7b3cff"],
];

/** `size` is the height in px. */
export default function Monogram({ size = 36, className = "" }) {
  const id = `hm${useId().replace(/\W/g, "")}`;
  return (
    <svg className={`mono ${className}`} width={(size * 72) / 64} height={size} viewBox="0 0 72 64" aria-hidden="true" data-fold>
      <defs>
        {FACETS.map(([n, , [x1, y1, x2, y2], from, to]) => (
          <linearGradient key={n} id={id + n} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
            <stop stopColor={from} /><stop offset="1" stopColor={to} />
          </linearGradient>
        ))}
      </defs>
      {FACETS.map(([n, d]) => <path key={n} d={d} data-n={n} fill={`url(#${id + n})`} />)}
    </svg>
  );
}
