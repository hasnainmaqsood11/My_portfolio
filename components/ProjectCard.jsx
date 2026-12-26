"use client";
import Icon from "./Icon";
import Photo, { shot } from "./Photo";
import { useSite } from "./SiteProvider";

export default function ProjectCard({ project: p, hidden, lead }) {
  const { openProject } = useSite();
  return (
    <article className={`card project${lead ? " lead" : ""}`} hidden={hidden} data-card data-glow>
      <button type="button" className="project-media" onClick={() => openProject(p.id)} aria-label={`Preview ${p.name}`}>
        <Photo {...shot(p.images[0].file)} alt={p.images[0].alt} sizes={lead ? "(max-width: 900px) 92vw, 720px" : "(max-width: 760px) 92vw, 580px"} />
        <span className="preview-hint" aria-hidden="true"><Icon name="eye" size={18} />Preview</span>
      </button>
      <div className="project-body">
        <div className="project-title">
          <h3>{p.name}</h3>
          {p.live && <span className="live"><i className="pulse" aria-hidden="true" />Live</span>}
          {p.featured && <span className="featured">Featured</span>}
        </div>
        <p>{p.summary}</p>
        <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <div className="actions">
          {p.live && <a className="btn btn-primary btn-sm" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} live demo, opens in a new tab`}>Live Demo<Icon name="external" size={16} /></a>}
          {p.repo && <a className="btn btn-sm" href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on GitHub`}><Icon name="github" size={16} />GitHub</a>}
          <button className="btn btn-ghost btn-sm" type="button" onClick={() => openProject(p.id)} aria-label={`${p.name} details`}>Details</button>
        </div>
      </div>
    </article>
  );
}
