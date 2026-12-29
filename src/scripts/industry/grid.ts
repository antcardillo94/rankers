import { rankAt } from '../../lib/grid';
import { track } from './track';

const card = document.querySelector<HTMLElement>('[data-grid]');
const map = card?.querySelector<HTMLElement>('[data-grid-map]');
const buttons = [...(card?.querySelectorAll<HTMLButtonElement>('[data-grid-state]') ?? [])];
buttons.forEach((button) => button.addEventListener('click', () => {
  const better = button.dataset.gridState === 'improved';
  map!.querySelectorAll<HTMLElement>('[data-spot]').forEach((spot) => {
    const [rank, tone] = rankAt(Number(spot.dataset.spot), better);
    spot.textContent = String(rank);
    spot.classList.remove('high', 'mid', 'low');
    spot.classList.add(tone);
  });
  map!.setAttribute('aria-label', better ? map!.dataset.improved! : map!.dataset.now!);
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  track('map_interaction', true);
}));
