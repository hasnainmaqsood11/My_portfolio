import Icon from "./Icon";
import Monogram from "./Monogram";
import Year from "./Year";
import { nav, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="wordmark" aria-hidden="true">{[...site.name].map((c, i) => <span key={i}>{c === " " ? "\u00a0" : c}</span>)}</p>
      <div className="wrap footer-top">
        <div className="footer-brand">
          <Monogram size={60} />
          <p><b>{site.name}</b><span>Software Engineering Student</span></p>
        </div>
        <nav aria-label="Footer">
          <ul>{nav.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}</ul>
        </nav>
        <div className="footer-links">
          <a href={site.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={18} />GitHub</a>
          <a href={`mailto:${site.email}`}><Icon name="mail" size={18} />Email</a>
        </div>
      </div>
      <div className="wrap footer-end">
        <p>Designed & Developed by {site.name}</p>
        <p>© <Year /></p>
        <a className="btn btn-sm" href="#home"><Icon name="up" size={16} />Back to top</a>
      </div>
    </footer>
  );
}
