import { PACKAGES, CARE_PLAN, TERMS } from '../../data/packages';
import { CALENDAR_URL } from '../../data/site';

/**
 * Packages — the offer ladder. Every name, price, and timeline comes from
 * src/data/packages.js; this component only lays them out.
 */
function Price({ p }) {
  return (
    <p className="pkg-price">
      {p.from && <span className="pkg-price-from">from</span>}
      <span className="pkg-price-num grad-gold font-display">{p.priceLabel}</span>
      {p.unit && <span className="pkg-price-unit">{p.unit}</span>}
    </p>
  );
}

export default function Packages() {
  return (
    <section id="packages" className="pkg-section" aria-labelledby="packages-heading">
      <div className="pkg-wrap">
        <div className="pkg-head">
          <span className="section-label"><span className="accent-line"></span>02 · Packages</span>
          <h2 id="packages-heading" className="font-display pkg-title">
            Know the price <span className="grad-gold">before we build.</span>
          </h2>
          <p className="pkg-lede">
            Every project starts with a one-week Blueprint: a working prototype and a
            fixed quote. Then you choose the build that fits, or walk away with the plan.
          </p>
        </div>

        <ol className="pkg-grid">
          {PACKAGES.map((p) => (
            <li key={p.id} className={`pkg-card${p.startHere ? ' pkg-card--start' : ''}`}>
              <div className="pkg-card-top">
                <span className="pkg-eyebrow">{p.startHere ? 'Start here' : 'Then build'}</span>
                <span className="pkg-timeline">{p.timeline}</span>
              </div>
              <h3 className="pkg-name">{p.name}</h3>
              <p className="pkg-tagline">{p.tagline}</p>
              <Price p={p} />
              <p className="pkg-for">{p.forWho}</p>
              <ul className="pkg-ships" aria-label={`What ${p.name} includes`}>
                {p.ships.map((s) => <li key={s}>{s}</li>)}
              </ul>
              {p.note && <p className="pkg-note">{p.note}</p>}
            </li>
          ))}
        </ol>

        <div className="pkg-care">
          <div className="pkg-care-lead">
            <span className="pkg-eyebrow">{CARE_PLAN.tagline}</span>
            <h3 className="pkg-name">{CARE_PLAN.name}</h3>
            <Price p={CARE_PLAN} />
          </div>
          <div className="pkg-care-body">
            <p className="pkg-for">{CARE_PLAN.forWho}</p>
            <ul className="pkg-ships pkg-ships--inline" aria-label={`What the ${CARE_PLAN.name} includes`}>
              {CARE_PLAN.ships.map((s) => <li key={s}>{s}</li>)}
            </ul>
            {CARE_PLAN.note && <p className="pkg-note pkg-note--muted">{CARE_PLAN.note}</p>}
          </div>
        </div>

        <ul className="pkg-terms" aria-label="Terms on every build">
          {TERMS.map((t) => <li key={t}>{t}</li>)}
        </ul>

        <div className="pkg-cta">
          <a href={CALENDAR_URL} target="_blank" rel="noreferrer" className="cta-pill">
            Scope your Blueprint {'↗︎'}
          </a>
          <a href="#top" className="pkg-cta-alt">Or ask Genius which package fits</a>
        </div>
      </div>
    </section>
  );
}
