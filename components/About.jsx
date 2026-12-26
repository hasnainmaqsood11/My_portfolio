import Icon from "./Icon";
import Photo from "./Photo";
import { about, interests, languages, site } from "@/data/site";

const facts = [
  { icon: "cap", label: "Education", value: site.degree, more: site.university },
  { icon: "pin", label: "Location", value: site.location },
  { icon: "calendar", label: "Current Semester", value: `${site.semester} Semester` },
  { icon: "award", label: "CGPA", value: `${site.cgpa}/4.00` },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about-lead">
        <h2 data-split>I learn by building things people use</h2>
        <p className="statement" data-light>{about[0]}</p>
      </div>
      <div className="wrap about">
        <figure className="about-photo" data-reveal>
          <Photo base="/images/hasnain-garden" small={560} large={900} width={900} height={903}
            sizes="(max-width: 900px) 92vw, 460px"
            alt="Hasnain Maqsood sitting in a garden chair in front of green climbing plants" />
        </figure>
        <div className="about-copy">
          {about.slice(1).map((p) => <p key={p.slice(0, 24)} data-reveal>{p}</p>)}
          <ul className="facts">
            {facts.map((f, i) => (
              <li className="card fact" key={f.label} data-reveal={i % 2} data-glow>
                <Icon name={f.icon} size={22} />
                <div><h3>{f.label}</h3><p>{f.value}{f.more && <span>{f.more}</span>}</p></div>
              </li>
            ))}
            <li className="card fact fact-wide" data-reveal data-glow>
              <Icon name="network" size={22} />
              <div><h3>Technical Interests</h3><ul className="tags">{interests.map((t) => <li key={t}>{t}</li>)}</ul></div>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap languages" aria-labelledby="languages-title" role="group">
        <h3 id="languages-title" data-reveal>Languages I speak</h3>
        <ul>
          {languages.map((l, i) => (
            <li className="card lang" key={l.name} data-reveal={i} data-glow>
              <span lang={l.lang} aria-hidden="true">{l.native}</span>{l.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
