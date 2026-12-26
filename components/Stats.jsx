import Icon from "./Icon";
import LiveThumbs from "./LiveThumbs";
import { CgpaRing } from "./charts-lazy";
import { liveProjects } from "@/data/projects";
import { education, site } from "@/data/site";

export default function Stats() {
  return (
    <section className="stats" id="stats" aria-labelledby="stats-title">
      <h2 className="sr-only" id="stats-title">At a glance</h2>
      <div className="wrap stats-grid">
        <article className="card stat stat-cgpa" data-reveal="0" data-glow data-tilt="3">
          <div>
            <Icon name="award" size={24} />
            <p className="stat-n"><span data-count={site.cgpa} data-decimals="2">{site.cgpa}</span><small>/4.00</small></p>
            <h3>CGPA</h3>
          </div>
          <CgpaRing />
        </article>
        <article className="card stat" data-reveal="1" data-glow data-tilt="5">
          <Icon name="rocket" size={24} />
          <p className="stat-n" data-count={site.projectsShipped} data-suffix="+">{site.projectsShipped}+</p>
          <h3>Projects Shipped</h3>
        </article>
        <article className="card stat stat-live" data-reveal="2" data-glow>
          <div>
            <Icon name="live" size={24} />
            <p className="stat-n" data-count={liveProjects.length}>{liveProjects.length}</p>
            <h3>Live Projects</h3>
          </div>
          <LiveThumbs />
        </article>
        <article className="card stat" data-reveal="0" data-glow data-tilt="5">
          <Icon name="calendar" size={24} />
          <p className="stat-n" data-count="5" data-suffix="th">{site.semester}</p>
          <h3>Current Semester</h3>
        </article>
        <article className="card stat stat-degree" data-reveal="1" data-glow data-tilt="3">
          <div>
            <Icon name="code" size={24} />
            <p className="stat-n">BS</p>
            <h3>Software Engineering</h3>
          </div>
          <p className="stat-side"><b>{site.university}</b>{education[0].when}</p>
        </article>
      </div>
    </section>
  );
}
