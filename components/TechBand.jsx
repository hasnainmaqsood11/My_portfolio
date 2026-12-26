import { allSkills } from "@/data/projects";

/** Two lines of technology names that move only while the page scrolls. */
export default function TechBand() {
  const names = allSkills();
  const half = Math.ceil(names.length / 2);
  return (
    <div className="band" aria-hidden="true">
      <p className="band-a">{names.slice(0, half).map((n) => <span key={n}>{n}</span>)}</p>
      <p className="band-b">{names.slice(half).map((n) => <span key={n}>{n}</span>)}</p>
    </div>
  );
}
