// DRAFT PRICES — Dee decides before merge.
//
// Every offer on the site reads from this file: the Packages section, the FAQ,
// the proof stat, and the JSON-LD `makesOffer` block that scripts/prerender.mjs
// injects into dist/index.html. Change a price or a timeline here and every
// on-page mention follows.
//
// ONE EXCEPTION: the Genius system prompt runs server-side and cannot import
// from src/. Its copy of these numbers lives in
// functions/_lib/geniusPrompt.js, section "Published packages". Update it in
// the same commit whenever you edit a price or a timeline here.

/**
 * The build ladder, in the order a buyer climbs it.
 *  price     — number in USD (used by JSON-LD); priceLabel is what the page shows
 *  from      — true renders "from" before the price
 *  timeline  — short, human
 *  forWho    — one sentence, second person
 *  ships     — what the buyer walks away with
 *  note      — optional one-line term under the list
 */
export const PACKAGES = [
  {
    id: 'blueprint',
    name: 'Blueprint',
    tagline: 'Paid discovery',
    price: 2500,
    from: false,
    priceLabel: '$2,500',
    timeline: '1 week',
    forWho: 'You know something is costing you time or customers and want to see the fix before you commit to a build.',
    ships: [
      'A working prototype on your real workflow',
      'A plan for what to build first, and what to skip',
      'A fixed price for the build',
    ],
    note: 'Fully credited to your build if it starts within 30 days.',
    startHere: true,
  },
  {
    id: 'launch',
    name: 'Launch',
    tagline: 'One proven product, set up for you',
    price: 9500,
    from: true,
    priceLabel: '$9,500',
    timeline: '2–4 weeks',
    forWho: 'One job needs handling now: the phone, new-customer intake, or quotes.',
    ships: [
      'An AI receptionist, an intake agent, or a quoting tool',
      'Set up with your services, prices, and hours',
      'Training for your staff and a written guide',
    ],
    note: null,
  },
  {
    id: 'custom',
    name: 'Custom Build',
    tagline: 'A system built around how you run',
    price: 18000,
    from: true,
    priceLabel: '$18,000',
    timeline: '4–10 weeks',
    forWho: 'Your operation doesn’t fit a template: several locations, a custom CRM, or a workflow no product covers.',
    ships: [
      'A system designed around your process and your data',
      'Delivered in phases, each one live before the next begins',
      'Code, documentation, and accounts handed over',
    ],
    note: null,
  },
];

export const CARE_PLAN = {
  id: 'care',
  name: 'Care plan',
  tagline: 'After launch',
  price: 750,
  from: true,
  priceLabel: '$750',
  unit: '/mo',
  timeline: 'Monthly',
  forWho: 'Keeps your system running and improving after launch.',
  ships: ['Hosting and monitoring', 'Fixes', 'Small changes as your business changes'],
  note: 'Optional. You own the system either way.',
};

/** Risk-reversal terms shown under the packages. Keep to what Dee will sign. */
export const TERMS = [
  'Fixed price, agreed before we build.',
  'Paid in milestones, never all up front.',
  'At hand-off, your code, data, and accounts move into your name.',
];

/** "from $9,500" / "$2,500" / "from $750/mo" */
export const displayPrice = (p) => `${p.from ? 'from ' : ''}${p.priceLabel}${p.unit || ''}`;

export const byId = (id) => [...PACKAGES, CARE_PLAN].find((p) => p.id === id);
