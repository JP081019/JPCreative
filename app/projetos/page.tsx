import { FinalCTA, PageIntro, ProjectCard } from "../components/Editorial";
import { caseStudies } from "../data/projects";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata("Portfólio de desenvolvimento web", "Conheça sites criados pela JP Creative para profissionais, empresas e negócios de hospedagem. Veja as versões para computador e celular.", "/projetos");

export default function ProjectsPage() {
  return <><PageIntro label="Portfólio" title="Projetos da JP Creative."><p>Veja como cada site apresenta o trabalho do cliente e se adapta do computador ao celular.</p></PageIntro><section className="shell projects-page" aria-label="Projetos da JP Creative"><div className="portfolio-grid">{caseStudies.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></section><FinalCTA /></>;
}
