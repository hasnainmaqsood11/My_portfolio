"use client";
import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import Icon from "./Icon";
import { projects } from "@/data/projects";
import { reducedMotion } from "@/lib/motion";

// Downloaded the first time a preview is opened.
const ProjectModal = dynamic(() => import("./ProjectModal"), { ssr: false });

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

/** Shared state: the project preview, the skill filter and toasts. */
export default function SiteProvider({ children }) {
  const [project, setProject] = useState(null);
  const [skill, setSkill] = useState(null);
  const [toast, setToast] = useState(null);
  const timer = useRef(0);

  const notify = useCallback((text) => {
    clearTimeout(timer.current);
    setToast({ text, key: Date.now() });
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const copy = useCallback(async (text, done) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(done);
      return true;
    } catch {
      notify(`Copying is blocked in this browser. Here it is: ${text}`);
      return false;
    }
  }, [notify]);

  const showSkill = useCallback((name) => {
    setSkill(name);
    document.getElementById("projects")?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  }, []);

  const closeProject = useCallback(() => setProject(null), []);

  const value = useMemo(
    () => ({ openProject: (id) => setProject(projects.find((p) => p.id === id) || null), skill, setSkill, showSkill, notify, copy }),
    [skill, showSkill, notify, copy],
  );

  return (
    <SiteContext.Provider value={value}>
      {children}
      {project && <ProjectModal project={project} onClosed={closeProject} />}
      <div className="toasts" role="status" aria-live="polite">
        {toast && <p className="toast" key={toast.key}><Icon name="check" size={18} />{toast.text}</p>}
      </div>
    </SiteContext.Provider>
  );
}
