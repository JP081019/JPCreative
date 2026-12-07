import Image from "next/image";
import Link from "next/link";
import { Arrow, ButtonLink, Partnership, Process, ProjectArtwork, ProjectCard, SectionIntro, ServicesList } from "./components/Editorial";
import { ContactSection } from "./components/ContactSection";
import { QuoteLink } from "./components/QuoteLink";
import { Testimonials } from "./components/Testimonials";
import { portfolioBrands } from "./data/home";
import { caseStudies, getProject } from "./data/projects";
import { pageMetadata } from "./lib/metadata";

export const metadata = pageMetadata(
  "Criação e redesign de sites profissionais",
  "A JP Creative cria, moderniza e mantém sites profissionais para empresas e profissionais autônomos. Conheça os projetos e solicite um orçamento.",
  "/",
);

export default function Home() {
  const heroProject = getProject("joacylanny");
  const featured = caseStudies.filter(({ featured }) => featured);
  const leadProject = featured.find(({ slug }) => slug === "cabanas-do-rio");

  return (
    <>
      <section className="hero shell" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-label">Estúdio independente de design e desenvolvimento web</p>
          <h1 id="hero-title">Sites profissionais feitos para o seu negócio.</h1>
          <p className="hero-description">Criamos e modernizamos sites para empresas e profissionais que querem apresentar seu trabalho com clareza e facilitar o contato com clientes.</p>
          <div className="hero-actions">
            <QuoteLink />
            <ButtonLink href="#projetos" secondary>Conhecer projetos</ButtonLink>
          </div>
        </div>
        {heroProject && (
          <Link className="hero-case" href={`/projetos/${heroProject.slug}`} aria-label={`Conhecer o projeto de ${heroProject.name}`}>
            <ProjectArtwork project={heroProject} large priority sizes="(max-width: 700px) 76vw, 36vw" />
            <span className="hero-case-caption">
              <span>{heroProject.name} <span className="hero-case-category">{heroProject.category}</span></span>
              <Arrow />
            </span>
          </Link>
        )}
      </section>

      <section className="solutions-section section-pad" id="solucoes">
        <div className="shell">
          <SectionIntro label="Serviços" title="O que seu site precisa fazer hoje?">
            <p>Da criação ao suporte contínuo, encontre a opção que faz sentido para o momento do seu negócio.</p>
          </SectionIntro>
          <ServicesList />
          <div className="service-contact"><QuoteLink /></div>
        </div>
      </section>

      <section className="portfolio section-pad" id="projetos">
        <div className="shell">
          <SectionIntro label="Portfólio" title="Projetos selecionados.">
            <p>Explore sites da JP Creative em diferentes segmentos e veja como cada projeto funciona em telas grandes e pequenas.</p>
          </SectionIntro>
          <div className="portfolio-grid">
            {leadProject && <ProjectCard project={leadProject} featured />}
            {featured.filter((project) => project !== leadProject).map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
          <div className="portfolio-end">
            <ButtonLink href="/projetos" secondary>Ver todos os projetos</ButtonLink>
            <QuoteLink />
          </div>
          <ul className="portfolio-brand-list" aria-label="Marcas no portfólio">
            {portfolioBrands.map(({ name, logo, url }) => {
              const image = <Image src={logo} alt={name} sizes="128px" />;
              return <li key={name}>{url ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar site de ${name}`}>{image}</a> : image}</li>;
            })}
          </ul>
        </div>
      </section>

      <Process />
      <Testimonials />
      <Partnership />
      <div className="home-contact"><ContactSection /></div>
    </>
  );
}
