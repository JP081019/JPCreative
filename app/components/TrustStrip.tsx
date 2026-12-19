"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./TrustStrip.module.css";

type Brand = { name: string; logo: StaticImageData };
type Quote = { author: string; quote: string };
const impact = [
  { value: "08", label: "Sites desenvolvidos" },
  { value: "01", label: "Sistema de agendamento" },
] as const;

export function TrustStrip({ brands, quote }: { brands: readonly Brand[]; quote?: Quote }) {
  const section = useRef<HTMLElement>(null);
  const cluster = useRef<HTMLUListElement>(null);
  const played = useRef(false);
  const [selected, select] = useState<string | null>(null);

  useEffect(() => {
    const node = section.current;
    if (!node || played.current || !("IntersectionObserver" in window)
        || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      played.current = true;
      node.dataset.revealed = "";
      observer.disconnect();
    }, { threshold: .2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selected) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !cluster.current?.contains(event.target)) select(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") select(null);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [selected]);

  return (
    <section
      id="credibilidade"
      ref={section}
      className={styles.strip}
      tabIndex={-1}
      aria-label="Credibilidade da JP Creative"
      data-has-quote={Boolean(quote)}
    >
      <div className={`shell ${styles.inner}`}>
        <div className={styles.brands}>
          <ul className={styles.cluster} ref={cluster} aria-label="Marcas que já trabalharam com a JP Creative">
            {brands.map(({ name, logo }, index) => (
              <li key={name} className={styles.brand} style={{ "--brand-index": index } as CSSProperties}>
                <button type="button" aria-label={name} aria-pressed={selected === name}
                  onClick={() => select(current => current === name ? null : name)}>
                  <span className={styles.disc}><Image src={logo} alt="" sizes="52px" /></span>
                </button>
                <span className={styles.tooltip} aria-hidden="true">{name}</span>
              </li>
            ))}
          </ul>
          <p className={styles.brandCaption}>Marcas que confiam em nosso trabalho.</p>
        </div>

        <dl className={styles.impact} aria-label="Projetos desenvolvidos">
          {impact.map(({ value, label }) => (
            <div className={styles.metric} key={value}>
              <dt className={styles.label}>{label}</dt>
              <dd className={styles.number}><span>{value}</span></dd>
            </div>
          ))}
        </dl>

        {quote && <figure className={styles.signature}>
          <span className={styles.quoteMark} aria-hidden="true">“</span>
          <blockquote><p>{quote.quote}</p></blockquote>
          <figcaption>— {quote.author}</figcaption>
        </figure>}
      </div>
    </section>
  );
}
