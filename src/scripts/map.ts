// Replays the ranking climb once, when the widget is on screen.
const packs = document.querySelectorAll<HTMLElement>('.mapcard .pack');

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  packs.forEach((pack) => {
    const rows = [...pack.querySelectorAll<HTMLElement>('.row')];
    const place = (key: 'from' | 'to') =>
      rows.forEach((row) => {
        const index = Number(row.dataset[key]);
        const isYou = 'you' in row.dataset;
        row.style.setProperty('--at', String(index));
        row.querySelector('.rank')!.textContent = String(isYou && key === 'from' ? 4 : index + 1);
        if (isYou) row.classList.toggle('is-top', key === 'to');
      });

    // Jump to the starting order without animating there first.
    rows.forEach((row) => (row.style.transition = 'none'));
    place('from');
    pack.getBoundingClientRect();
    rows.forEach((row) => (row.style.transition = ''));
    new IntersectionObserver(
      (entries, observer) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        setTimeout(() => place('to'), 700);
      },
      { threshold: 0.6 },
    ).observe(pack);
  });
}
