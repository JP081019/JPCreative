import { site } from "../data/site";

export function QuoteLink({ className = "button" }: { className?: string }) {
  return (
    <a className={className} href={site.whatsapp} target="_blank" rel="noopener noreferrer">
      Solicitar orçamento <span className="arrow" aria-hidden="true">↗</span>
    </a>
  );
}
