import { ButtonLink, Geometry, Partnership, Process, SectionIntro, ServicesList } from "./components/Editorial";
import { ContactSection } from "./components/ContactSection";
import { ProjectShowcase } from "./components/ProjectShowcase";
import { InfiniteSlider } from "./components/InfiniteSlider";
import { featuredProjects, portfolioBrands } from "./data/home";
import { pageMetadata } from "./lib/metadata";

export const metadata = pageMetadata("Criação de sites profissionais", "A JP Creative desenvolve sites responsivos para empresas e profissionais. Conheça projetos para psicólogos, terapeutas e negócios de outros segmentos.", "/");

export default function Home() {
  return <>
    <section className="hero shell" id="inicio" aria-labelledby="hero-title">
      <div className="hero-topline"><p>Agência digital independente</p><span>Estratégia / Design / Tecnologia</span></div>
      <div className="hero-composition"><h1 id="hero-title"><span>Construímos</span><span>o próximo</span><span>nível.</span></h1><Geometry /></div>
      <div className="hero-bottom"><p>Criação de sites profissionais<br />para empresas e profissionais autônomos.</p><div className="hero-actions"><ButtonLink href="/projetos">Ver projetos</ButtonLink><ButtonLink href="#contato" secondary>Iniciar um projeto</ButtonLink></div></div>
      <div className="hero-footnote"><a href="#visao">Explore o próximo passo <span aria-hidden="true">↓</span></a><span>Impact + Evolve</span></div>
    </section>
    <section className="manifesto section-pad" id="visao" aria-labelledby="manifesto-title"><div className="shell manifesto-grid"><p className="eyebrow">02 / Nossa visão</p><h2 id="manifesto-title">Uma presença digital não deve apenas existir. Deve representar a qualidade de quem está por trás dela.</h2><div className="manifesto-bottom"><span className="manifesto-mark" aria-hidden="true">↗</span><p>Unimos estratégia, design e tecnologia para construir experiências digitais com propósito, personalidade e atenção a cada detalhe.</p><a className="text-link" href="/sobre">Conheça a JP Creative <span aria-hidden="true">↗</span></a></div></div></section>
    <section className="portfolio section-pad" id="projetos"><div className="shell"><SectionIntro label="Portfólio" title="Projetos selecionados."><p>Veja como os sites se adaptam a telas diferentes e explore os detalhes de cada trabalho.</p></SectionIntro><ProjectShowcase projects={featuredProjects} /><div className="portfolio-end"><p>Cada marca tem uma história.<br />Cada projeto, uma direção.</p><ButtonLink href="/projetos" secondary>Todos os projetos</ButtonLink></div></div></section>
    <section className="portfolio-brands" aria-labelledby="portfolio-brands-title"><div className="shell brand-section-heading"><div><p className="eyebrow">Marcas &amp; projetos</p><h2 id="portfolio-brands-title">Identidades diferentes.</h2><p>Soluções pensadas para cada realidade.</p></div></div><InfiniteSlider brands={portfolioBrands} /></section>
    <section className="solutions-section section-pad" id="solucoes"><div className="shell"><SectionIntro label="O que fazemos" title="Ideias que ganham forma. Marcas que avançam."><p>Da primeira direção ao cuidado contínuo, conectamos o que sua empresa precisa ao que o digital pode oferecer.</p></SectionIntro><ServicesList /></div></section>
    <Process /><Partnership /><div className="home-contact"><ContactSection /></div>
  </>;
}
