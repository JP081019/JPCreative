"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import type { PortfolioBrand } from "../data/home";

export type SliderBrand = PortfolioBrand;

export function InfiniteSlider({ brands }: { brands: SliderBrand[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const setSpeed = (rate: number) => {
    trackRef.current?.getAnimations().forEach((animation) => {
      animation.updatePlaybackRate(rate);
    });
  };

  const group = (hidden = false) => (
    <div className="brand-group" aria-hidden={hidden || undefined}>
      {brands.map((brand) => {
        const content = (
          <>
            <span className="logo-slot"><Image src={brand.logo} alt={hidden ? "" : `Logo ${brand.name}`} sizes="(max-width: 600px) 150px, 200px" /></span>
          </>
        );

        return brand.url && !hidden ? (
          <a key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar site de ${brand.name}`} tabIndex={hidden ? -1 : undefined}>
            {content}
          </a>
        ) : (
          <div className="brand-item" key={brand.name}>{content}</div>
        );
      })}
    </div>
  );

  return (
    <>
      <div className="shell brand-slider-controls"><button type="button" aria-controls="portfolio-brand-track" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>{paused ? "Retomar faixa" : "Pausar faixa"}<span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span></button></div>
      <div className="infinite-slider" onMouseEnter={() => setSpeed(0.32)} onMouseLeave={() => setSpeed(1)} onFocusCapture={(event) => { event.target.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" }); }}>
        <div className="brand-track" id="portfolio-brand-track" ref={trackRef} style={{ "--brand-duration": `${brands.length * 8}s`, animationPlayState: paused ? "paused" : "running" } as CSSProperties}>{group()}{group(true)}</div>
      </div>
    </>
  );
}
