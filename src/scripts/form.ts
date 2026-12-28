const form = document.querySelector<HTMLFormElement>('#review-form');

if (form) {
  const status = document.querySelector<HTMLElement>('#form-status')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const typeGroup = document.querySelector<HTMLElement>('#type-group')!;
  const buttonLabel = button.textContent;
  const input = (id: string) => document.getElementById(id) as HTMLInputElement;
  const businessType = () =>
    form.querySelector<HTMLInputElement>('input[name="business_type"]:checked')?.value ?? '';

  // Inline messages replace the browser’s own bubbles once this script is running.
  form.noValidate = true;

  const checks: Record<string, () => string> = {
    name: () => (input('name').value.trim() ? '' : 'Enter your name.'),
    email: () =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input('email').value.trim())
        ? ''
        : 'Enter an email address like name@example.com.',
    website: () =>
      /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(input('website').value.trim())
        ? ''
        : 'Enter your website address, like yourbusiness.com.',
    type: () => (businessType() ? '' : 'Choose a business type.'),
  };

  const show = (key: string): boolean => {
    const message = checks[key]();
    document.getElementById(`${key}-error`)!.textContent = message;
    const targets =
      key === 'type'
        ? [...typeGroup.querySelectorAll<HTMLInputElement>('input')]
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
    const key = target.name === 'business_type' ? 'type' : target.id;
    if (key in checks && document.getElementById(`${key}-error`)!.textContent) show(key);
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
      input(invalid[0] === 'type' ? 'type-local' : invalid[0]).focus();
      return;
    }

    const data: Record<string, string> = {};
    new FormData(form).forEach((value, key) => {
      data[key] = String(value).trim();
    });
    if (!['Local service', 'Multi-location'].includes(businessType())) delete data.towns;

    sending = true;
    button.setAttribute('aria-disabled', 'true');
    button.textContent = 'Sending';
    try {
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
