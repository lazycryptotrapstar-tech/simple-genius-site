// FAQ copy. The FAQ section and the FAQPage JSON-LD both read from this list,
// so the structured data always matches what the page shows.
import { PACKAGES, CARE_PLAN, displayPrice, byId } from './packages';

const blueprint = byId('blueprint');
const launch = byId('launch');
const custom = byId('custom');

const priceLine = [...PACKAGES, CARE_PLAN]
  .map((p) => `${p.name} ${displayPrice(p)}`)
  .join(', ');

export const FAQ = [
  {
    q: 'Who owns the code and the data?',
    a: 'You do. Your system runs in accounts set up in your name, and the code, documentation, and logins are handed over. If we stop working together, it keeps running without us.',
  },
  {
    q: 'What does it cost to run each month?',
    a: `We estimate that hosting and AI usage come to tens of dollars a month for a typical small business. Busy phone lines and heavy AI use cost more, so we estimate yours during the ${blueprint.name}, before you commit to a build. The care plan is optional and separate.`,
  },
  {
    q: 'What if Dee is unavailable?',
    a: 'Everything is in your name and written down: the code, the accounts, and how the pieces fit together. Another developer can pick it up without starting over.',
  },
  {
    q: 'Do I need to change the tools I use?',
    a: 'Usually not. We build around what you already run, such as Google Sheets, your calendar, your email, or your CRM. If a tool can’t connect, you hear it in the Blueprint, before you pay for a build.',
  },
  {
    q: 'How fast can it be live?',
    a: `A ${blueprint.name} takes ${blueprint.timeline}. A ${launch.name} goes live in ${launch.timeline}. A ${custom.name} ships in phases over ${custom.timeline}, so part of it is working well before the end.`,
  },
  {
    q: 'What does it cost?',
    a: `${priceLine}. Every build gets a fixed price before work starts, and the ${blueprint.name} fee is credited to your build if it starts within 30 days.`,
    link: { href: '#packages', label: 'See the packages.' },
  },
];
