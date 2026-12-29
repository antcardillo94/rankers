/** Reads outreach links such as ?utm_source=cold_email&city=Columbus&state=OH. Anything unexpected is ignored. */
export const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;

/** Campaign codes only. Spaces, @ and long digit runs are refused, so names, emails and phone numbers don't get through by accident. */
export function campaign(params: URLSearchParams): Record<string, string> {
  const found: Record<string, string> = {};
  for (const key of campaignKeys) {
    const value = params.get(key)?.trim() ?? '';
    if (/^[\w.-]{1,80}$/.test(value) && !/\d{9}/.test(value.replace(/[.-]/g, ''))) found[key] = value;
  }
  return found;
}

const states = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');

/** Needs both a plausible city and a real state code. */
export function place(params: URLSearchParams): string | undefined {
  const city = params.get('city')?.trim() ?? '';
  const state = params.get('state')?.trim().toUpperCase() ?? '';
  return /^\p{L}[\p{L} .'’-]{1,39}$/u.test(city) && states.includes(state) ? `${city}, ${state}` : undefined;
}
