/**
 * The single source for plans, prices and deliverables.
 * Change a number here and the cards, tables, FAQs, form and schema all follow.
 */
export type ServiceId = 'local' | 'saas';
export type Tier = 'starter' | 'growth' | 'scale';
export type Cadence = 'Weekly' | 'Biweekly' | 'Monthly' | 'Quarterly';

interface PlanBase {
  id: `${ServiceId}-${Tier}`;
  tier: Tier;
  name: string;
  /** USD per month. */
  price: number;
  recommended: boolean;
  audience: string;
  description: string;
  newPages: number;
  refreshes: number;
  /** A monthly target. Editorial placements are never guaranteed. */
  backlinks: number;
  /** Set up once during onboarding. Never describe this as monthly. */
  citations: number;
  competitors: number;
  calls: Cadence;
  callMinutes?: number;
  support: string;
}
export interface LocalPlan extends PlanBase {
  service: 'local';
  locations: number;
  areas: number;
  maps: Cadence;
  aiChecks: Cadence;
  conversion: string;
  digitalPr: boolean;
}
export interface SaasPlan extends PlanBase {
  service: 'saas';
  technical: Cadence;
  prompts: number;
  gapAnalysis: Cadence;
  interviews: number;
  digitalPr: string;
  conversion: string;
  collaboration: string | false;
  /** Forecasting, developer tickets, attribution and executive reports. */
  leadership: boolean;
}
export type Plan = LocalPlan | SaasPlan;

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
/** 3 becomes "Three". Larger numbers stay as digits. */
export const word = (n: number) => words[n] ?? String(n);
export const low = (n: number) => word(n).toLowerCase();
const s = (n: number, one: string, many = `${one}s`) => (n === 1 ? one : many);

export const commitmentMonths = 6;

export const localPlans: LocalPlan[] = [
  {
    id: 'local-starter', service: 'local', tier: 'starter', name: 'Starter', price: 1000, recommended: false,
    audience: 'Established local businesses looking to improve visibility in their immediate service area.',
    description: 'Build a stronger local search presence and generate more inquiries from nearby customers.',
    locations: 1, areas: 3, newPages: 1, refreshes: 2, backlinks: 1, citations: 20, competitors: 3,
    maps: 'Monthly', aiChecks: 'Quarterly', conversion: 'Basic', digitalPr: false,
    calls: 'Quarterly', support: 'Email',
  },
  {
    id: 'local-growth', service: 'local', tier: 'growth', name: 'Growth', price: 1500, recommended: true,
    audience: 'Established service businesses looking to attract more customers across several towns and competitive service areas.',
    description: 'Expand your local visibility, compete for higher-value jobs, and generate more qualified leads across your service area.',
    locations: 1, areas: 6, newPages: 2, refreshes: 4, backlinks: 2, citations: 40, competitors: 5,
    maps: 'Biweekly', aiChecks: 'Monthly', conversion: 'Ongoing', digitalPr: false,
    calls: 'Monthly', callMinutes: 30, support: 'Email',
  },
  {
    id: 'local-scale', service: 'local', tier: 'scale', name: 'Scale', price: 2000, recommended: false,
    audience: 'Competitive local businesses and multi-location companies expanding their geographic reach.',
    description: 'Strengthen your presence across multiple locations and service areas with greater content production, authority building, and ongoing optimization.',
    locations: 3, areas: 12, newPages: 4, refreshes: 6, backlinks: 3, citations: 60, competitors: 8,
    maps: 'Weekly', aiChecks: 'Monthly', conversion: 'Advanced', digitalPr: true,
    calls: 'Biweekly', callMinutes: 30, support: 'Priority email',
  },
];

