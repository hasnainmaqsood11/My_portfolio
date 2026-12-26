"use client";
import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import Icon from "./Icon";
import ProjectPanel from "./ProjectPanel";
import { useSite } from "./SiteProvider";
import { archivedProjects, categories, projects, selectedProjects } from "@/data/projects";
import { reducedMotion } from "@/lib/motion";

const DECK = "(min-width: 901px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)";

/** Scroll-driven deck: each panel tips upright as it arrives, then sinks back as the next one covers it. */
function useDeck(ref) {
  useEffect(() => {
    const deck = ref.current;
    const media = matchMedia(DECK);
    let frame = 0;
    const slots = () => [...deck.children].filter((s) => !s.hidden);
    const clamp = (n) => Math.min(1, Math.max(0, n));

    const read = () => {
      frame = 0;
      if (!media.matches) return;
      const all = slots();
      const tops = all.map((s) => s.getBoundingClientRect().top);
      all.forEach((s, i) => {
        const h = s.offsetHeight;
        const stick = parseFloat(getComputedStyle(s).top) || 0;
        const arrive = clamp((innerHeight - tops[i]) / (innerHeight - stick));
        const covered = i < all.length - 1 ? clamp(1 - (tops[i + 1] - tops[i]) / h) : 0;
        s.style.setProperty("--in", arrive.toFixed(3));
        s.style.setProperty("--out", covered.toFixed(3));
      });
    };
    const tick = () => { frame ||= requestAnimationFrame(read); };
    // A control inside a covered panel would take focus unseen, so bring its panel back first.
    const focus = (e) => {
      const slot = e.target.closest(".slot");
      if (!media.matches || !slot || !e.target.matches(":focus-visible")) return;
      const all = slots();
      const i = all.indexOf(slot);
      const next = all[i + 1];
      if (!next || next.getBoundingClientRect().top >= slot.getBoundingClientRect().bottom - 8) return;
      const gap = parseFloat(getComputedStyle(deck).rowGap) || 0;
      const y = all.slice(0, i).reduce((sum, s) => sum + s.offsetHeight + gap, deck.getBoundingClientRect().top + scrollY);
      scrollTo({ top: y - (parseFloat(getComputedStyle(slot).top) || 0), behavior: "instant" });
    };
    const watch = new MutationObserver(tick);

    tick();
    watch.observe(deck, { subtree: true, attributes: true, attributeFilter: ["hidden"] });
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    deck.addEventListener("focusin", focus);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      removeEventListener("scroll", tick);
      removeEventListener("resize", tick);
      deck.removeEventListener("focusin", focus);
    };
  }, [ref]);
}

export default function Projects() {
  const { skill, setSkill, openProject, preloadModal } = useSite();
  const [category, setCategory] = useState("all");
  const deck = useRef(null);
  const first = useRef(true);
  useDeck(deck);

  const match = (p) => (category === "all" || p.category.includes(category)) && (!skill || p.stack.includes(skill));
  const shown = selectedProjects.filter(match);
  const more = archivedProjects.filter(match);

  // A skill picked in the Skills section searches every category.
  useEffect(() => { if (skill) setCategory("all"); }, [skill]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reducedMotion()) return;
    const run = animate(deck.current.querySelectorAll(".slot:not([hidden])"), { opacity: [0, 1], duration: 600, delay: stagger(60), ease: "out(3)" });
    return () => run.complete();
  }, [category, skill]);

  const pick = (id) => { setSkill(null); setCategory(id); };

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="head">
          <h2 data-split>Selected Projects</h2>
          <p data-reveal>Explore the digital products and applications I've built.</p>
        </div>

        <div className="filters" role="group" aria-label="Filter projects" data-reveal>
          {categories.map((c) => (
            <button key={c.id} type="button" className="filter" aria-pressed={!skill && category === c.id} onClick={() => pick(c.id)}>{c.label}</button>
          ))}
          {skill && (
            <button type="button" className="filter filter-skill" onClick={() => setSkill(null)} aria-label={`Stop filtering by ${skill}`}>
              Built with {skill}<Icon name="close" size={16} />
            </button>
          )}
        </div>
        <p className="sr-only" role="status">{shown.length + more.length} of {projects.length} projects shown</p>
      </div>

      <ul className="deck" ref={deck}>
        {selectedProjects.map((p) => <ProjectPanel key={p.id} project={p} hidden={!match(p)} order={Math.max(0, shown.indexOf(p))} />)}
      </ul>

      {more.length > 0 && (
        <div className="wrap archive">
          <h3>{shown.length ? "More from the archive" : "From the archive"}</h3>
          <ul>
            {more.map((p) => (
              <li key={p.id}>
                <button type="button" onClick={() => openProject(p.id)} onPointerEnter={preloadModal}>
                  <b>{p.name}</b>
                  <span>{p.summary}</span>
                  <em>{p.repo ? "Open source" : "Private"}</em>
                  <Icon name="right" size={18} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
