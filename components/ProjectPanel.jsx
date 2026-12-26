"use client";
import Icon from "./Icon";
import Photo, { shot } from "./Photo";
import { useSite } from "./SiteProvider";

/** One full-width project. In the deck it sticks, and the next panel slides over it. */
export default function ProjectPanel({ project: p, hidden, order }) {
  const { openProject, preloadModal } = useSite();
  const [front, back] = p.images;
  const open = (e) => openProject(p.id, e.currentTarget.closest(".panel").querySelector(".shot-front"));

  return (
    <li className="slot" hidden={hidden} style={{ "--order": order, "--accent": p.accent }}>
      <article className="panel">
        <div className="panel-copy">
          <div className="project-title">
            <h3>{p.name}</h3>
            {p.live && <span className="live"><i className="pulse" aria-hidden="true" />Live</span>}
            {p.featured && <span className="featured">Featured</span>}
          </div>
          <p>{p.summary}</p>
          <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          <div className="actions">
            {p.live && <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} live demo, opens in a new tab`}>Live Demo<Icon name="external" size={17} /></a>}
            {p.repo && <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on GitHub`}><Icon name="github" size={18} />GitHub</a>}
            <button className="btn btn-ghost" type="button" onClick={open} onPointerEnter={preloadModal} aria-label={`${p.name} details`}>Details</button>
          </div>
        </div>
        <button type="button" className="stage" onClick={open} onPointerEnter={preloadModal} aria-label={`Preview ${p.name}`}>
          {back && <span className="shot-back" aria-hidden="true"><Photo {...shot(back.file)} alt="" sizes="(max-width: 900px) 80vw, 560px" /></span>}
          <span className="shot-front"><Photo {...shot(front.file)} alt={front.alt} sizes="(max-width: 900px) 88vw, 700px" /></span>
          <span className="preview-hint" aria-hidden="true"><Icon name="eye" size={18} />Preview</span>
        </button>
      </article>
    </li>
  );
}
