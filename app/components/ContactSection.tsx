import { site } from "../data/site";
import { Arrow } from "./Editorial";
import { ContactForm } from "./ContactForm";
import { QuoteLink } from "./QuoteLink";

export function ContactSection({ initialService }: { initialService?: string }) {
  return (
    <section className="shell contact-grid" id="contato" aria-labelledby="contact-heading">
      <div className="contact-details">
        <h2 id="contact-heading">Entre em contato</h2>
        <p>Solicite um orçamento ou converse sobre o que você quer melhorar no seu site.</p>
        <div className="contact-channels">
          <QuoteLink className="text-link" />
          <a className="text-link" href={`mailto:${site.email}`}>Enviar e-mail <Arrow /></a>
        </div>
      </div>
      <ContactForm initialService={initialService} />
    </section>
  );
}
