import type { ServiceId } from './pricing';

export interface AddOn {
  id: string;
  services: ServiceId[];
  name: string;
  /** USD. */
  price: number;
  kind: 'monthly' | 'unit' | 'project';
  /** Shown after the price of per-unit work. */
  unit?: string;
  /** A starting price, so any total that includes it is an estimate. */
  from?: true;
  /** Highest quantity. Projects without one are a single checkbox. */
  max?: number;
  /** needs-plan: only sold with a monthly plan. in-plan: monthly plans already cover it. */
  rule?: 'needs-plan' | 'in-plan';
}

const local: ServiceId[] = ['local'];
const saas: ServiceId[] = ['saas'];
const both: ServiceId[] = ['local', 'saas'];

export const addons: AddOn[] = [
  { id: 'location', services: local, name: 'Additional business location', price: 500, kind: 'monthly', from: true, max: 10, rule: 'needs-plan' },
  { id: 'profile', services: local, name: 'Additional Google Business Profile management', price: 300, kind: 'monthly', max: 10, rule: 'needs-plan' },
  { id: 'local-page', services: local, name: 'Additional service or location page', price: 200, kind: 'unit', unit: 'each', max: 20 },
  { id: 'article', services: saas, name: 'Additional SaaS article', price: 450, kind: 'unit', unit: 'each', max: 20 },
  { id: 'commercial-page', services: saas, name: 'Additional commercial or comparison page', price: 600, kind: 'unit', unit: 'each', max: 20 },
  { id: 'refresh', services: saas, name: 'Additional content refresh', price: 200, kind: 'unit', unit: 'each', max: 20 },
  { id: 'digital-pr', services: saas, name: 'Expanded digital PR campaign', price: 1000, kind: 'project', from: true },
  { id: 'profile-setup', services: local, name: 'Google Business Profile optimization', price: 500, kind: 'project', rule: 'in-plan' },
  { id: 'tracking', services: both, name: 'Analytics and conversion tracking setup', price: 500, kind: 'project', rule: 'in-plan' },
  { id: 'audit', services: both, name: 'Standalone technical SEO audit', price: 1000, kind: 'project', rule: 'in-plan' },
  { id: 'strategy', services: saas, name: 'Standalone SaaS SEO strategy', price: 1500, kind: 'project', rule: 'in-plan' },
  { id: 'rebuild', services: both, name: 'Website rebuild', price: 3000, kind: 'project' },
  { id: 'rebuild-retainer', services: both, name: 'Website rebuild with six-month retainer', price: 1500, kind: 'project', rule: 'needs-plan' },
  { id: 'rebuild-page', services: both, name: 'Additional website rebuild page', price: 200, kind: 'unit', unit: 'each', max: 20 },
];
export const addonsFor = (service: ServiceId) => addons.filter((a) => a.services.includes(service));

const price = (id: string) => addons.find((a) => a.id === id)!.price;
export const rebuild = {
  price: price('rebuild'),
  retainerPrice: price('rebuild-retainer'),
  pagePrice: price('rebuild-page'),
  included: ['Up to eight pages', 'Mobile-responsive design', 'SEO-friendly website structure', 'On-page SEO implementation', 'One revision round'],
  payment: '50% upfront and 50% at launch.',
};
