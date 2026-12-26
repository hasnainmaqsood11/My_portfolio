"use client";
import { useEffect } from "react";
import { animate, createAnimatable, createScope, createTimeline, onScroll, splitText, stagger, svg } from "animejs";
import { EASE, SOFT, finePointer, reducedMotion } from "@/lib/motion";

/**
 * One motion system for the whole page (Anime.js). Components only add data attributes:
 *   data-reveal            fade and rise once, in view (siblings stagger)
 *   data-split             words slide up from a clip, in view
 *   data-count="15"        number counts up, in view (data-decimals, data-suffix)
 *   data-draw              svg line draws itself, in view
 *   data-tilt              small 3D tilt under the pointer
 *   data-glow              border light that follows the pointer
 *   data-magnetic          button leans toward the pointer
 */
export default function Motion() {
  useEffect(() => {
    window.__motion = true;
    const root = document.documentElement;
    if (reducedMotion()) {
      root.classList.remove("js");
      return;
    }
    const off = [];
    const on = (t, e, f, o) => {
      t.addEventListener(e, f, o);
      off.push(() => t.removeEventListener(e, f, o));
    };

    // Set up in small steps, so slow phones stay responsive while the page starts.
    const scope = createScope();
    const steps = [hero, () => reveals(off), timeline, () => finePointer() && pointer(on)];
    let timer;
    const next = () => {
      const step = steps.shift();
      if (!step) return;
      scope.add(() => { step(); });
      timer = setTimeout(next, 60);
    };
    next();

    return () => {
      clearTimeout(timer);
      off.forEach((f) => f());
      scope.revert();
    };
  }, []);

  return <div className="cursor-glow" aria-hidden="true" />;
}

const show = (els) => els.forEach((el) => el.setAttribute("data-shown", ""));

function hero() {
  const h1 = document.querySelector("[data-hero-title]");
  if (!h1) return;
  const items = [...document.querySelectorAll("[data-hero]")];
  const tl = createTimeline({ defaults: { ease: EASE } });
  // On phones CSS brings the text in (see globals.css), which keeps the first paint fast.
  if (!matchMedia("(max-width: 900px)").matches) {
    const { words } = splitText(h1, { words: { wrap: "clip" } });
    tl.add(words, { y: ["105%", "0%"], duration: 1000, delay: stagger(90) }, 80)
      .add(items, { opacity: [0, 1], y: [22, 0], duration: 800, delay: stagger(80) }, 420);
  }
  show([h1, ...items]);
  tl.add(".portrait", { opacity: [0, 1], scale: [0.94, 1], rotate: [2, 0], duration: 1200 }, 120)
    .add(svg.createDrawable(".hero-mark path"), { draw: ["0 0", "0 1"], duration: 2600, ease: "inOut(3)" }, 200)
    .add(".float-card, .float-tech", { opacity: [0, 1], scale: [0.7, 1], duration: 800, ease: "out(3)", delay: stagger(90) }, 760);

  animate(".hero-mark", {
    y: ["0rem", "5rem"], ease: "linear",
    autoplay: onScroll({ target: ".hero", enter: "top top", leave: "top bottom", sync: 0.4 }),
  });
}

function reveals(off) {
  const seen = (el) => {
    if (el.matches("[data-split]")) {
      const { words } = splitText(el, { words: { wrap: "clip" } });
      show([el]);
      animate(words, { y: ["105%", "0%"], duration: 850, delay: stagger(45), ease: EASE });
    } else if (el.matches("[data-count]")) {
      const end = Number(el.dataset.count);
      const d = Number(el.dataset.decimals || 0);
      const n = { v: 0 };
      animate(n, {
        v: end, duration: 1500, ease: SOFT,
        onUpdate: () => { el.textContent = n.v.toFixed(d) + (el.dataset.suffix || ""); },
      });
    } else if (el.matches("[data-draw]")) {
      animate(svg.createDrawable(el), { draw: ["0 0", "0 1"], duration: 1400, ease: "inOut(3)" });
    } else {
      show([el]);
      animate(el, {
        opacity: [0, 1], y: [28, 0], duration: 800, ease: EASE,
        delay: Number(el.dataset.reveal || 0) * 80,
        onComplete: () => { el.style.transform = ""; },
      });
    }
  };
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      seen(e.target);
    }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  document.querySelectorAll("[data-reveal],[data-split],[data-count],[data-draw]").forEach((el) => io.observe(el));
  off.push(() => io.disconnect());
}

function timeline() {
  const line = document.querySelector(".tl-fill");
  if (!line) return;
  animate(line, {
    scaleY: [0, 1], ease: "linear",
    autoplay: onScroll({ target: ".tl", enter: "bottom-=25% top", leave: "center bottom", sync: 0.3 }),
  });
}

function pointer(on) {
  const glow = createAnimatable(".cursor-glow", { x: 700, y: 700, ease: "out(3)" });
  let lit = false;
  let tilted = null;
  let pulled = null;
  let pull = null;

  const drop = () => {
    if (tilted) { tilted.style.setProperty("--rx", "0deg"); tilted.style.setProperty("--ry", "0deg"); tilted = null; }
  };
  const release = () => {
    if (pull) { pull.x(0); pull.y(0); }
    pulled = null; pull = null;
  };
  const magnets = new WeakMap();

  on(window, "pointermove", (e) => {
    glow.x(e.clientX);
    glow.y(e.clientY);
    if (!lit) { lit = true; document.querySelector(".cursor-glow")?.classList.add("on"); }

    const t = e.target instanceof Element ? e.target : null;
    const g = t?.closest("[data-glow]");
    if (g) {
      const r = g.getBoundingClientRect();
      g.style.setProperty("--mx", `${e.clientX - r.left}px`);
      g.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
    const c = t?.closest("[data-tilt]") || null;
    if (c !== tilted) drop();
    if (c) {
      const r = c.getBoundingClientRect();
      const max = Number(c.dataset.tilt || 5);
      c.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width) - 0.5) * max * 2}deg`);
      c.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * max * 2}deg`);
      tilted = c;
    }
    const m = t?.closest("[data-magnetic]") || null;
    if (m !== pulled) release();
    if (m) {
      if (!magnets.has(m)) magnets.set(m, createAnimatable(m, { x: 350, y: 350, ease: "out(3)" }));
      pull = magnets.get(m);
      pulled = m;
      const r = m.getBoundingClientRect();
      pull.x((e.clientX - r.left - r.width / 2) * 0.18);
      pull.y((e.clientY - r.top - r.height / 2) * 0.28);
    }
  }, { passive: true });
  on(document.documentElement, "pointerleave", () => { drop(); release(); });
}
