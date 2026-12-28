// On wide screens, stacks the illustrations in one sticky spot and shows the
// one that belongs to the problem in the middle of the screen.
const list = document.querySelector<HTMLElement>('.problem-list');

if (list && 'IntersectionObserver' in window) {
  const items = [...list.querySelectorAll<HTMLElement>('.problem')];
  const texts = items.map((item) => item.querySelector<HTMLElement>('.problem-text')!);
  const activate = (index: number) =>
    items.forEach((item, i) => item.classList.toggle('is-active', i === index));

  activate(0);
  list.classList.add('is-live');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) activate(texts.indexOf(entry.target as HTMLElement));
      }
    },
    { rootMargin: '-48% 0px -48% 0px' },
  );
  texts.forEach((text) => observer.observe(text));
}