export const saasPlans: SaasPlan[] = [
  {
    id: 'saas-starter', service: 'saas', tier: 'starter', name: 'Starter', price: 2000, recommended: false,
    audience: 'Early-stage and established SaaS companies that need a consistent SEO program without hiring internally.',
    description: 'Establish your SEO strategy, improve your technical foundation, and consistently publish content that reaches potential buyers.',
    newPages: 2, refreshes: 1, backlinks: 2, citations: 10, competitors: 3,
    technical: 'Monthly', prompts: 10, gapAnalysis: 'Quarterly', interviews: 0,
    digitalPr: 'Basic outreach', conversion: 'Recommendations', collaboration: false, leadership: false,
    calls: 'Monthly', callMinutes: 45, support: 'Email',
  },
  {
    id: 'saas-growth', service: 'saas', tier: 'growth', name: 'Growth', price: 4000, recommended: true,
    audience: 'SaaS companies with product-market fit looking to accelerate organic customer acquisition.',
    description: 'Expand your commercial search presence with more content, stronger authority, competitor-focused pages, and ongoing technical optimization.',
    newPages: 4, refreshes: 3, backlinks: 4, citations: 20, competitors: 5,
    technical: 'Biweekly', prompts: 25, gapAnalysis: 'Monthly', interviews: 1,
    digitalPr: 'Active outreach', conversion: 'Monthly', collaboration: 'As needed', leadership: false,
    calls: 'Biweekly', callMinutes: 30, support: 'Slack or email',
  },
  {
    id: 'saas-scale', service: 'saas', tier: 'scale', name: 'Scale', price: 6000, recommended: false,
    audience: 'Established SaaS companies that need experienced SEO leadership and a higher volume of execution.',
    description: 'Get a dedicated SEO partner responsible for strategy, content production, technical priorities, authority building, and organic acquisition performance.',
    newPages: 6, refreshes: 5, backlinks: 6, citations: 30, competitors: 10,
    technical: 'Weekly', prompts: 50, gapAnalysis: 'Monthly', interviews: 2,
    digitalPr: 'Dedicated campaigns', conversion: 'Biweekly', collaboration: 'Included', leadership: true,
    calls: 'Weekly', callMinutes: 30, support: 'Priority Slack',
  },
];

export const plans: Plan[] = [...localPlans, ...saasPlans];
export const plansFor = (service: ServiceId): Plan[] => (service === 'local' ? localPlans : saasPlans);
export const findPlan = (id: string | null | undefined) => plans.find((p) => p.id === id);
export const isService = (v: unknown): v is ServiceId => v === 'local' || v === 'saas';
export const planHref = (plan: Plan) => `/free-seo-review/?plan=${plan.id}`;

const links = (p: Plan) => `${p.backlinks} relevant ${s(p.backlinks, 'backlink')} per month, targeted`;

/** The short list on each pricing card. */
export function highlights(p: Plan): string[] {
  if (p.service === 'local') {
    const start = [
      p.locations === 1 ? '1 business location' : `Up to ${p.locations} business locations`,
      `${p.areas} priority service areas`,
      `${p.newPages} new or rewritten ${s(p.newPages, 'page')} per month`,
      `${p.refreshes} existing page optimizations per month`,
      links(p),
      `Up to ${p.citations} initial citations`,
    ];
    const maps = `${p.maps} Google Maps tracking`;
    return {
      starter: [...start, 'Google Business Profile management', 'Review request automation', maps, 'Monthly lead reporting'],
      growth: [...start, 'Google Business Profile management', maps, `${p.aiChecks} AI search monitoring`, `${p.calls} strategy call`],
      scale: [...start, 'Multi-location profile management', maps, 'Local digital PR outreach', `${p.calls} strategy calls`],
    }[p.tier];
  }
  const start = [
    `${p.newPages} new content pieces per month`,
    `${p.refreshes} ${p.tier === 'starter' ? 'existing content' : 'content'} ${s(p.refreshes, 'refresh', 'refreshes')} per month`,
    links(p),
    `Up to ${p.citations} initial industry profiles and citations`,
  ];
  const prompts = `${p.prompts} AI search prompts tracked`;
  return {
    starter: [...start, 'SEO strategy and keyword research', 'Technical SEO monitoring', 'Content publishing', prompts, 'Monthly performance reporting', `${p.calls} strategy call`],
    growth: [...start, 'Commercial and competitor content', `${p.technical} technical SEO monitoring`, prompts, 'Active digital PR outreach', `${p.calls} strategy calls`, 'Direct Slack support'],
    scale: [...start, 'Dedicated digital PR campaigns', `${p.technical} technical SEO monitoring`, prompts, 'Quarterly original research campaign', `${p.calls} strategy calls`, 'Priority Slack support'],
  }[p.tier];
}

