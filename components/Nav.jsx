"use client";
import { useEffect, useRef, useState } from "react";
import { animate, stagger, svg } from "animejs";
import Icon from "./Icon";
import Monogram from "./Monogram";
import { nav, site } from "@/data/site";
import { reducedMotion } from "@/lib/motion";

export default function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef(null);
  const links = useRef(null);
  const pill = useRef(null);
  const menu = useRef(null);
  const toggle = useRef(null);
  const [hover, setHover] = useState(null);

  // Scroll progress, scrolled state and the current section.
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      setScrolled(y > 24);
      let current = "home";
      nav.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.42) current = id;
      });
      if (max > 0 && y > max - 4) current = nav[nav.length - 1].id;
      setActive(current);
    };
    const tick = () => { frame ||= requestAnimationFrame(read); };
    read();
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    return () => { removeEventListener("scroll", tick); removeEventListener("resize", tick); cancelAnimationFrame(frame); };
  }, []);

  // The pill slides to the hovered link, then back to the current one.
  useEffect(() => {
    const place = () => {
      const el = links.current?.querySelector(`[data-id="${hover || active}"]`);
      if (!el || !pill.current) return;
      pill.current.style.width = `${el.offsetWidth}px`;
      pill.current.style.transform = `translateX(${el.offsetLeft}px)`;
      pill.current.style.opacity = "1";
    };
    place();
    document.fonts?.ready.then(place);
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [hover, active]);

  useEffect(() => {
    if (!open) return;
    if (!reducedMotion()) {
      animate(menu.current, { opacity: [0, 1], y: [-14, 0], duration: 380, ease: "out(4)" });
      animate(menu.current.querySelectorAll("li"), { opacity: [0, 1], y: [16, 0], duration: 460, delay: stagger(40, { start: 60 }), ease: "out(4)" });
    }
    const key = (e) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const wide = matchMedia("(min-width: 1041px)");
    const close = () => setOpen(false);
    addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => { removeEventListener("keydown", key); wide.removeEventListener("change", close); };
  }, [open]);

  const redraw = (e) => {
    if (reducedMotion()) return;
    const path = e.currentTarget.querySelector("path");
    if (path) animate(svg.createDrawable(path), { draw: ["0 0", "0 1"], duration: 900, ease: "inOut(3)" });
  };

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="progress" aria-hidden="true"><i ref={bar} /></div>
      <div className="nav-bar">
        <a className="brand" href="#home" onPointerEnter={redraw} onClick={() => setOpen(false)}>
          <span className="brand-mark"><Monogram size={24} /></span>
          <span className="brand-name">{site.name}</span>
        </a>

        <nav className="nav-links" aria-label="Main" ref={links} onPointerLeave={() => setHover(null)}>
          <span className="nav-pill" ref={pill} aria-hidden="true" />
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} data-id={n.id} aria-current={active === n.id ? "true" : undefined} onPointerEnter={() => setHover(n.id)}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="icon-btn" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Icon name="github" /></a>
          <a className="btn btn-primary btn-sm nav-talk" href="#contact">Let's Talk</a>
          <button ref={toggle} className="icon-btn nav-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile" ref={menu}>
          <ul>
            {nav.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined} onClick={() => setOpen(false)}>{n.label}</a></li>
            ))}
            <li className="mobile-actions">
              <a className="btn btn-primary" href="#contact" onClick={() => setOpen(false)}>Let's Talk</a>
              <a className="btn" href={site.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={18} />GitHub</a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
