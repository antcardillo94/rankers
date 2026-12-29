import { track } from './track';

track('landing_view', true);

document.addEventListener('click', (event) => {
  const link = (event.target as Element).closest<HTMLElement>('a');
  if (link?.dataset.track) track(link.dataset.track);
  if (link?.getAttribute('href')?.startsWith('tel:')) track('phone_click');
});
document.querySelectorAll('#faq details').forEach((item) => item.addEventListener('toggle', () => {
  if ((item as HTMLDetailsElement).open) track('faq_opened');
}));

const pricing = document.querySelector<HTMLElement>('[data-view]');
if (pricing) {
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    track(pricing.dataset.view!, true);
    observer.disconnect();
  }, { rootMargin: '-25% 0px' }).observe(pricing);
}

// The phone button shows between the hero and the form, so it never covers a field.
const sticky = document.getElementById('sticky-cta');
const hero = document.getElementById('hero');
const audit = document.getElementById('audit');
if (sticky && hero && audit) {
  let pastHero = false;
  let atForm = false;
  const update = () => sticky.classList.toggle('on', pastHero && !atForm);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; update(); }).observe(hero);
  new IntersectionObserver(([e]) => { atForm = e.isIntersecting || e.boundingClientRect.top < 0; update(); }).observe(audit);
}
