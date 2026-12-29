import type { Industry } from '../../data/industries/types';
import { track } from './track';

const demo = document.querySelector<HTMLElement>('[data-demo]');

if (demo) {
  const { listings, searches, you } = JSON.parse(demo.dataset.demo!) as Industry['example'];
  const pack = demo.querySelector('.pack')!;
  const rows = [...demo.querySelectorAll<HTMLElement>('[data-row]')];
  const pins = [...demo.querySelectorAll<SVGGElement>('[data-pin]')];
  const buttons = (kind: string) => [...demo.querySelectorAll<HTMLButtonElement>(`[data-${kind}]`)];
  const text = (root: Element, key: string, value: string | number) => { root.querySelector(`[data-${key}]`)!.textContent = String(value); };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const ordinal = (n: number) => `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n] ?? 'th'}`;
  let search = 0;
  let improved = false;

  const draw = () => {
    const current = searches[search];
    const mine = improved ? current.improved : current.now;
    const top = new Map(rows.map((row) => [row, row.getBoundingClientRect().top]));

    rows.forEach((row, i) => {
      const listing = i < 3 ? listings[current.rivals[i]] : you;
      const rank = i < 3 ? i + 1 + Number(improved && i + 1 >= mine) : mine;
      row.dataset.order = String(rank);
      text(row, 'rank', rank);
      text(row, 'name', listing.name);
      text(row, 'stars', listing.stars);
      text(row, 'reviews', listing.reviews);
      pins[i].querySelector('text')!.textContent = String(rank);
    });
    // Reorders the real list, so screen readers and the screen agree, then slides each row from where it was.
    [...rows].sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order)).forEach((row) => pack.append(row));
    if (!calm.matches) {
      rows.forEach((row) => {
        const moved = top.get(row)! - row.getBoundingClientRect().top;
        if (moved) row.animate([{ transform: `translateY(${moved}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(0.22, 0.85, 0.25, 1)' });
      });
    }

    text(demo, 'query', current.query);
    text(demo, 'says', improved
      ? 'Better categories, a page about this job and accurate listings can all help you move up.'
      : mine > 4
        ? `You’re ${ordinal(mine)} for this search. Most people never scroll that far.`
        : 'More reviews than anyone here, but 3 competitors show up first.');
    text(demo, 'status', `Example: ${you.name} is ${ordinal(mine)} for ${current.query}.`);
    buttons('search').forEach((b, i) => b.setAttribute('aria-pressed', String(i === search)));
    buttons('state').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.state === 'improved') === improved)));
  };

  buttons('search').forEach((button, i) => button.addEventListener('click', () => {
    search = i;
    draw();
    track('search_query_change');
    track('map_interaction', true);
  }));
  buttons('state').forEach((button) => button.addEventListener('click', () => {
    improved = button.dataset.state === 'improved';
    draw();
    track('map_interaction', true);
  }));
}
