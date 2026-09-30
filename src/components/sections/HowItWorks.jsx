/**
 * HowItWorks — the 4-step Blueprint / Build / Refine / Hand off process.
 * Step timelines read from src/data/packages.js.
 */
import { byId } from '../../data/packages';

const blueprint = byId('blueprint');
const launch = byId('launch');

const STEPS = [
  { n: 'Step 1 · Blueprint', color: 'var(--gold)', accent: true, title: 'See it before you commit', body: `${blueprint.timeline.replace(/^1 /, 'One ')} to learn your process, your data, and where the friction is. You get a working prototype and a fixed price.` },
  { n: 'Step 2 · Build', color: 'var(--lime)', accent: false, title: 'Move fast', body: `A ${launch.name} goes live in ${launch.timeline}. Bigger builds ship in phases, so part of it is working early. No six-month roadmaps before a line of code.` },
  { n: 'Step 3 · Refine', color: 'var(--lime)', accent: false, title: 'Iterate on real usage', body: 'We tune it on how your staff and customers actually use it, not on assumptions.' },
  { n: 'Step 4 · Hand off', color: 'var(--gold)', accent: true, title: 'Documented and handed over', body: 'We train your staff and write down how everything works. No dependency, no black boxes.' },
];

export default function HowItWorks() {
  return (
    <section id="process" style={{ padding: '5rem 1.5rem', background: 'var(--obsidian)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ marginBottom: '4rem' }}>
          <span className="section-label"><span className="accent-line"></span>03 · How we work</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, marginTop: '0.75rem', letterSpacing: '-0.02em' }}>
            From discovery to <span className="grad-gold">hand-off in weeks,</span> not months.
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '2rem' }}>
          {STEPS.map((s) => (
            <div className="why-card" key={s.n} style={s.accent ? { borderColor: 'var(--gold)' } : undefined}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: s.color, marginBottom: '0.75rem' }}>{s.n}</div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>{s.title}</h3>
              <p style={{ fontSize: '0.9rem', color: '#aeb4bf', lineHeight: 1.7, fontWeight: 300 }}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
