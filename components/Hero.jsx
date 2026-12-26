import HeroLight from "./HeroLight";
import Icon from "./Icon";
import { FACETS } from "./Monogram";
import Particles from "./Particles";
import Photo from "./Photo";
import RoleTyper from "./RoleTyper";
import { site } from "@/data/site";

const tech = [
  { name: "React", icon: "react", at: "t1" },
  { name: "Python", icon: "python", at: "t2" },
  { name: "Next.js", icon: "nextjs", at: "t3", invert: true },
  { name: "Node.js", icon: "nodejs", at: "t4" },
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <i className="aura aura-a" /><i className="aura aura-b" />
        <HeroLight />
        <i className="grid-lines" />
        <i className="shape orb" /><i className="shape square" /><i className="shape plus" />
      </div>
      <Particles />

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="badge" data-hero><i className="pulse" aria-hidden="true" />{site.availability}</p>
          <h1 data-hero-title>
            <span className="h1-hi">Hi, I'm</span> <span className="h1-name">{site.name}</span>
          </h1>
          <RoleTyper />
          <p className="hero-intro" data-hero>{site.intro}</p>
          <div className="actions" data-hero>
            <a className="btn btn-primary btn-lg" href="#projects" data-magnetic>Explore Projects</a>
            <a className="btn btn-lg" href="#contact">Contact Me</a>
            {site.cv && <a className="btn btn-lg" href={site.cv} download data-magnetic><Icon name="download" size={18} />Download CV</a>}
            <a className="btn btn-ghost btn-lg" href={site.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={18} />GitHub Profile</a>
          </div>
        </div>

        <div className="portrait-area">
          <svg className="hero-mark" viewBox="0 0 72 64" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="mark" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="72" y2="64">
                <stop offset="0" stopColor="#3f7bff" /><stop offset="1" stopColor="#8f5bff" />
              </linearGradient>
            </defs>
            {FACETS.map(([n, d]) => <path key={n} d={d} stroke="url(#mark)" strokeWidth=".24" strokeLinejoin="round" />)}
          </svg>
          <div className="portrait">
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-frame">
              <Photo base="/images/hasnain-hero" small={400} large={570} width={570} height={712} eager
                sizes="(max-width: 900px) 78vw, 400px"
                alt="Hasnain Maqsood seated outdoors, wearing sunglasses and looking to the side" />
            </div>
          </div>
          {tech.map((t) => (
            <span key={t.name} className={`float-tech ${t.at}`} aria-hidden="true">
              <img src={`/icons/${t.icon}.svg`} alt="" width="26" height="26" className={t.invert ? "invert" : undefined} />
            </span>
          ))}
          <div className="float-card fc-1"><Icon name="cap" size={22} /><p><b>{site.degree}</b><span>{site.university}</span></p></div>
          <div className="float-card fc-2"><Icon name="award" size={22} /><p><b>{site.cgpa}/4.00</b><span>CGPA</span></p></div>
        </div>
      </div>

      <a className="scroll-cue" href="#stats" aria-label="Scroll to statistics" data-hero><span aria-hidden="true"><i /></span></a>
    </section>
  );
}
