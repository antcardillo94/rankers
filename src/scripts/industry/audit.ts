import { campaign, place } from '../../lib/campaign';
import { send } from '../../lib/web3forms';
import { track } from './track';

const form = document.querySelector<HTMLFormElement>('#audit-form');

if (form) {
  const input = (id: string) => document.getElementById(id) as HTMLInputElement;
  const status = document.getElementById('audit-status')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const label = button.textContent;
  const plan = document.querySelector<HTMLSelectElement>('#plan')!;
  const chosen = document.getElementById('chosen-plan')!;
  form.noValidate = true;

  // Outreach links can carry a campaign and a city.
  const params = new URLSearchParams(location.search);
  for (const [key, value] of Object.entries(campaign(params))) {
    const field = form.elements.namedItem(key) as HTMLInputElement;
    field.value = value;
    field.disabled = false;
  }
  const where = place(params);
  if (where) {
    document.querySelector('[data-place]')!.textContent = where;
    if (!input('place').value) input('place').value = where;
  }

  const showPlan = () => {
    chosen.hidden = !plan.value;
    chosen.querySelector('b')!.textContent = plan.selectedOptions[0].dataset.name ?? '';
  };
  plan.addEventListener('change', showPlan);
  showPlan();
  chosen.querySelector('button')!.addEventListener('click', () => { plan.value = ''; showPlan(); input('first').focus(); });
  document.querySelectorAll<HTMLElement>('[data-plan]').forEach((link) => link.addEventListener('click', () => {
    plan.value = link.dataset.plan!;
    showPlan();
    track('plan_selected');
  }));
  document.querySelector('[data-rebuild]')?.addEventListener('click', () => {
    input('rebuild-interest').checked = true;
    (document.getElementById('extras') as HTMLDetailsElement).open = true;
  });
  document.querySelector('[data-focus]')?.addEventListener('click', (event) => {
    event.preventDefault();
    form.scrollIntoView();
    input('place').focus({ preventScroll: true });
  });

  const filled = (id: string, message: string) => () => (input(id).value.trim() ? '' : message);
  const checks: Record<string, () => string> = {
    first: filled('first', 'Enter your first name.'),
    email: () => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input('email').value.trim()) ? '' : 'Enter an email address like name@example.com.'),
    business: filled('business', 'Enter your business name.'),
    place: filled('place', 'Enter your city and state, like Columbus, OH.'),
    website: () => {
      const value = input('website').value.trim();
      return !value || /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(value) ? '' : 'Enter a website address like yourbusiness.com, or leave this empty.';
    },
  };
  const show = (id: string) => {
    const message = checks[id]();
    document.getElementById(`${id}-error`)!.textContent = message;
    if (message) input(id).setAttribute('aria-invalid', 'true');
    else input(id).removeAttribute('aria-invalid');
    return !message;
  };
  form.addEventListener('input', (event) => {
    track('audit_form_started', true);
    const { id } = event.target as HTMLElement;
    if (id in checks && document.getElementById(`${id}-error`)!.textContent) show(id);
  });

  const succeed = () => {
    const box = document.createElement('div');
    const heading = document.createElement('h3');
    const text = document.createElement('p');
    const call = document.createElement('a');
    box.className = 'sent';
    box.tabIndex = -1;
    heading.textContent = 'Thanks!';
    text.textContent = form.dataset.success!;
    call.className = 'btn';
    call.href = form.dataset.booking!;
    call.textContent = 'Book a strategy call too';
    call.addEventListener('click', () => track('booking_click'));
    box.append(heading, text, call);
    form.replaceWith(box);
    box.focus();
  };

  let sending = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    status.replaceChildren();
    const invalid = Object.keys(checks).filter((id) => !show(id));
    if (invalid.length) return input(invalid[0]).focus();

    sending = true;
    button.setAttribute('aria-disabled', 'true');
    button.textContent = 'Sending';
    try {
      const data: Record<string, string> = {};
      new FormData(form).forEach((value, key) => {
        const text = String(value).trim();
        if (text || key === 'botcheck') data[key] = data[key] ? `${data[key]}, ${text}` : text;
      });
      await send(form.action, data);
      track('audit_form_submitted', true);
      succeed();
    } catch {
      const link = document.createElement('a');
      link.href = `mailto:${status.dataset.email}`;
      link.textContent = status.dataset.email!;
      status.replaceChildren('Your request didn’t go through. Everything you typed is still here. Try again, or email me at ', link, '.');
    } finally {
      sending = false;
      button.removeAttribute('aria-disabled');
      button.textContent = label;
    }
  });
}
