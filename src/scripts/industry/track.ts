type Analytics = Window & {
  dataLayer?: unknown[];
  plausible?: (name: string) => void;
  va?: (type: 'event', event: { name: string }) => void;
};
const prefix = document.querySelector<HTMLElement>('[data-landing]')?.dataset.landing;
const sent = new Set<string>();

/**
 * Reports an event name to whichever analytics tool is on the page. The site has none today, so this does nothing yet.
 * Only the name is sent. Never add form answers or calculator numbers.
 */
export function track(name: string, once = false) {
  if (!prefix || (once && sent.has(name))) return;
  sent.add(name);
  const event = `${prefix}_${name}`;
  const w = window as Analytics;
  w.dataLayer?.push({ event });
  w.plausible?.(event);
  w.va?.('event', { name: event });
  document.dispatchEvent(new CustomEvent('rankers:track', { detail: event }));
}
