const now = [1, 2, 6, 11, 15];
const improved = [1, 1, 2, 6, 11];

/** A made-up position for one point of a 7 by 7 grid. The business is in the middle. */
export function rankAt(index: number, better: boolean): [number, 'high' | 'mid' | 'low'] {
  const x = (index % 7) - 3;
  const y = Math.floor(index / 7) - 3;
  const distance = Math.min(4, Math.round(Math.hypot(x, y)));
  const wobble = distance > 1 ? (index * 5) % 3 : 0;
  const rank = (better ? improved : now)[distance] + (better && distance === 2 ? wobble % 2 : wobble);
  return [rank, rank <= 3 ? 'high' : rank <= 10 ? 'mid' : 'low'];
}