/** The card list plus the calls and reporting, for landing pages that stand on their own. */
export function landingHighlights(p: LocalPlan): string[] {
  const calls = `${p.calls} strategy ${p.calls === 'Biweekly' ? 'calls' : 'call'}`;
  const extra = { starter: [calls], growth: ['Monthly competitor analysis'], scale: ['Location-specific reporting'] }[p.tier];
  const list = highlights(p);
  return p.tier === 'starter' ? [...list, ...extra] : [...list.slice(0, -1), ...extra, calls];
}

/** The main differences, for the short previews on the service pages. */
export function differences(p: Plan): string[] {
  const calls = `${p.calls} strategy ${p.calls === 'Monthly' || p.calls === 'Quarterly' ? 'call' : 'calls'}`;
  if (p.service === 'local') {
    return [
      ...highlights(p).slice(0, 3),
      links(p),
      p.locations > 1 ? 'Monthly report for each location' : 'Monthly lead report',
      `${calls} and ${p.support.toLowerCase()} support`,
    ];
  }
  return [...highlights(p).slice(0, 3), `${p.technical} technical SEO monitoring`, calls];
}

/** The complete list. Growth and Scale replace the smaller plan's quantities rather than adding to them. */
export function deliverables(p: Plan): string[] {
  const calls = `${p.calls}${p.callMinutes ? ` ${p.callMinutes}-minute` : ''} strategy ${['Weekly', 'Biweekly'].includes(p.calls) ? 'calls' : 'call'}`;
  const target = `Monthly link building targeting ${low(p.backlinks)} relevant ${s(p.backlinks, 'backlink')}`;
  const rivals = `Monitoring of ${low(p.competitors)} competitors`;
  if (p.service === 'local') {
    const pages = `${word(p.newPages)} new or rewritten${p.tier === 'scale' ? '' : ' service or location'} ${s(p.newPages, 'page')} per month`;
    const refreshes = `${word(p.refreshes)} existing page optimizations per month`;
    const citations = `Up to ${p.citations} relevant initial citation submissions or corrections`;
    const maps = `${p.maps} Google Maps grid tracking`;
    return {
      starter: [
        'Initial local SEO audit', 'Personalized local SEO strategy', 'Keyword research', 'Competitor research',
        `${word(p.locations)} eligible Google Business Profile`, `${word(p.areas)} priority towns or service areas`,
        'Google Business Profile category optimization', 'Service and business information optimization',
        'Four Google Business Profile posts per month', 'Google Business Profile photo management',
        'Review response management', 'Review request automation setup',
        pages, refreshes, target, citations,
        'Ongoing citation monitoring and maintenance', 'Business information consistency checks',
        'Routine technical SEO monitoring and fixes', 'Local structured data implementation where appropriate',
        'Internal linking improvements', maps, rivals, `${p.aiChecks} AI search visibility review`,
        'Basic conversion optimization', 'Call and contact form tracking', 'Monthly performance reporting', calls, 'Email support',
      ],
      growth: [
        `${word(p.areas)} priority towns or service areas`, pages, refreshes, target, citations,
        'Expanded local keyword targeting', maps, rivals, 'Monthly competitor analysis',
        `${p.aiChecks} AI search visibility monitoring`, 'Ongoing conversion optimization', 'Expanded internal linking',
        calls, 'Monthly lead and performance reporting', 'Email support',
      ],
      scale: [
        `Management of up to ${low(p.locations)} eligible Google Business Profiles`, `${word(p.areas)} priority towns or service areas`,
        'Four Google Business Profile posts per location per month', pages, refreshes, target, citations, maps,
        'Individual location performance reporting', rivals, 'Local partnership outreach', 'Local digital PR outreach',
        'Advanced conversion optimization', 'AI search visibility and brand mention monitoring', calls, 'Priority email support',
      ],
    }[p.tier];
  }
  const profiles = `Up to ${p.citations} relevant initial ${p.tier === 'starter' ? 'software directory or industry' : 'directory and industry'} profile submissions`;
  const technical = `${p.technical} technical SEO monitoring`;
  const prompts = `Monitoring of ${p.prompts} priority AI search prompts`;
  const refreshes = `${word(p.refreshes)} existing content ${s(p.refreshes, 'refresh', 'refreshes')} per month`;
  const interviews = `${word(p.interviews)} subject matter expert ${s(p.interviews, 'interview')} per month`;
  return {
    starter: [
      'Initial technical SEO audit', 'Initial content audit', 'Keyword research', 'Search intent analysis', 'Competitor analysis',
      'Prioritized SEO roadmap', 'Monthly content calendar',
      `${word(p.newPages)} researched, written, optimized and published content pieces per month`,
      refreshes, target, profiles, 'Ongoing industry citation and profile management', 'Internal linking improvements',
      technical, 'Routine technical SEO fixes', 'Commercial keyword targeting', 'Product page optimization',
      'Comparison and alternative page creation where relevant', prompts, rivals, `${p.gapAnalysis} content gap analysis`,
      'Basic digital PR outreach', 'Conversion optimization recommendations', 'Organic demo and signup tracking',
      'Monthly performance reporting', calls, 'Email support',
    ],
    growth: [
      `${word(p.newPages)} new content pieces per month`, refreshes, target, profiles, 'Dedicated commercial keyword strategy',
      'Competitor comparison and alternative page development', 'Product-led content development', `${p.gapAnalysis} content gap analysis`,
      interviews, technical, prompts, rivals, 'Active digital PR and third-party mention outreach', 'Monthly conversion improvements',
      'Expanded internal linking optimization', calls, 'Slack or email communication', 'Monthly organic acquisition reporting',
    ],
    scale: [
      `${word(p.newPages)} new content pieces per month`, refreshes, target, profiles, 'Quarterly SEO strategy and forecasting',
      'Dedicated authority-building campaigns', 'One original research or linkable asset campaign per quarter', interviews, technical,
      'Developer-ready technical SEO tickets', 'Expanded competitor and market analysis', prompts, rivals, 'Biweekly conversion optimization',
      'Organic signup and demo attribution', 'Pipeline attribution analysis where tracking permits', calls, 'Priority Slack communication',
      'Collaboration with internal marketing and development teams', 'Monthly executive performance reporting',
    ],
  }[p.tier];
}

