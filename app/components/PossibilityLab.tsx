"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { site } from "../data/site";
import s from "./PossibilityLab.module.css";

const services = [
  { id: "website", name: "Sites", headline: "sua presença." },
  { id: "system", name: "Sistemas", headline: "sua rotina." },
  { id: "app", name: "Aplicativos", headline: "sua ideia." },
] as const;

const ideaHref = new URL(site.whatsapp);
ideaHref.searchParams.set("text", "Olá! Tenho uma ideia de projeto e gostaria de conversar com a JP Creative para entender como podemos desenvolvê-la.");

function Arrow() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0z" /></svg>;
}

// Outlines adapted from Bootstrap Icons: window, layout-sidebar and phone.
function ServiceIcon({ kind }: { kind: typeof services[number]["id"] }) {
  return <svg className={s.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth=".85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {kind === "website" ? <>
      <rect className={s.outline} pathLength="1" x="2.5" y="4.1" width="19" height="15.8" rx="1.5" />
      <g className={s.content}>
        <path d="M2.6 8.6h18.8" />
        <g fill="currentColor" stroke="none"><circle cx="5.1" cy="6.4" r=".53" /><circle cx="7.1" cy="6.4" r=".53" /><circle cx="9.1" cy="6.4" r=".53" /></g>
        <path className={s.detailOne} d="M5.1 11.8h11.4m-11.4 2.7h7.4" />
        <path className={s.detailTwo} d="M5.1 17.1h4.5" />
      </g>
    </> : kind === "system" ? <>
      <rect className={s.outline} pathLength="1" x="2.5" y="4.1" width="19" height="15.8" rx="1.5" />
      <g className={s.content}>
        <path d="M8.2 4.2v15.6" /><path d="M4.6 8h1.5m-1.5 2.9h1.5m-1.5 2.9h1.5" />
        <rect className={s.detailOne} x="10.5" y="6.8" width="8.4" height="4" rx=".65"/>
        <rect className={s.detailTwo} x="10.5" y="13" width="3.35" height="4.25" rx=".6"/>
        <rect className={s.detailThree} x="15.55" y="13" width="3.35" height="4.25" rx=".6"/>
      </g>
    </> : <>
      <rect className={s.outline} pathLength="1" x="6.1" y="2.1" width="11.8" height="19.8" rx="2"/>
      <path className={s.content} d="M10.7 4.4h2.6m-2.5 15.2h2.4"/>
      <g className={s.appScreen}><rect x="8.1" y="7.3" width="7.8" height="5.1" rx=".65" /><path d="M8.2 15.15h7.6m-7.6 2.15h4.7"/></g>
    </>}
  </svg>;
}

function Reveal({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.entered = "true";
      observer.disconnect();
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}

export function PossibilityLab() {
  return <section id="solucoes" tabIndex={-1} aria-labelledby="possibility-heading" className={s.lab}>
    <div className="shell">
      <Reveal className={s.intro}>
        <h2 id="possibility-heading"><span>Toda grande ideia</span>{" "}<span>começa com um</span>{" "}<span><em>“e se?”</em></span></h2>
        <p className={s.lede}>Talvez você ainda não saiba como fazer. Talvez sua ideia pareça complicada demais. Mas é justamente aí que nosso trabalho começa.</p>
      </Reveal>
      <div className={s.exhibition}>
        <div className={s.grid}>{services.map(item => <Reveal key={item.id} className={s.exhibit}>
          <article className={s.service} data-type={item.id}>
            <ServiceIcon kind={item.id} />
            <div>
              <h3>{item.name}</h3>
              <p>Transforme<br className={s.copyBreak} />{" "}{item.headline}</p>
            </div>
          </article>
        </Reveal>)}</div>
      </div>
      <Reveal className={s.invitation}>
        <p>Você traz a ideia.<br /><span>Nós ajudamos a dar forma.</span></p>
        <a className={s.cta} href={ideaHref.href}>Tenho uma ideia <Arrow /></a>
      </Reveal>
    </div>
  </section>;
}
