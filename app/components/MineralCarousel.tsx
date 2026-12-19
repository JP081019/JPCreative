"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { MineralProject } from "../data/mineral-projects";
import s from "./MineralCarousel.module.css";

const wrap = (value: number, total: number) => ((value % total) + total) % total;
const distance = (index: number, current: number, total: number) => wrap(index - current + total / 2, total) - total / 2;

function pose(index: number, phase: number, total: number) {
  const d = distance(index, phase, total);
  const theta = d * .61;
  const bend = 1 - Math.cos(theta);
  const x = Math.sin(theta) * 133;
  return {
    "--slide-x": `${x}%`,
    "--slide-z": `${-390 * bend}px`,
    "--slide-angle": `${-theta * 57.296}deg`,
    "--slide-y": `${bend * 7}%`,
    "--slide-opacity": Math.max(0, 1 - Math.max(0, Math.abs(d) - .12) * .32) * Math.max(0, Math.min(1, (2.03 - Math.abs(d)) * 2.8)),
    "--slide-shade": Math.min(.55, Math.abs(d) * .26),
    zIndex: 90 - Math.round(Math.abs(d) * 23),
  } as CSSProperties;
}

function Arrow({ direction }: { direction: "left" | "right" | "external" }) {
  return <svg className={direction === "left" ? s.backArrow : undefined} width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    {direction === "external"
      ? <path d="M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0z"/>
      : <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793L9.646 3.854a.5.5 0 1 1 .708-.708l4.5 4.5a.5.5 0 0 1 0 .708l-4.5 4.5a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>}
  </svg>;
}

type Gesture = { id: number; x: number; y: number; active: boolean; origin: number; step: number };

export function MineralCarousel({ projects }: { projects: MineralProject[] }) {
  const total = projects.length;
  const root = useRef<HTMLElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const phase = useRef(0);
  const goal = useRef(0);
  const frame = useRef(0);
  const gesture = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);
  const reduced = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [selection, setSelection] = useState({ active: 0, previous: 0, change: 0 });
  const active = projects[selection.active];

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { reduced.current = mq.matches; };
    sync();
    mq.addEventListener("change", sync);
    const element = root.current;
    const observer = element && "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.archive = "visible";
      observer?.disconnect();
    }, { threshold: .14 }) : null;
    if (element) observer?.observe(element);
    return () => {
      mq.removeEventListener("change", sync);
      observer?.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function paint(value: number) {
    phase.current = value;
    slides.current.forEach((slide, index) => {
      if (!slide) return;
      for (const [key, val] of Object.entries(pose(index, value, total))) {
        slide.style.setProperty(key === "zIndex" ? "z-index" : key, String(val));
      }
    });
  }

  function goTo(next: number) {
    if (total < 2) return;
    cancelAnimationFrame(frame.current);
    const from = phase.current;
    goal.current = next;
    const index = wrap(next, total);
    setSelection((old) => old.active === index ? old : { active: index, previous: old.active, change: old.change + 1 });
    if (reduced.current || Math.abs(next - from) < .002) { paint(next); return; }
    let start: number | null = null;
    const tick = (now: number) => {
      start ??= now;
      const time = Math.min(1, (now - start) / 735);
      const eased = 1 - (1 - time) ** 4;
      paint(from + (next - from) * eased);
      if (time < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }

  function keys(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || gesture.current?.active) return;
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    goTo(step ? goal.current + step : goal.current + distance(event.key === "Home" ? 0 : total - 1, goal.current, total));
  }

  function down(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !event.isPrimary || total < 2) return;
    suppressClick.current = false;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, active: false, origin: phase.current, step: Math.max(95, event.currentTarget.clientWidth * .25) };
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || event.pointerId !== g.id) return;
    const dx = event.clientX - g.x;
    const dy = event.clientY - g.y;
    if (!g.active) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { gesture.current = null; return; }
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * 1.15) return;
      g.active = true;
      g.origin = phase.current;
      cancelAnimationFrame(frame.current);
      event.currentTarget.setPointerCapture(event.pointerId);
      suppressClick.current = true;
      setDragging(true);
    }
    if (!reduced.current) paint(g.origin + Math.max(-1, Math.min(1, -dx / g.step)));
  }

  function release(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const g = gesture.current;
    if (!g || event.pointerId !== g.id) return;
    gesture.current = null;
    if (!g.active) return;
    setDragging(false);
    const dx = event.clientX - g.x;
    const meaningful = !cancelled && Math.abs(dx) > Math.min(55, g.step * .24);
    goTo(meaningful ? Math.round(g.origin) - Math.sign(dx) : Math.round(g.origin));
  }

  if (!active) return null;
  return <section ref={root} id="projetos" className={s.portfolio} aria-labelledby="mineral-heading" onKeyDown={keys}>
    <div className={s.heading}><h2 id="mineral-heading">Ideias que ganharam forma.</h2></div>
    <div className={s.stage} data-dragging={dragging} onPointerDown={down} onPointerMove={move} onPointerUp={release} onPointerCancel={(event) => release(event, true)} onLostPointerCapture={(event) => release(event, true)}>
      {projects.map((project, index) => {
        const offset = distance(index, selection.active, total);
        const near = Math.abs(offset) <= 2 || Math.abs(distance(index, selection.previous, total)) <= 2;
        const side = Math.abs(offset) === 1;
        return <div key={project.id} className={s.slide} data-current={offset === 0} data-side={side} style={pose(index, 0, total)} ref={(node) => { slides.current[index] = node; }}>
          {near && <Image src={project.image} alt={offset === 0 ? project.imageAlt : ""} fill sizes="(max-width: 700px) 84vw, 49vw" preload={index === 0} draggable={false} />}
          {side && <button className={s.sideHit} type="button" tabIndex={-1} aria-label={`Centralizar ${project.name}`} onClick={() => { if (!suppressClick.current) goTo(goal.current + offset); }} />}
        </div>;
      })}
    </div>
    <div className={s.bottom}>
      <button type="button" className={s.control} data-dir="prev" aria-label="Projeto anterior" disabled={total < 2} onClick={() => goTo(goal.current - 1)}><Arrow direction="left" /><span>Anterior</span></button>
      <div className={s.identity}>
        <div className={s.mask}>
          <h3 key={`next-${selection.change}`} className={selection.change ? s.incoming : undefined}>{active.name}</h3>
          {selection.change > 0 && <span key={`prev-${selection.change}`} aria-hidden="true" className={s.outgoing}>{projects[selection.previous].name}</span>}
        </div>
        <a href={active.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar site de ${active.name} (abre em nova aba)`} className={s.visit}>Visitar site <Arrow direction="external" /></a>
        <div className={s.signature} role="group" aria-label="Escolher projeto">
          {projects.map((project, index) => {
            const offset = distance(index, selection.active, total);
            return <button key={project.id} type="button" aria-label={`Projeto ${index + 1}: ${project.name}`} aria-current={offset === 0 ? "true" : undefined} data-lean={Math.sign(offset)} onClick={() => goTo(goal.current + offset)}>
              <span aria-hidden="true" />
            </button>;
          })}
        </div>
        <p className={s.screenReader} role="status">{`Projeto ${selection.active + 1} de ${total}: ${active.name}.`}</p>
      </div>
      <button type="button" className={s.control} data-dir="next" aria-label="Próximo projeto" disabled={total < 2} onClick={() => goTo(goal.current + 1)}><span>Próximo</span><Arrow direction="right" /></button>
    </div>
  </section>;
}