/** true shows a checkmark and false a neutral dash. */
export type Cell = string | boolean;
export interface ComparisonGroup { name: string; rows: { label: string; cells: Cell[] }[] }

const table = <P extends Plan>(items: P[], groups: [string, [string, Cell | ((p: P) => Cell)][]][]): ComparisonGroup[] =>
  groups.map(([name, rows]) => ({
    name,
    rows: rows.map(([label, value]) => ({ label, cells: items.map((p) => (typeof value === 'function' ? value(p) : value)) })),
  }));

const commitment = `${commitmentMonths} months`;

export const comparison: Record<ServiceId, ComparisonGroup[]> = {
  local: table(localPlans, [
    ['Plan details', [
      ['Monthly investment', (p) => usd(p.price)],
      ['Business locations', (p) => (p.locations === 1 ? '1' : `Up to ${p.locations}`)],
      ['Priority service areas', (p) => String(p.areas)],
      ['Initial commitment', commitment],
    ]],
    ['Content and on-page SEO', [
      ['New or rewritten pages/month', (p) => String(p.newPages)],
      ['Existing page optimizations/month', (p) => String(p.refreshes)],
      ['Keyword research', true], ['Internal linking', true], ['Technical SEO', true], ['Local structured data', true],
    ]],
    ['Links and citations', [
      ['Monthly backlink target', (p) => String(p.backlinks)],
      ['Initial citations', (p) => `Up to ${p.citations}`],
      ['Citation monitoring', true], ['Citation corrections', true], ['Local outreach', true],
      ['Dedicated local digital PR', (p) => p.digitalPr],
    ]],
    ['Google Business Profile', [
      ['Profile management', true],
      ['Monthly posts', (p) => (p.locations > 1 ? '4 per location' : '4')],
      ['Review request automation', true], ['Review management', true],
      ['Maps grid tracking', (p) => p.maps],
    ]],
    ['Analysis and reporting', [
      ['Competitors monitored', (p) => String(p.competitors)],
      ['AI search monitoring', (p) => p.aiChecks],
      ['Conversion optimization', (p) => p.conversion],
      ['Call and form tracking', true], ['Monthly reporting', true],
      ['Location-specific reporting', (p) => p.locations > 1],
    ]],
    ['Communication', [
      ['Strategy calls', (p) => p.calls], ['Support', (p) => p.support], ['Direct access to Anthony', true],
    ]],
  ]),
  saas: table(saasPlans, [
    ['Plan details', [['Monthly investment', (p) => usd(p.price)], ['Initial commitment', commitment]]],
    ['Strategy', [
      ['SEO strategy and roadmap', true], ['Keyword research', true], ['Monthly content calendar', true],
      ['Competitors monitored', (p) => String(p.competitors)],
      ['Content gap analysis', (p) => p.gapAnalysis],
      ['Quarterly forecasting', (p) => p.leadership],
    ]],
    ['Content', [
      ['New content pieces/month', (p) => String(p.newPages)],
      ['Content refreshes/month', (p) => String(p.refreshes)],
      ['Commercial landing pages', true], ['Comparison pages', true], ['Alternative pages', true],
      ['Product-led content', true], ['Content publishing', true],
      ['Expert interviews/month', (p) => String(p.interviews)],
      ['Original research campaigns', (p) => (p.leadership ? 'Quarterly' : false)],
    ]],
    ['Links and authority', [
      ['Monthly backlink target', (p) => String(p.backlinks)],
      ['Initial citations', (p) => `Up to ${p.citations}`],
      ['Industry profile management', true],
      ['Digital PR', (p) => p.digitalPr],
    ]],
    ['Technical SEO', [
      ['Initial technical audit', true],
      ['Technical SEO monitoring', (p) => p.technical],
      ['Internal linking', true], ['Routine technical fixes', true],
      ['Developer-ready technical tickets', (p) => p.leadership],
    ]],
    ['AI search', [
      ['AI search optimization', true],
      ['Priority prompts tracked', (p) => String(p.prompts)],
      ['Brand mention monitoring', true],
    ]],
    ['Conversion and reporting', [
      ['Conversion optimization', (p) => p.conversion],
      ['Demo and signup tracking', true], ['Monthly reporting', true],
      ['Pipeline attribution analysis', (p) => (p.leadership ? 'Where available' : false)],
      ['Executive reporting', (p) => p.leadership],
    ]],
    ['Communication', [
      ['Strategy calls', (p) => p.calls], ['Support', (p) => p.support], ['Direct access to Anthony', true],
      ['Internal team collaboration', (p) => p.collaboration],
    ]],
  ]),
};

