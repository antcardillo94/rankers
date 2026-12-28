export interface Offer {
  id: 'local' | 'growth';
  name: string;
  price: number;
  audience: string;
  /** Three or four lines for short pages. */
  highlights: string[];
  scope: string[];
  /** Scope lines that only apply to one kind of client. */
  extras?: { local?: string; saas?: string };
}

export const localOffer: Offer = {
  id: 'local',
  name: 'Local SEO',
  price: 1200,
  audience: 'One-location service businesses',
  highlights: [
    'Google Business Profile management',
    'Two new or rewritten pages a month',
    'Review replies and a review request system',
    'Monthly report on calls, forms and direction requests',
  ],
  scope: [
    'Google Business Profile management: categories, services, photos and a weekly post',
    'Review replies and a review request system',
    'Two new or rewritten pages a month',
    'Citation cleanup',
    'One or two local links a month',
    'AI search check every quarter',
    'Monthly report on calls, forms and direction requests',
  ],
};

export const growthOffer: Offer = {
  id: 'growth',
  name: 'Growth SEO',
  price: 2000,
  audience: 'SaaS, B2B, regional and multi-location companies',
  highlights: [
    'SEO strategy and technical fixes',
    'Four new or rewritten pages a month',
    'Three or four links or mentions a month',
    'Monthly strategy call',
  ],
  scope: [
    'SEO strategy and technical fixes',
    'Four new or rewritten pages a month',
    'Three or four links or mentions a month',
    'Monthly AI search tracking',
    'Conversion tracking and a monthly report',
    'Monthly strategy call',
  ],
  extras: {
    local: 'Multi-location: Profile management and review requests for up to three locations',
    saas: 'SaaS: Comparison, alternatives and product pages, with demo and signup tracking',
  },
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
    local: 'Urgent fixes in the first 10 days, then your most important pages',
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
    label: 'Promises',
    local: '30-day money back, and more leads or I work free',
    growth: '30-day money back',
  },
];

export interface Promise_ {
  id: 'refund' | 'leads';
  name: string;
  text: string;
  /** One line for short pages. */
  short: string;
  conditions: string[];
}

export const refundPromise: Promise_ = {
  id: 'refund',
  name: '30-day money back',
  text: "If you’re not happy in the first 30 days, ask and I’ll refund your full first month.",
  short: 'Website rebuild fees are separate and not included.',
  conditions: ['Website rebuild fees are separate and not included.'],
};

export const leadsPromise: Promise_ = {
  id: 'leads',
  name: 'More leads or I work free (Local SEO only)',
  text: "If tracked calls and form leads aren’t above your starting baseline by day 120, I work free until they are, for up to two months.",
  short:
    'Your baseline is your average monthly tracked calls and forms over the previous 90 days. I also need access and page approvals on time.',
  conditions: [
    'Your baseline is your average monthly tracked calls and forms over the previous 90 days. If nothing was tracked, I use the first 30 days.',
    'Seasonal businesses are compared with the same months last year when records exist.',
    'I need website and profile access within seven days, and page approvals within five business days.',
    "Profile suspensions you cause, moves, name changes and paused service aren’t covered.",
  ],
};

export const profileNote =
  'Google Business Profile itself is free. My fee covers managing it for you.';

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
