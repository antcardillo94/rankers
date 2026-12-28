const form = document.querySelector<HTMLFormElement>('#review-form');

if (form) {
  const status = document.querySelector<HTMLElement>('#form-status')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const group = document.querySelector<HTMLElement>('#service-group')!;
  const plan = document.querySelector<HTMLSelectElement>('#plan')!;
  const buttonLabel = button.textContent;
  const input = (id: string) => document.getElementById(id) as HTMLInputElement;
  const service = () => form.querySelector<HTMLInputElement>('input[name="service"]:checked')?.dataset.id ?? '';

  // Inline messages replace the browser’s own bubbles once this script is running.
  form.noValidate = true;

  const checks: Record<string, () => string> = {
    name: () => (input('name').value.trim() ? '' : 'Enter your name.'),
    business: () => (input('business').value.trim() ? '' : 'Enter your business name.'),
    email: () =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input('email').value.trim())
        ? ''
        : 'Enter an email address like name@example.com.',
    website: () =>
      /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(input('website').value.trim())
        ? ''
        : 'Enter your website address, like yourbusiness.com.',
    service: () => (service() ? '' : 'Choose what you need help with.'),
  };

  const show = (key: string): boolean => {
    const message = checks[key]();
    document.getElementById(`${key}-error`)!.textContent = message;
    const targets =
      key === 'service'
        ? [...group.querySelectorAll<HTMLInputElement>('input')]
        : [input(key)];
    for (const target of targets) {
      if (message) target.setAttribute('aria-invalid', 'true');
      else target.removeAttribute('aria-invalid');
    }
    return !message;
  };

  // After a failed attempt, clear each message as soon as the field is fixed.
  form.addEventListener('input', (event) => {
    const target = event.target as HTMLInputElement;
    const key = target.name === 'service' ? 'service' : target.id;
    if (key in checks && document.getElementById(`${key}-error`)!.textContent) show(key);
  });

  // The server prices each selection. This asks it for a fresh summary and never works out a price here.
  let latest = 0;
  let pending: Promise<void> = Promise.resolve();
  const refresh = async () => {
    const run = ++latest;
    const old = document.querySelector<HTMLElement>('#selection')!;
    const params = new URLSearchParams(old.dataset.query);
    if (service() !== 'unsure' && service()) params.set('service', service());
    if (plan.value) params.set('plan', plan.value);
    const url = `${location.pathname}?${params}`;
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error('No summary');
      const page = new DOMParser().parseFromString(await response.text(), 'text/html');
      const fresh = page.querySelector('#selection');
      if (!fresh) throw new Error('No summary');
      if (run !== latest) return;
      old.replaceWith(fresh);
      history.replaceState(null, '', url);
    } catch {
      // Better no summary than one for the wrong plan. The plan field still goes with the form.
      if (run === latest) old.replaceChildren();
    }
  };
  form.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement;
    if (target === (plan as HTMLElement)) {
      const owner = plan.value.split('-')[0];
      if (owner) input(`service-${owner}`).checked = true;
      if (document.getElementById('service-error')!.textContent) show('service');
    } else if (target.name === 'service') {
      if (plan.value && !plan.value.startsWith(service())) plan.value = '';
    } else return;
    pending = refresh();
  });

  const fail = () => {
    const email = status.dataset.email!;
    const link = document.createElement('a');
    link.href = `mailto:${email}`;
    link.textContent = email;
    status.replaceChildren(
      "Your request didn’t go through. Everything you typed is still here. Try again, or email me at ",
      link,
      '.',
    );
  };

  const succeed = () => {
    const box = document.createElement('div');
    const heading = document.createElement('h2');
    const text = document.createElement('p');
    box.className = 'sent';
    box.tabIndex = -1;
    heading.textContent = 'Got it. Thank you.';
    text.textContent = "I’ll look at your website and reply by email.";
    box.append(heading, text);
    form.replaceWith(box);
    box.focus();
  };

  let sending = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;

    status.replaceChildren();
    const invalid = Object.keys(checks).filter((key) => !show(key));
    if (invalid.length) {
      input(invalid[0] === 'service' ? 'service-local' : invalid[0]).focus();
      return;
    }

    sending = true;
    button.setAttribute('aria-disabled', 'true');
    button.textContent = 'Sending';
    try {
      await pending;
      const data: Record<string, string> = {};
      new FormData(form).forEach((value, key) => {
        const text = String(value).trim();
        if (text || key === 'botcheck') data[key] = text;
      });
      const other = { local: '#saas-fields', saas: '#local-fields', unsure: '#saas-fields, #local-fields' }[service()]!;
      form.querySelectorAll(other).forEach((set) =>
        set.querySelectorAll<HTMLInputElement>('[name]').forEach((field) => delete data[field.name]),
      );
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Not confirmed');
      succeed();
    } catch {
      fail();
    } finally {
      sending = false;
      button.removeAttribute('aria-disabled');
      button.textContent = buttonLabel;
    }
  });
}
