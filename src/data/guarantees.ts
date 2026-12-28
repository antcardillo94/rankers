import type { ServiceId } from './pricing';

export interface Guarantee {
  services: ServiceId[];
  icon: 'refund' | 'shield';
  name: string;
  text: string;
  conditions: { title: string; text: string }[];
}

export const guarantees: Guarantee[] = [
  {
    services: ['local', 'saas'],
    icon: 'refund',
    name: '30-day money-back guarantee',
    text: 'If you’re unhappy during your first 30 days, ask for a full refund of your first month’s SEO fee.',
    conditions: [{ title: 'Exclusions', text: 'Website rebuild fees are separate and excluded.' }],
  },
  {
    services: ['local'],
    icon: 'shield',
    name: 'More local leads or I work for free',
    text: 'If tracked calls and form leads aren’t above your starting baseline by day 120, I’ll continue working without a management fee for up to two additional months.',
    conditions: [
      { title: 'Starting baseline', text: 'The average monthly tracked calls and form leads during the previous 90 days. Where previous tracking does not exist, the first 30 days establish the baseline.' },
      { title: 'Seasonal businesses', text: 'Comparable prior-year months are used where reliable records are available.' },
      { title: 'Client responsibilities', text: 'Website and profile access must be provided within seven days. Page approvals must be provided within five business days.' },
      { title: 'Exclusions', text: 'Client-caused profile suspensions, business moves, name changes, and service pauses are excluded.' },
    ],
  },
];
export const guaranteesFor = (service?: ServiceId) => guarantees.filter((g) => !service || g.services.includes(service));

export const terms = [
  'Six-month initial commitment',
  'Month-to-month service after that',
  'You own your website, content and accounts',
  'You communicate directly with Anthony',
];
export const noPromise = 'I don’t guarantee search engine rankings. Nobody honestly can.';