export interface Service {
  id: ServiceId;
  name: string;
  icon: 'pin' | 'software';
  blurb: string;
  includes: string[];
  path: string;
  pricingPath: string;
}
export const services: Record<ServiceId, Service> = {
  local: {
    id: 'local', name: 'Local SEO', icon: 'pin',
    blurb: 'For service businesses that want more calls, quote requests, appointments, and customers from the areas they serve.',
    includes: [
      'Google Business Profile management', 'Local keyword and competitor research', 'Service and location pages',
      'Local link building and citations', 'Review generation and management', 'AI search monitoring', 'Call and form tracking',
    ],
    path: '/local-seo/', pricingPath: '/local-seo/pricing/',
  },
  saas: {
    id: 'saas', name: 'SaaS SEO', icon: 'software',
    blurb: 'For software companies looking to generate qualified organic traffic, product signups, demos, and customers.',
    includes: [
      'SEO strategy and technical optimization', 'Product-led content creation', 'Comparison and alternative pages',
      'Link building and digital PR', 'AI search visibility', 'Demo and signup tracking',
    ],
    path: '/saas-seo/', pricingPath: '/saas-seo/pricing/',
  },
};
export const fromPrice = (service: ServiceId) => Math.min(...plansFor(service).map((p) => p.price));
export const planTitle = (p: Plan) => `${services[p.service].name} ${p.name}`;

