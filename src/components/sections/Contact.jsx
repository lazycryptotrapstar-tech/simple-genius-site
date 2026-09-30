import { CALENDAR_URL, EMAIL, FOUNDER } from '../../data/site';

/**
 * Contact — the closing human path: booking first, email second.
 */
export default function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="contact-glow" aria-hidden="true"></div>
      <div className="contact-wrap">
        <span className="section-label"><span className="accent-line"></span>07 · Talk to {FOUNDER.firstName}</span>
        <h2 id="contact-heading" className="font-display contact-title">Thirty minutes, straight answers.</h2>
        <p className="contact-body">
          Walk {FOUNDER.firstName} through what’s slowing you down. You’ll leave knowing
          whether a Blueprint makes sense for your business.
        </p>
        <a href={CALENDAR_URL} target="_blank" rel="noreferrer" className="cta-pill">
          Book a 30-min call {'↗︎'}
        </a>
        <p className="contact-alt">
          Prefer email? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.{' '}
          {FOUNDER.firstName} reads every message.
        </p>
      </div>
    </section>
  );
}
