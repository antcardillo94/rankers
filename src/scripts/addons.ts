import type { AddOn } from '../data/addons';
import { amount, blocked, clamp, fromParams, settle, toParams, total, type Selected } from '../lib/quote';

const form = document.querySelector<HTMLFormElement>('#addon-form');

if (form) {
  const all: AddOn[] = JSON.parse(form.dataset.addons!);
  const plan = form.querySelector<HTMLSelectElement>('#addon-plan')!;
  const box = (id: string) => form.querySelector<HTMLInputElement>(`#addon-${id}`)!;
  const quantity = (id: string) => form.querySelector<HTMLInputElement>(`[name="qty-${id}"]`);
  const checked = (): Selected =>
    new Map(all.filter((a) => box(a.id).checked).map((a) => [a.id, clamp(quantity(a.id)?.value, a.max)]));

  const update = () => {
    const hasPlan = plan.value !== '';
    const { selected } = settle(all, hasPlan, checked());
    for (const addon of all) {
      const reason = blocked(addon, hasPlan, selected, all);
      const input = box(addon.id);
      input.checked = selected.has(addon.id);
      input.disabled = reason !== '';
      const count = quantity(addon.id);
      if (count) count.disabled = !input.checked;
      form.querySelector<HTMLElement>(`[data-row="${addon.id}"]`)!.toggleAttribute('data-off', reason !== '');
      form.querySelector(`#why-${addon.id}`)!.textContent = reason;
    }
    const sum = total(all, Number(plan.selectedOptions[0].dataset.price), selected);
    form.querySelector('[data-sum="monthly"]')!.textContent = amount(sum.monthly, sum.monthlyFrom);
    form.querySelector('[data-sum="oneTime"]')!.textContent = amount(sum.oneTime, sum.oneTimeFrom);
    form.querySelector<HTMLElement>('.from')!.hidden = !(sum.monthlyFrom || sum.oneTimeFrom);

    // Carry the add-ons along when someone uses a plan button instead of this form.
    const query = toParams(selected).toString();
    document.querySelectorAll<HTMLAnchorElement>('a[data-plan]').forEach((link) => {
      link.href = `/free-seo-review/?plan=${link.dataset.plan}${query ? `&${query}` : ''}`;
    });
  };

  // Coming back from the form to edit: the selection is in the URL.
  const params = new URLSearchParams(location.search);
  if (params.has('plan') || params.has('addon')) {
    if ([...plan.options].some((o) => o.value === params.get('plan'))) plan.value = params.get('plan')!;
    for (const [id, count] of fromParams(params, all)) {
      box(id).checked = true;
      const input = quantity(id);
      if (input) input.value = String(count);
    }
  }

  form.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement;
    if (target.type === 'number') target.value = String(clamp(target.value, Number(target.max)));
    update();
  });
  form.addEventListener('input', (event) => {
    if ((event.target as HTMLInputElement).type === 'number') update();
  });
  addEventListener('pageshow', update);
  update();
}
