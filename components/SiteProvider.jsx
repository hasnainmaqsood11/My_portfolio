"use client";
import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Icon from "./Icon";
import { projects } from "@/data/projects";
import { reducedMotion } from "@/lib/motion";

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

/** Shared state: the project preview, the skill filter and toasts. */
export default function SiteProvider({ children }) {
  const [project, setProject] = useState(null);
  const [Modal, setModal] = useState(null); // downloaded when a preview is about to be needed
  const modal = useRef(null);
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

  const preloadModal = useCallback(() => {
    modal.current ||= import("./ProjectModal").then((m) => { setModal(() => m.default); return true; });
    return modal.current;
  }, []);

  /** Opens a preview. When the clicked screenshot is given, it grows into the gallery. */
  const openProject = useCallback(async (id, image) => {
    const next = projects.find((p) => p.id === id);
    if (!next) return;
    await preloadModal();
    const root = document.documentElement;
    if (!image || !document.startViewTransition || reducedMotion()) { setProject(next); return; }
    image.style.viewTransitionName = "shot";
    root.dataset.vt = "";
    const change = document.startViewTransition(() => {
      image.style.viewTransitionName = "";
      flushSync(() => setProject(next));
    });
    change.finished.finally(() => { delete root.dataset.vt; });
  }, [preloadModal]);

  const value = useMemo(
    () => ({ openProject, preloadModal, skill, setSkill, showSkill, notify, copy }),
    [openProject, preloadModal, skill, showSkill, notify, copy],
  );

  return (
    <SiteContext.Provider value={value}>
      {children}
      {project && Modal && <Modal project={project} onClosed={closeProject} />}
      <div className="toasts" role="status" aria-live="polite">
        {toast && <p className="toast" key={toast.key}><Icon name="check" size={18} />{toast.text}</p>}
      </div>
    </SiteContext.Provider>
  );
}
