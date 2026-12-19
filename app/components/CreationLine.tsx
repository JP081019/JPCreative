"use client";

import { useEffect, useRef } from "react";
import s from "./CreationLine.module.css";

const steps = [
  ["Conversamos.", "Entendemos sua ideia."],
  ["Planejamos.", "Definimos o caminho."],
  ["Construímos.", "Desenvolvemos sua solução."],
  ["Entregamos.", "Sua ideia ganha vida."],
] as const;

// Geometry adapted from Bootstrap Icons: chat-dots, file-earmark-text,
// window-stack and check2-circle. The outlines share a single connector axis.
function Symbol({ step }: { step: number }) {
  const outline = [
    "M16 13h40a9 9 0 0 1 9 9v24a9 9 0 0 1-9 9H30L17 65V55h-1a9 9 0 0 1-9-9V22a9 9 0 0 1 9-9Z",
    "M18 7h28l13 13v41a4 4 0 0 1-4 4H18a5 5 0 0 1-5-5V12a5 5 0 0 1 5-5Z",
    "M12 11h48a5 5 0 0 1 5 5v40a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V16a5 5 0 0 1 5-5Z",
    "M36 7a29 29 0 1 1 0 58 29 29 0 0 1 0-58Z",
  ][step];
  const details = [
    ["M21 34h.01", "M36 34h.01", "M51 34h.01"],
    ["M46 7v13h13", "M23 33h24", "M23 43h25", "M23 53h16"],
    ["M8 24h56M27 25v35", "M14 33h7m-7 7h7m-7 7h7", "M34 33h21v8H34Z", "M34 48h9m5 0h7"],
    ["m23 36 8 8 17-17"],
  ][step];
  return <svg className={s.symbol} viewBox="0 0 72 72" fill="none" aria-hidden="true" focusable="false" strokeLinecap="round" strokeLinejoin="round">
    <path d={outline} fill="var(--creation-paper)" />
    <path d={outline} pathLength="1" className={s.outline} vectorEffect="non-scaling-stroke" />
    <g className={s.details}>{details.map((d, index) => <path key={d} d={d} pathLength="1" className={step === 0 ? s.dot : undefined} vectorEffect="non-scaling-stroke" style={{ animationDelay: `calc(var(--details-delay) + ${index * 62}ms)` }} />)}</g>
  </svg>;
}

export function CreationLine() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const element = list.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 680px)");
    const steps = Array.from(element.children) as HTMLLIElement[];
    let observer: IntersectionObserver | undefined;

    function setup() {
      if (!element) return;
      observer?.disconnect();
      element.toggleAttribute("data-motion", !motion.matches);
      if (motion.matches) return;
      const compact = mobile.matches;
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (compact) (entry.target as HTMLElement).dataset.drawn = "true";
          else steps.forEach((step) => { step.dataset.drawn = "true"; });
          observer?.unobserve(entry.target);
        }
      }, { threshold: compact ? .26 : .24 });
      if (compact) steps.filter(step => !step.dataset.drawn).forEach(step => observer?.observe(step));
      else if (steps.some(step => !step.dataset.drawn)) observer.observe(element);
    }

    setup();
    motion.addEventListener("change", setup);
    mobile.addEventListener("change", setup);
    return () => { observer?.disconnect(); motion.removeEventListener("change", setup); mobile.removeEventListener("change", setup); };
  }, []);

  return <section className={s.creation} id="processo" aria-labelledby="creation-heading">
    <div className="shell">
      <div className={s.heading}>
        <h2 id="creation-heading">A complexidade é nossa.<br />{" "}<span>A experiência é sua.</span></h2>
        <p className={s.intro}>Você não precisa saber como construir. Só precisa nos contar o que imagina.</p>
      </div>
      <ol ref={list} className={s.steps} aria-label="Etapas do processo">
        {steps.map(([title, text], index) => <li key={title} className={s.step} data-step={index + 1}>
          <span className={s.index} aria-hidden="true">0{index + 1}</span>
          <Symbol step={index} />
          <div className={s.copy}><h3>{title}</h3><p>{text}</p></div>
        </li>)}
      </ol>
    </div>
  </section>;
}
