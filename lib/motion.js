// Shared motion values, so every animation on the site feels related.
export const EASE = "out(4)";
export const SOFT = "out(3)";
export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () => matchMedia("(hover: hover) and (pointer: fine)").matches;
