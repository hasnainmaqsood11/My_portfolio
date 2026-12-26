// The HM ligature: H and M share one stem, drawn as a single line.
export const MONOGRAM = "M6 32V8M6 20H18M18 32V8l9 13 9-13v24";

export default function Monogram({ size = 30, className = "" }) {
  return (
    <svg className={`mono ${className}`} width={size} height={size} viewBox="0 0 42 40" fill="none" aria-hidden="true">
      <path data-draw d={MONOGRAM} stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
    </svg>
  );
}
