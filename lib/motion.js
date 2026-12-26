import { animate } from "animejs";

// Shared motion values, so every animation on the site feels related.
export const EASE = "out(4)";
export const SOFT = "out(3)";
export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Unfolds the logo ribbon from left to right. */
export const foldMark = (mark) =>
  animate(mark.querySelectorAll("path"), {
    scaleX: [0, 1], duration: 420, ease: SOFT,
    delay: (el) => Number(el.dataset.n) * 75,
    onComplete: (a) => a.targets.forEach((el) => { el.style.transform = ""; }),
  });
