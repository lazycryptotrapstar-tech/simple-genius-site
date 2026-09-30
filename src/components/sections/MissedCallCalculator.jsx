import { useId, useState } from 'react';
import { DEMO_PHONE, DEMO_PHONE_TEL } from '../../data/site';

/**
 * MissedCallCalculator — client-side missed-call math for the Switchboard
 * card. missed calls/week × weeks/month × close rate × average ticket.
 * Nothing is sent anywhere; the numbers never leave the browser.
 */
const WEEKS_PER_MONTH = 52 / 12;

const FIELDS = [
  { key: 'calls', label: 'Missed calls a week', prefix: null, suffix: null, min: 0, max: 1000, step: 1, def: 10 },
  { key: 'ticket', label: 'Average job or ticket', prefix: '$', suffix: null, min: 0, max: 100000, step: 10, def: 300 },
  { key: 'rate', label: 'Callers who would book', prefix: null, suffix: '%', min: 0, max: 100, step: 1, def: 30 },
];

const usd = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

const clamp = (v, f) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return Math.min(Math.max(n, f.min), f.max);
};

export default function MissedCallCalculator({ switchboardUrl }) {
  const uid = useId();
  const [vals, setVals] = useState(() => Object.fromEntries(FIELDS.map((f) => [f.key, String(f.def)])));

  const num = Object.fromEntries(FIELDS.map((f) => [f.key, clamp(vals[f.key], f)]));
  const monthly = num.calls * WEEKS_PER_MONTH * (num.rate / 100) * num.ticket;
  const bookings = num.calls * WEEKS_PER_MONTH * (num.rate / 100);

  return (
    <div className="calc" role="group" aria-labelledby={`${uid}-title`}>
      <div className="calc-copy">
        <h3 id={`${uid}-title`} className="calc-title font-display">What are missed calls costing you?</h3>
        <p className="calc-sub">
          A caller who reaches voicemail often hangs up and tries the next business
          on the list. Put in your own numbers.
        </p>
        <div className="calc-fields">
          {FIELDS.map((f) => (
            <div key={f.key} className="calc-field">
              <label htmlFor={`${uid}-${f.key}`} className="calc-label">{f.label}</label>
              <div className="calc-input-wrap">
                {f.prefix && <span className="calc-affix" aria-hidden="true">{f.prefix}</span>}
                <input
                  id={`${uid}-${f.key}`}
                  className="calc-input"
                  type="number"
                  inputMode="numeric"
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  value={vals[f.key]}
                  onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.value }))}
                />
                {f.suffix && <span className="calc-affix" aria-hidden="true">{f.suffix}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="calc-result">
        <p className="calc-result-label" id={`${uid}-out-label`}>Revenue at risk each month</p>
        <output
          className="calc-result-num grad-gold font-display"
          htmlFor={FIELDS.map((f) => `${uid}-${f.key}`).join(' ')}
          aria-labelledby={`${uid}-out-label`}
          aria-live="polite"
        >
          {usd(Math.round(monthly))}
        </output>
        <p className="calc-result-detail">
          About {Math.round(bookings)} lost bookings a month, or {usd(Math.round(monthly * 12))} a year.
          An estimate from your numbers, not a promise.
        </p>
        <a href={DEMO_PHONE_TEL} className="calc-cta">
          Hear what answers instead: call {DEMO_PHONE}
        </a>
        {switchboardUrl && (
          <a href={switchboardUrl} target="_blank" rel="noreferrer" className="calc-link">
            See how Switchboard works {'↗︎'}
          </a>
        )}
      </div>
    </div>
  );
}
