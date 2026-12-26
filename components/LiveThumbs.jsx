"use client";
import { useSite } from "./SiteProvider";
import { liveProjects } from "@/data/projects";

/** Small screenshots of the live projects. Each opens its preview. */
export default function LiveThumbs() {
  const { openProject, preloadModal } = useSite();
  return (
    <ul className="thumbs">
      {liveProjects.map((p) => (
        <li key={p.id}>
          <button type="button" onClick={(e) => openProject(p.id, e.currentTarget)} onPointerEnter={preloadModal} aria-label={`Preview ${p.name}`} title={p.name}>
            <img src={`/images/projects/${p.images[0].file}-640.webp`} alt="" width="640" height="400" loading="lazy" decoding="async" />
          </button>
        </li>
      ))}
    </ul>
  );
}
