/**
 * Add-on rules and totals. The server uses this to price a selection from its ID
 * and the pricing pages use it for live estimates, so both follow the same rules.
 */
import type { AddOn } from '../data/addons';

export type Selected = Map<string, number>;

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Why an add-on can't be combined with the current selection. Empty when it can. */
export function blocked(addon: AddOn, hasPlan: boolean, selected: Selected, all: AddOn[]): string {
  const retainer = all.find((a) => a.id === 'rebuild-retainer');
  if (addon.id === 'rebuild' && hasPlan && retainer) return `With a monthly plan this is ${usd(retainer.price)}. Use the row below.`;
  if (addon.rule === 'needs-plan' && !hasPlan) return 'Only available with a monthly plan.';
  if (addon.rule === 'in-plan' && hasPlan) return 'Already included in your plan.';
  if (addon.id === 'profile' && selected.has('location')) return 'Profile management is included with each additional location.';
  if (addon.id === 'rebuild-page' && !selected.has('rebuild') && !selected.has('rebuild-retainer')) return 'Add a website rebuild first.';
  return '';
}

/** Moves a rebuild to the right price, then drops anything that would be charged twice. */
export function settle(all: AddOn[], hasPlan: boolean, selected: Selected): { selected: Selected; dropped: AddOn[] } {
  const next: Selected = new Map(selected);
  const [wrong, right] = hasPlan ? ['rebuild', 'rebuild-retainer'] : ['rebuild-retainer', 'rebuild'];
  if (next.delete(wrong)) next.set(right, 1);
  const dropped = all.filter((a) => next.has(a.id) && blocked(a, hasPlan, next, all));
  dropped.forEach((a) => next.delete(a.id));
  return { selected: next, dropped };
}

export interface Totals { monthly: number; oneTime: number; monthlyFrom: boolean; oneTimeFrom: boolean }

export function total(all: AddOn[], planPrice: number, selected: Selected): Totals {
  const sum: Totals = { monthly: planPrice, oneTime: 0, monthlyFrom: false, oneTimeFrom: false };
  for (const addon of all) {
    const quantity = selected.get(addon.id);
    if (!quantity) continue;
    const key = addon.kind === 'monthly' ? 'monthly' : 'oneTime';
    sum[key] += addon.price * quantity;
    if (addon.from) sum[`${key}From`] = true;
  }
  return sum;
}

export const clamp = (value: unknown, max = 1) => Math.min(max, Math.max(1, Math.floor(Number(value)) || 1));

export const amount = (n: number, from: boolean) => `${from ? 'From ' : ''}${usd(n)}`;

/** The query string used by the pricing pages and the form: addon=profile&qty-profile=2 */
export function toParams(selected: Selected): URLSearchParams {
  const params = new URLSearchParams();
  for (const [id, quantity] of selected) {
    params.append('addon', id);
    if (quantity > 1) params.set(`qty-${id}`, String(quantity));
  }
  return params;
}
export function fromParams(params: URLSearchParams, all: AddOn[]): Selected {
  const ids = params.getAll('addon');
  return new Map(all.filter((a) => ids.includes(a.id)).map((a) => [a.id, clamp(params.get(`qty-${a.id}`), a.max)]));
}
