import { site } from './site';

export interface Offer {
  id: 'local' | 'growth';
  name: string;
  price: number;
  audience: string;
  scope: string[];
  cta: { label: string; href: string };
}

export const localOffer: Offer = {
  id: 'local',
  name: 'Local SEO',
  price: 1200,
  audience: 'For single-location service businesses.',
  scope: [
    'Google Business Profile management',
    'Two new or rewritten pages monthly',
    'Citation cleanup',
    'One or two relevant local links monthly',
    'Review request system',
    'Quarterly AI search visibility checks',
    'Monthly performance reporting',
  ],
  cta: { label: 'Get a free local SEO review', href: '/free-seo-review/' },
};

export const growthOffer: Offer = {
  id: 'growth',
  name: 'Growth SEO',
  price: 2000,
  audience: 'For SaaS, B2B, regional and multi-location businesses.',
  scope: [
    'SEO strategy and technical optimization',
    'Four new or rewritten pages monthly',
    'Three or four relevant links or mentions monthly',
    'Monthly AI search visibility tracking',
    'Conversion tracking and reporting',
    'Monthly strategy call',
    'Up to three business profiles where applicable',
  ],
  cta: { label: 'Discuss growth SEO', href: site.booking },
};

export const offers = [localOffer, growthOffer];

export const term = 'Six months, then month to month';

export const rebuild = {
  name: 'Website rebuild',
  price: 3000,
  retainerPrice: 1500,
  scope: 'Up to eight pages and one round of changes',
  payment: 'Half up front, half at launch',
};

/** Rows for the comparison table on /pricing/. */
export const comparison: { label: string; local: string; growth: string }[] = [
  {
    label: 'Best for',
    local: 'One-location service businesses',
    growth: 'SaaS, B2B, regional and multi-location companies',
  },
  {
    label: 'Strategy and fixes',
    local: 'Urgent fixes in month one, then your most important pages',
    growth: 'SEO strategy and technical fixes, with a monthly strategy call',
  },
  {
    label: 'New or rewritten pages',
    local: 'Two a month',
    growth:
      'Four a month. For SaaS, they include comparison, alternatives and product pages.',
  },
  {
    label: 'Google Business Profile',
    local: 'Categories, services, photos and a weekly post',
    growth: 'Management for up to three locations if you have more than one',
  },
  {
    label: 'Reviews',
    local: 'Replies and a review request system',
    growth: 'Review requests for up to three locations if you have more than one',
  },
  {
    label: 'Links',
    local: 'One or two local links a month, plus citation cleanup',
    growth: 'Three or four links or mentions a month',
  },
  { label: 'AI search', local: 'Check every quarter', growth: 'Tracking every month' },
  {
    label: 'Reporting',
    local: 'Monthly report on calls, forms and direction requests',
    growth: 'Conversion tracking and a monthly report. For SaaS, it covers demos and signups.',
  },
  { label: 'Term', local: term, growth: term },
  {
    label: 'Guarantees',
    local: '30-day money-back guarantee and the local performance guarantee',
    growth: '30-day money-back guarantee',
  },
];

export interface Guarantee {
  name: string;
  text: string;
  conditions: { title: string; text: string }[];
}

export const refundGuarantee: Guarantee = {
  name: '30-day money-back guarantee',
  text: 'If you’re unhappy during your first 30 days, request a full refund of your first month’s SEO fee.',
  conditions: [
    { title: 'What’s excluded', text: 'Website rebuild fees are separate and excluded.' },
  ],
};

export const leadsGuarantee: Guarantee = {
  name: 'Local SEO performance guarantee',
  text: 'If tracked calls and form leads aren’t above your starting baseline by day 120, I work without a management fee for up to two additional months.',
  conditions: [
    { title: 'How the baseline works', text: 'It’s your average monthly tracked calls and forms over the previous 90 days. If nothing was tracked, I use the first 30 days.' },
    { title: 'Seasonal businesses', text: 'You’re compared with the same months last year when records exist.' },
    { title: 'What I need from you', text: 'Website and profile access within seven days, and page approvals within five business days.' },
    { title: 'What isn’t covered', text: 'Profile suspensions you cause, moves, name changes and paused service.' },
  ],
};

export const profileNote =
  'Google Business Profile itself is free. My fee covers managing it for you.';

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
