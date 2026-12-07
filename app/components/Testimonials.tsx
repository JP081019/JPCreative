import { approvedTestimonials } from "../data/testimonials";
import { QuoteLink } from "./QuoteLink";

export function Testimonials() {
  if (!approvedTestimonials.length) return null;

  return (
    <section className="testimonials section-pad" id="depoimentos" aria-labelledby="testimonials-title">
      <div className="shell">
        <h2 id="testimonials-title">A confiança de quem já trabalhou conosco.</h2>
        <div className="testimonials-grid">
          {approvedTestimonials.map(({ author, attribution, quote }) => (
            <figure key={`${author}-${quote}`}>
              <blockquote><p>{quote}</p></blockquote>
              <figcaption><strong>{author}</strong>{attribution && <span>{attribution}</span>}</figcaption>
            </figure>
          ))}
        </div>
        <QuoteLink />
      </div>
    </section>
  );
}
