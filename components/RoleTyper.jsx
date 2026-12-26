"use client";
import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import { reducedMotion } from "@/lib/motion";

/** Types and deletes the job titles. Screen readers get the full list once. */
export default function RoleTyper() {
  const out = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return;
    let timer;
    let i = 0;
    let n = site.roles[0].length;
    let deleting = true;
    const step = () => {
      const word = site.roles[i];
      n += deleting ? -1 : 1;
      out.current.textContent = word.slice(0, n);
      let wait = deleting ? 28 : 58;
      if (!deleting && n === word.length) { deleting = true; wait = 2000; }
      else if (deleting && n === 0) { deleting = false; i = (i + 1) % site.roles.length; wait = 260; }
      timer = setTimeout(step, wait);
    };
    timer = setTimeout(step, 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <p className="roles" data-hero>
      <span className="sr-only">{site.roles.join(", ")}</span>
      <span aria-hidden="true"><span ref={out}>{site.roles[0]}</span><i className="caret" /></span>
    </p>
  );
}
