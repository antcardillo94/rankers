import { limits, read, roi, show, type RoiField } from '../../lib/roi';
import { track } from './track';

const form = document.querySelector<HTMLFormElement>('#roi');

if (form) {
  const box = form.closest('.calc')!;
  const fields = [...form.querySelectorAll<HTMLInputElement>('[data-roi]')];
  const big = box.querySelector<HTMLElement>('.big')!;
  const summary = box.querySelector<HTMLElement>('[data-summary]')!;
  let timer = 0;

  const update = () => {
    const values = { investment: Number(form.querySelector<HTMLInputElement>('[name="roi-plan"]:checked')!.value) } as Record<RoiField | 'investment', number>;
    let ok = true;
    for (const field of fields) {
      const key = field.dataset.roi as RoiField;
      const value = read(key, field.value);
      document.getElementById(`${field.id}-error`)!.textContent = value === undefined ? limits[key].message : '';
      if (value === undefined) { ok = false; field.setAttribute('aria-invalid', 'true'); }
      else { values[key] = value; field.removeAttribute('aria-invalid'); }
    }
    const result = ok ? roi(values) : undefined;
    const shown = result && show(result);
    box.querySelectorAll<HTMLElement>('[data-out]').forEach((out) => {
      const key = out.dataset.out as keyof NonNullable<typeof shown>;
      out.textContent = shown?.[key] ?? (key === 'breakEven' ? 'Check the highlighted fields to see your numbers.' : '');
    });
    big.classList.toggle('text', !result);
    big.querySelector('[data-word]')!.textContent = result?.breakEven === 1 ? 'job' : 'jobs';
    box.querySelector('[data-extra]')!.textContent = result ? `If you completed ${values.jobs.toLocaleString('en-US')} extra ${values.jobs === 1 ? 'job' : 'jobs'} a month` : 'With your extra jobs';
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      summary.textContent = shown ? `${shown.breakEven} extra jobs a month would cover your SEO. That takes about ${shown.inquiries} inquiries.` : '';
    }, 900);
  };

  form.addEventListener('input', () => { update(); track('calculator_interaction', true); });
  form.addEventListener('submit', (event) => event.preventDefault());
  // Browsers can restore old values after a refresh.
  update();
  clearTimeout(timer);
}
