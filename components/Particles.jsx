"use client";
import { useEffect, useRef } from "react";
import { finePointer, reducedMotion } from "@/lib/motion";

/** A light field of drifting points. Stops when off screen or the tab is hidden. */
export default function Particles() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = reducedMotion();
    const mouse = { x: -999, y: -999 };
    let dots = [];
    let w = 0, h = 0, frame = 0, visible = true;

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(64, Math.round((w * h) / 21000));
      dots = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 1.3,
        vx: (Math.random() - 0.5) * 0.16, vy: -0.05 - Math.random() * 0.13, a: 0.2 + Math.random() * 0.5, v: i % 3 === 0,
      }));
      draw();
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const near = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        if (near < 150) {
          ctx.strokeStyle = `rgba(120,150,255,${0.28 * (1 - near / 150)})`;
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = d.v ? `rgba(165,135,255,${d.a})` : `rgba(130,170,255,${d.a})`;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
      }
    };
    const loop = () => {
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.y < -4) { d.y = h + 4; d.x = Math.random() * w; }
        if (d.x < -4) d.x = w + 4; else if (d.x > w + 4) d.x = -4;
      }
      draw();
      frame = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (!still && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const move = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    const ro = new ResizeObserver(size);

    const start = setTimeout(() => { ro.observe(canvas); io.observe(canvas); }, 400);
    document.addEventListener("visibilitychange", run);
    if (!still && finePointer()) addEventListener("pointermove", move, { passive: true });
    return () => {
      clearTimeout(start); cancelAnimationFrame(frame); io.disconnect(); ro.disconnect();
      document.removeEventListener("visibilitychange", run); removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
