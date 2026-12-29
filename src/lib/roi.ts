/** The calculator's arithmetic. The page and the browser both use it, so the first numbers shown match the live ones. */
export interface RoiInputs {
  /** USD per job. */
  revenue: number;
  /** Percent. */
  margin: number;
  /** USD per month. */
  investment: number;
  /** Percent. */
  closeRate: number;
  jobs: number;
}
export type RoiField = 'revenue' | 'margin' | 'closeRate' | 'jobs';

export const limits: Record<RoiField, { min: number; max: number; message: string }> = {
  revenue: { min: 1, max: 1_000_000, message: 'Enter an amount between $1 and $1,000,000.' },
  margin: { min: 1, max: 100, message: 'Enter a percentage between 1 and 100.' },
  closeRate: { min: 1, max: 100, message: 'Enter a percentage between 1 and 100.' },
  jobs: { min: 0, max: 1000, message: 'Enter a whole number between 0 and 1,000.' },
};

/** Returns undefined for anything the maths can't use. A blank job count means zero because it's optional. */
export function read(field: RoiField, raw: string): number | undefined {
  const text = raw.replace(/[$,%\s]/g, '');
  if (!text) return field === 'jobs' ? 0 : undefined;
  const value = Number(text);
  const { min, max } = limits[field];
  if (!Number.isFinite(value) || value < min || value > max) return undefined;
  return field === 'jobs' && !Number.isInteger(value) ? undefined : value;
}

/** Rounds up, but ignores floating point dust such as 10.000000000000002. */
const up = (n: number) => Math.ceil(n - 1e-9);

export function roi({ revenue, margin, investment, closeRate, jobs }: RoiInputs) {
  const perJob = (revenue * margin) / 100;
  const breakEven = up(investment / perJob);
  const net = jobs * perJob - investment;
  return {
    perJob,
    breakEven,
    inquiries: up((breakEven * 100) / closeRate),
    extraRevenue: jobs * revenue,
    net,
    returned: (net / investment) * 100,
  };
}
export type RoiResult = ReturnType<typeof roi>;

const money = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: Number.isInteger(n) ? 0 : 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 });
export const show = (r: RoiResult): Record<keyof RoiResult, string> => ({
  perJob: money(r.perJob),
  breakEven: r.breakEven.toLocaleString('en-US'),
  inquiries: r.inquiries.toLocaleString('en-US'),
  extraRevenue: money(r.extraRevenue),
  net: money(r.net),
  returned: `${Math.round(r.returned).toLocaleString('en-US')}%`,
});
