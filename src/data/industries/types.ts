import type { IconName } from '../../components/Icon.astro';
import type { Tier } from '../pricing';
import type { RoiInputs } from '../../lib/roi';

/** Every business in an example is made up. Never use a real one. */
export interface Listing { name: string; stars: string; reviews: number }
export interface SearchExample {
  /** Short button label. */
  label: string;
  query: string;
  /** The three businesses ahead of the visitor, best first. */
  rivals: [number, number, number];
  /** The visitor's position in each state. */
  now: number;
  improved: 1 | 2 | 3;
}

export type ProblemArt =
  | { kind: 'reviews'; query: string; rivals: Listing[] }
  | { kind: 'grid' }
  | { kind: 'sitemap'; before: string[]; after: string[] }
  | { kind: 'channels'; now: [number, number, number, number]; later: [number, number, number, number] }
  | { kind: 'phone'; generic: string; specific: string; points: string[]; button: string }
  | { kind: 'report'; rows: [string, number, number][] };

export interface Problem {
  title: string;
  text: string;
  fix: string;
  /** Describes the illustration to screen readers. */
  alt: string;
  art: ProblemArt;
  link?: { label: string; href: string };
}

export interface Industry {
  /** Prefix for tracking events, for example "electrician". */
  id: string;
  slug: string;
  /** Sent with the form. */
  name: string;
  seo: { title: string; description: string; ogAlt: string; serviceName: string; audience: string };
  hero: { label: string; before: string; emphasis: string; after: string; text: string[]; cta: string; secondary: string; note: string; reassurance: string };
  example: { city: string; state: string; you: Listing; listings: Listing[]; searches: SearchExample[] };
  benefits: { title: string; text: string }[];
  problems: { title: string; text: string; items: Problem[]; end: string; cta: string };
  services: { title: string; text: string; items: { icon: IconName; name: string; text: string; search: string }[] };
  calculator: { title: string; text: string; cta: string; defaults: RoiInputs };
  deliverables: { title: string; text: string; items: { icon: IconName; name: string; list: string[] }[] };
  report: { title: string; text: string; months: number[]; leads: [string, number, number][]; coverage: [number, number, number]; keywords: [string, number, number][]; done: string[]; next: string[] };
  pricing: { label: string; title: string; text: string; audience: Record<Tier, string> };
  rebuild: { title: string; text: string; pages: string };
  process: { title: string; months: { title: string; list: string[] }[] };
  founder: { title: string; text: string[] };
  exclusivity: { title: string; text: string; cta: string };
  faq: { title: string; items: { q: string; a: string[] }[] };
  audit: { label: string; title: string; text: string; includes: string[]; businessLabel: string; jobsLabel: string; jobs: string[]; cta: string; success: string };
}
