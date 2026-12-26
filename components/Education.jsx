import Icon from "./Icon";
import { education } from "@/data/site";

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="wrap edu">
        <div className="edu-head">
          <h2 data-split>Education</h2>
          <p data-reveal>From computer science in school to software engineering at university.</p>
        </div>
        <ol className="tl">
          <li className="tl-line" aria-hidden="true"><i className="tl-fill" /></li>
          {education.map((e) => (
            <li className={`tl-item${e.current ? " current" : ""}`} key={e.title} data-reveal>
              <span className="tl-dot" aria-hidden="true"><Icon name={e.current ? "cap" : "book"} size={20} /></span>
              <article className="card" data-glow>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.place}</p>
                  {e.when && <p className="quiet">{e.when}</p>}
                  {e.detail && <p className="now"><i className="pulse" aria-hidden="true" />{e.detail}</p>}
                </div>
                <div className="score">
                  <span>{e.score.label}</span>
                  <b>{e.score.text}</b>
                  <i className="meter" aria-hidden="true"><i style={{ width: `${(e.score.value / e.score.max) * 100}%` }} /></i>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
