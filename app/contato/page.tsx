import { PageIntro } from "../components/Editorial";
import { ContactSection } from "../components/ContactSection";
import { contactServices } from "../lib/contact";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata("Contato", "Conte sobre sua empresa e seu próximo projeto. Converse com a JP Creative pelo WhatsApp ou e-mail.", "/contato");
type Props = { searchParams: Promise<{ servico?: string; interesse?: string }> };
export default async function ContactPage({ searchParams }: Props) {
  const params = await searchParams;
  const selected = params.interesse === "parceria" ? params.interesse : params.servico;
  const initialService = contactServices.find(({ value }) => value === selected)?.value;
  return <>
    <PageIntro label="JP Creative" title="Vamos conversar sobre seu site?">
      <p>Conte o que você precisa para receber uma proposta de acordo com o seu projeto.</p>
    </PageIntro>
    <ContactSection initialService={initialService} />
  </>;
}
