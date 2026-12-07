import { PageIntro, Partnership, Process, ServicesList } from "../components/Editorial";
import { StructuredData } from "../components/StructuredData";
import { organizationId, services } from "../data/site";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata("Serviços de desenvolvimento web", "Criação e redesign de sites profissionais, experiências digitais, manutenção e suporte da JP Creative.", "/solucoes");
export default function SolutionsPage() {
  const serviceGraph = services.map(({ title, detail }) => ({
    "@type": "Service", name: title, description: detail, provider: { "@id": organizationId },
  }));
  return <><StructuredData data={{ "@graph": serviceGraph }} /><PageIntro label="Serviços" title="Criação e modernização de sites."><p>Conheça as opções para tirar um projeto do papel, melhorar um site que já existe ou manter sua presença digital atualizada.</p></PageIntro><section className="shell" aria-label="Serviços da JP Creative"><ServicesList expanded /></section><Process /><Partnership /></>;
}
