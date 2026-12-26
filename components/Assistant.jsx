"use client";
import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import Icon from "./Icon";
import Monogram from "./Monogram";
import { useSite } from "./SiteProvider";
import { answer, greeting, suggestions } from "@/data/assistant";
import { reducedMotion } from "@/lib/motion";

/** Scripted question-and-answer panel, plus the back-to-top button that shares its corner. */
export default function Assistant() {
  const { openProject } = useSite();
  const [open, setOpen] = useState(false);
  const [far, setFar] = useState(false);
  const [typing, setTyping] = useState(false);
  const [log, setLog] = useState([{ from: "bot", text: greeting }]);
  const panel = useRef(null);
  const list = useRef(null);
  const input = useRef(null);
  const toggle = useRef(null);
  const timer = useRef(0);

  useEffect(() => {
    const read = () => setFar(scrollY > innerHeight * 0.9);
    read();
    addEventListener("scroll", read, { passive: true });
    return () => { removeEventListener("scroll", read); clearTimeout(timer.current); };
  }, []);

  useEffect(() => {
    if (!open) return;
    if (!reducedMotion()) animate(panel.current, { opacity: [0, 1], y: [24, 0], scale: [0.96, 1], duration: 380, ease: "out(4)" });
    input.current?.focus({ preventScroll: true });
    const key = (e) => { if (e.key === "Escape" && !document.querySelector("dialog[open]")) { setOpen(false); toggle.current?.focus(); } };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [open]);

  useEffect(() => { if (list.current) list.current.scrollTop = list.current.scrollHeight; }, [log, typing, open]);

  const ask = (q) => {
    if (!q || typing) return;
    setLog((l) => [...l, { from: "you", text: q }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setLog((l) => [...l, { from: "bot", ...answer(q) }]);
    }, reducedMotion() ? 0 : 650);
  };

  return (
    <div className="corner">
      <a className={`icon-btn to-top${far ? " on" : ""}`} href="#home" aria-label="Back to top" tabIndex={far ? 0 : -1} aria-hidden={!far}><Icon name="up" /></a>
      <button ref={toggle} type="button" className="ask-btn" aria-expanded={open} aria-controls="assistant" onClick={() => setOpen((o) => !o)}>
        <Icon name={open ? "close" : "chat"} size={20} /><span>{open ? "Close" : "Ask about my work"}</span>
      </button>
      {open && (
        <section className="assistant" id="assistant" ref={panel} aria-label="Ask about Hasnain's work">
          <header><span className="brand-mark"><Monogram size={22} /></span><p><b>Portfolio assistant</b><span>Prepared answers about Hasnain</span></p></header>
          <div className="chat-log" ref={list} aria-live="polite">
            {log.map((m, i) => (
              <div className={`msg ${m.from}`} key={i}>
                <p>{m.text}</p>
                {m.projects?.length > 0 && (
                  <div className="chat-projects">{m.projects.map((p) => <button type="button" className="filter" key={p.id} onClick={() => openProject(p.id)}>{p.name}</button>)}</div>
                )}
                {m.contact && <a className="btn btn-primary btn-sm" href="#contact" onClick={() => setOpen(false)}>Open contact form</a>}
              </div>
            ))}
            {typing && <div className="msg bot typing" aria-label="Typing"><i /><i /><i /></div>}
          </div>
          <div className="chat-suggest">{suggestions.map((s) => <button type="button" className="filter" key={s} onClick={() => ask(s)}>{s}</button>)}</div>
          <form onSubmit={(e) => { e.preventDefault(); const q = input.current.value.trim(); input.current.value = ""; ask(q); }}>
            <label className="sr-only" htmlFor="ask">Your question</label>
            <input id="ask" ref={input} placeholder="Ask about projects, skills, hiring" autoComplete="off" />
            <button className="icon-btn send" type="submit" aria-label="Ask"><Icon name="send" size={18} /></button>
          </form>
        </section>
      )}
    </div>
  );
}
