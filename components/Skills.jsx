"use client";
import Icon from "./Icon";
import { SkillsChart } from "./charts-lazy";
import { useSite } from "./SiteProvider";
import { countSkill, projects, topSkills } from "@/data/projects";
import { skillGroups } from "@/data/site";

const top = topSkills(8);

function Skill({ skill, onPick }) {
  const used = countSkill(skill.name);
  const art = skill.icon
    ? <img src={`/icons/${skill.icon}.svg`} alt="" width="34" height="34" loading="lazy" className={skill.invert ? "invert" : skill.light ? "lighten" : undefined} />
    : <Icon name={skill.line} size={30} />;
  const body = (
    <>
      <span className="skill-art">{art}</span>
      <b>{skill.name}</b>
      {used > 0 && <small>{used} {used === 1 ? "project" : "projects"}</small>}
    </>
  );
  return used > 0
    ? <button type="button" className="skill" onClick={() => onPick(skill.name)} aria-label={`${skill.name}, show ${used} ${used === 1 ? "project" : "projects"}`}>{body}</button>
    : <div className="skill">{body}</div>;
}

export default function Skills() {
  const { showSkill } = useSite();
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="head">
          <h2 data-split>The tools I build with</h2>
          <p data-reveal>Pick a technology to see the projects that use it.</p>
        </div>
        <div className="bento">
          {skillGroups.map((g, i) => (
            <article className={`card group g-${g.id}`} key={g.id} data-reveal={i % 3} data-glow>
              <h3>{g.name}</h3>
              <p>{g.note}</p>
              <div className="skill-row">{g.skills.map((s) => <Skill key={s.name} skill={s} onPick={showSkill} />)}</div>
            </article>
          ))}
          <article className="card group g-chart" data-reveal data-glow>
            <div>
              <h3>Most used across my projects</h3>
              <p>Counted from the {projects.length} projects on this page. No made-up percentages.</p>
            </div>
            <SkillsChart data={top} />
          </article>
        </div>
      </div>
    </section>
  );
}
