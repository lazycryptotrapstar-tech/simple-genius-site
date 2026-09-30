import { FAQ as QUESTIONS } from '../../data/faq';

/**
 * FAQ — native <details> disclosure: keyboard and screen-reader friendly with
 * no JS, and every answer is in the prerendered HTML. The FAQPage JSON-LD is
 * built from the same list (src/data/faq.js).
 */
export default function FAQ() {
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-heading">
      <div className="faq-wrap">
        <div className="faq-head">
          <span className="section-label"><span className="accent-line"></span>06 · Questions</span>
          <h2 id="faq-heading" className="font-display faq-title">What owners ask before they sign.</h2>
        </div>
        <div className="faq-list">
          {QUESTIONS.map(({ q, a, link }) => (
            <details key={q} className="faq-item">
              <summary className="faq-q">
                <span>{q}</span>
                <span className="faq-icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-a">
                {a}
                {link && (
                  <>
                    {' '}
                    <a href={link.href} className="faq-link">{link.label}</a>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
