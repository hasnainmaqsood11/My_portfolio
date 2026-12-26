"use client";
import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import Icon from "./Icon";
import ProjectCard from "./ProjectCard";
import { useSite } from "./SiteProvider";
import { archivedProjects, categories, projects, selectedProjects } from "@/data/projects";
import { reducedMotion } from "@/lib/motion";

export default function Projects() {
  const { skill, setSkill, openProject } = useSite();
  const [category, setCategory] = useState("all");
  const root = useRef(null);
  const first = useRef(true);

  const match = (p) => (category === "all" || p.category.includes(category)) && (!skill || p.stack.includes(skill));
  const shown = selectedProjects.filter(match);
  const more = archivedProjects.filter(match);
  const filtered = category !== "all" || !!skill;

  // A skill picked in the Skills section searches every category.
  useEffect(() => { if (skill) setCategory("all"); }, [skill]);

  // Cards fan in on first view, and again whenever the filter changes.
  useEffect(() => {
    if (reducedMotion()) return;
    const cards = () => root.current.querySelectorAll("[data-card]:not([hidden])");
    const enter = () => animate(cards(), {
      opacity: [0, 1], y: [34, 0], scale: [0.97, 1], duration: 720, delay: stagger(70), ease: "out(4)",
      onComplete: (a) => a.targets.forEach((t) => { t.style.transform = ""; }),
    });
    if (!first.current) { enter(); return; }
    first.current = false;
    const grid = root.current.querySelector(".project-grid");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); grid.dataset.in = ""; enter(); } }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(grid);
    return () => io.disconnect();
  }, [category, skill]);

  const pick = (id) => { setSkill(null); setCategory(id); };

  return (
    <section className="section" id="projects" ref={root}>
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

        <div className={`project-grid${filtered ? " filtered" : ""}`}>
          {selectedProjects.map((p) => <ProjectCard key={p.id} project={p} hidden={!match(p)} lead={!filtered && p.featured} />)}
        </div>

        {more.length > 0 && (
          <div className="archive">
            <h3>{shown.length ? "More from the archive" : "From the archive"}</h3>
            <ul>
              {more.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => openProject(p.id)}>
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
      </div>
    </section>
  );
}
