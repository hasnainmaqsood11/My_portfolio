"use client";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { animate } from "animejs";
import Icon from "./Icon";
import Photo, { shot } from "./Photo";
import { reducedMotion } from "@/lib/motion";

export default function ProjectModal({ project: p, onClosed }) {
  const dialog = useRef(null);
  const closing = useRef(false);
  const [slide, setSlide] = useState(0);

  useLayoutEffect(() => {
    if (!p) return;
    const el = dialog.current;
    setSlide(0);
    closing.current = false;
    if (!el.open) el.showModal();
    el.scrollTop = 0;
    document.documentElement.classList.add("locked");
    if (!reducedMotion() && !("vt" in document.documentElement.dataset)) animate(el, { opacity: [0, 1], y: [48, 0], scale: [0.95, 1], duration: 480, ease: "out(4)" });
    return () => document.documentElement.classList.remove("locked");
  }, [p]);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const el = dialog.current;
    const done = () => { el.close(); onClosed(); };
    if (reducedMotion()) return done();
    el.classList.add("closing");
    animate(el, { opacity: 0, y: 28, scale: 0.97, duration: 220, ease: "in(2)", onComplete: () => { el.classList.remove("closing"); done(); } });
  }, [onClosed]);

  const count = p?.images.length || 0;
  const go = (d) => setSlide((s) => (s + d + count) % count);

  return (
    <dialog
      ref={dialog}
      className="modal"
      aria-labelledby="modal-title"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === dialog.current) close(); }}
      onKeyDown={(e) => {
        if (count < 2) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {p && (
        <div className="modal-in">
          <button type="button" className="icon-btn modal-x" onClick={close} aria-label="Close preview"><Icon name="close" /></button>
          {count > 0 && (
            <div className="gallery">
              <div className="gallery-track" style={{ transform: `translateX(-${slide * 100}%)` }}>
                {p.images.map((im, i) => (
                  <div key={im.file} aria-hidden={i !== slide}><Photo {...shot(im.file)} alt={im.alt} sizes="(max-width: 960px) 94vw, 920px" /></div>
                ))}
              </div>
              {count > 1 && (
                <div className="gallery-nav">
                  <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="left" /></button>
                  <span aria-live="polite">{slide + 1} of {count}</span>
                  <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="right" /></button>
                </div>
              )}
            </div>
          )}
          <div className="modal-body">
            <div>
              <h2 id="modal-title">{p.name}</h2>
              <p>{p.summary}</p>
              <ul className="points">{p.points.map((t) => <li key={t}><Icon name="check" size={18} />{t}</li>)}</ul>
            </div>
            <div className="modal-side">
              <h3>Built with</h3>
              <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <div className="actions">
                {p.live && <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener noreferrer">Live Demo<Icon name="external" size={17} /></a>}
                {p.repo && <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer"><Icon name="github" size={18} />GitHub</a>}
              </div>
              {!p.live && !p.repo && <p className="quiet">This one is private, so there is no public link.</p>}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
