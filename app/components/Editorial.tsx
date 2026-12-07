import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { CaseStudy } from "../data/projects";
import { processSteps, services } from "../data/site";
import windowIcon from "bootstrap-icons/icons/window.svg";
import layoutIcon from "bootstrap-icons/icons/layout-text-window.svg";
import gridIcon from "bootstrap-icons/icons/grid.svg";
import toolsIcon from "bootstrap-icons/icons/tools.svg";
import megaphoneIcon from "bootstrap-icons/icons/megaphone.svg";
import { QuoteLink } from "./QuoteLink";

const serviceIcons = { window: windowIcon, layout: layoutIcon, grid: gridIcon, tools: toolsIcon, megaphone: megaphoneIcon };

export function Arrow({ direction = "up" }: { direction?: "up" | "down" | "right" }) {
  return <span className="arrow" aria-hidden="true">{direction === "down" ? "↓" : direction === "right" ? "→" : "↗"}</span>;
}
export function ButtonLink({ href, children, light = false, secondary = false }: { href: string; children: ReactNode; light?: boolean; secondary?: boolean }) {
  return <Link className={`button${light ? " button-light" : ""}${secondary ? " button-secondary" : ""}`} href={href}>{children}<Arrow /></Link>;
}
export function SectionIntro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div className="section-intro"><p className="eyebrow">{label}</p><div><h2>{title}</h2>{children}</div></div>;
}
export function PageIntro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <section className="shell page-intro"><p className="eyebrow">{label}</p><h1>{title}</h1>{children ? <div className="page-intro-description">{children}</div> : null}</section>;
}
export function ProjectArtwork({ project, large = false, priority = false, sizes }: { project: CaseStudy; large?: boolean; priority?: boolean; sizes?: string }) {
  return (
    <div className={`project-artwork${large ? " artwork-large" : ""}`} style={{ "--project-surface": project.theme.frame } as CSSProperties}>
      <div className="desktop-device">
        <div className="device-chrome" aria-hidden="true"><span /><span /><span /><i /></div>
        <Image
          src={project.desktopScreenshot}
          alt={`Site de ${project.name} em um computador`}
          sizes={sizes ?? (large ? "(max-width: 600px) 76vw, 62vw" : "(max-width: 600px) 76vw, 39vw")}
          preload={priority}
        />
      </div>
      <div className="mobile-device">
        <Image src={project.mobileScreenshot} alt={`Site de ${project.name} em um celular`} sizes="(max-width: 700px) 18vw, 160px" />
      </div>
    </div>
  );
}
export function ProjectCard({ project, featured = false }: { project: CaseStudy; featured?: boolean }) {
  const href = `/projetos/${project.slug}`;
  return (
    <article className={featured ? "project-card project-feature" : "project-card"}>
      <Link href={href} className="project-image-link" aria-label={`Conhecer o projeto de ${project.name}`}>
        <ProjectArtwork project={project} large={featured} />
      </Link>
      <div className="project-caption">
        <div>
          <p className="project-category">{project.preview ? `${project.category} · Prévia` : project.category}</p>
          <h3><Link href={href}>{project.name}</Link></h3>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-card-links">
          <Link href={href} className="text-link">Conhecer projeto <Arrow /></Link>
          {!project.preview && <a href={project.url} className="text-link" target="_blank" rel="noopener noreferrer">Visitar site <Arrow /></a>}
        </div>
      </div>
    </article>
  );
}
export function ServicesList({ expanded = false }: { expanded?: boolean }) {
  return (
    <div className="services-list">
      {services.map(({ id, icon, title, text, detail }) => (
        <article key={id}>
          <Image className="service-icon" src={serviceIcons[icon]} alt="" width={22} height={22} />
          <h3>{title}</h3>
          <p>{expanded ? detail : text}</p>
          <Link href={`/contato?servico=${id}`} aria-label={`Conversar sobre ${title}`}><Arrow /></Link>
        </article>
      ))}
    </div>
  );
}
export function Process() {
  return (
    <section className="section-pad process-section" id="processo">
      <div className="shell">
        <SectionIntro label="Como trabalhamos" title="Do primeiro contato ao seu novo site." />
        <ol className="process-grid">
          {processSteps.map(([title, text], index) => (
            <li key={title}><span aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
        <div className="process-contact"><p>Vamos conversar sobre o seu projeto?</p><QuoteLink /></div>
      </div>
    </section>
  );
}
export function Partnership() {
  return <section className="partnership section-pad" id="parceria"><div className="shell partnership-inner"><p className="eyebrow">Crescer em parceria</p><h2>Um projeto profissional.<br />Uma parceria contínua.</h2><div className="partnership-copy"><p>Em parcerias selecionadas, desenvolvemos o website sem cobrança inicial de criação. O investimento mensal contempla hospedagem, manutenção e suporte conforme as condições contratadas.</p><p className="small-copy">A proposta é definida após conhecer o negócio. Escopo, serviços e condições são combinados antes de começar.</p><ButtonLink href="/contato?interesse=parceria" light>Conhecer a proposta</ButtonLink></div><span className="partnership-plus" aria-hidden="true">+</span></div></section>;
}
export function FinalCTA() {
  return <section className="final-cta"><div className="shell"><h2>O que seu site precisa fazer?</h2><div className="final-cta-bottom"><p>Conte sobre seu negócio e o que você quer construir ou melhorar.</p><QuoteLink /></div></div></section>;
}
