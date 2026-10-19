import { CALENDAR_URL, EMAIL, DEMO_PHONE, FOUNDER } from '../../data/site';

/**
 * Founder — who the buyer is actually hiring. Facts only from src/data/site.js
 * (FOUNDER). The portrait slot shows a monogram until FOUNDER.photo is set.
 */
function Portrait() {
  if (FOUNDER.photo) {
    return (
      <img
        className="founder-photo"
        src={FOUNDER.photo}
        alt={`${FOUNDER.name}, founder of Simple Genius`}
        width="480"
        height="480"
        loading="lazy"
      />
    );
  }
  return (
    <div className="founder-monogram" role="img" aria-label={`${FOUNDER.name} monogram`}>
      <span className="founder-monogram-letters font-display" aria-hidden="true">{FOUNDER.initials}</span>
    </div>
  );
}

export default function Founder() {
  return (
    <section id="founder" className="founder-section" aria-labelledby="founder-heading">
      <div className="founder-wrap">
        <figure className="founder-card">
          <Portrait />
          <figcaption className="founder-caption">
            <span className="founder-name font-display">{FOUNDER.name}</span>
            <span className="founder-role">Founder, Simple Genius</span>
            <span className="founder-place">{FOUNDER.region}</span>
          </figcaption>
        </figure>

        <div className="founder-copy">
          <span className="section-label"><span className="accent-line"></span>05 · Who builds it</span>
          <h2 id="founder-heading" className="font-display founder-title">
            The person you talk to is the person who ships it.
          </h2>
          <p className="founder-body">
            Simple Genius is {FOUNDER.name}, based in {FOUNDER.region}. {FOUNDER.firstName} builds
            every system himself, from the first call to the hand-off. No account managers,
            and no handing your project to people you never meet.
          </p>
          <p className="founder-body">
            Everything on this page is his work: the private CRM and ticketing platform, the
            creative studio’s AI assistant, the countertop quoting tool, the receptionist answering{' '}
            {DEMO_PHONE}, and Genius, the agent at the top of this page.
          </p>
          <div className="founder-actions">
            <a href={CALENDAR_URL} target="_blank" rel="noreferrer" className="cta-pill">
              Book 30 min with {FOUNDER.firstName} {'↗︎'}
            </a>
            <a href={`mailto:${EMAIL}`} className="founder-email">{EMAIL}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