export const included = [
  { icon: 'compass', name: 'SEO strategy', text: 'A prioritized plan built around your business, competitors, customers, and commercial opportunities.' },
  { icon: 'gear', name: 'Technical SEO', text: 'Monitoring and improvements to crawling, indexing, internal linking, website structure, and performance.' },
  { icon: 'page', name: 'Content creation', text: 'New and improved pages based on what your potential customers are searching for.' },
  { icon: 'link', name: 'Link building', text: 'Relevant outreach and authority-building opportunities across your industry.' },
  { icon: 'list', name: 'Citations and business profiles', text: 'Creation, optimization, and maintenance of relevant business listings and industry profiles.' },
  { icon: 'search', name: 'AI search visibility', text: 'Monitoring how your business appears in relevant AI-assisted searches and recommendations.' },
  { icon: 'phone', name: 'Conversion tracking', text: 'Measurement of calls, inquiries, signups, demos, and other relevant business outcomes.' },
  { icon: 'chart', name: 'Monthly reporting', text: 'A clear breakdown of completed work, performance, priorities, and next steps.' },
  { icon: 'chat', name: 'Direct access to Anthony', text: 'You’ll communicate directly with the person responsible for your strategy and execution.' },
] as const;

export const ownership = 'Your website, accounts, content, and reporting data remain yours if you decide to stop working with me.';

export const linkBuilding: Record<ServiceId, { name: string; items: string[] }[]> = {
  local: [
    { name: 'Link building may include', items: ['Local business associations', 'Chambers of commerce', 'Trade associations', 'Supplier and manufacturer relationships', 'Local publications', 'Community organizations', 'Relevant resource pages', 'Local digital PR', 'Unlinked brand mentions'] },
    { name: 'Citations may include', items: ['Apple Business Connect', 'Bing Places', 'Yelp', 'Relevant trade directories', 'Local business directories', 'Regional business directories', 'Chamber directories', 'Existing listing corrections'] },
  ],
  saas: [
    { name: 'Link building may include', items: ['Industry publications', 'Software comparison websites', 'Integration partnerships', 'Expert commentary', 'Editorial coverage', 'Relevant resource pages', 'Podcast appearances', 'Digital PR', 'Original research', 'Unlinked brand mentions'] },
    { name: 'Industry profiles may include', items: ['G2', 'Capterra', 'GetApp', 'Product Hunt', 'AlternativeTo', 'Crunchbase', 'Relevant software marketplaces', 'Integration directories', 'Industry-specific directories'] },
  ],
};

export const profileNote = 'Google Business Profile itself is free. My fee covers managing it for you.';
