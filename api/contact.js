// Contact form handler. Sends leads to hello@rankers.so via Resend.
// Requires the RESEND_API_KEY environment variable; nothing is stored.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_ELAPSED_MS = 3000;
const hits = new Map(); // per warm instance, resets on cold start

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

async function readBody(req) {
  if (req.body !== undefined) {
    return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  }
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 64 * 1024) throw new Error('too large');
  }
  return JSON.parse(raw);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { error: 'Method not allowed.' });
  }

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim()
    || (req.socket && req.socket.remoteAddress) || 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    return json(res, 429, { error: 'Too many requests from this connection. Wait a few minutes and try again.' });
  }
  recent.push(now);
  hits.set(ip, recent);

  let body;
  try {
    body = await readBody(req);
  } catch {
    return json(res, 400, { error: 'The request could not be read. Try again.' });
  }

  const name = clean(body.name, 200);
  const business = clean(body.business, 200);
  const email = clean(body.email, 320);
  const website = clean(body.website, 500);
  const towns = clean(body.towns, 500);
  const message = clean(body.message, 5000);
  const honeypot = clean(body.company, 200);
  const elapsed = Number(body.elapsed);

  // Honeypot filled: claim success and send nothing.
  if (honeypot) return json(res, 200, { ok: true });

  if (!Number.isFinite(elapsed) || elapsed < MIN_ELAPSED_MS) {
    return json(res, 400, { error: 'That was quick. Give the form a moment and send again.' });
  }

  if (!name) return json(res, 400, { error: 'Enter your name.', field: 'name' });
  if (!business) return json(res, 400, { error: 'Enter your business name.', field: 'business' });
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return json(res, 400, { error: 'Enter a valid email address.', field: 'email' });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return json(res, 500, { error: 'The contact form is not configured yet.' });
  }

  const lines = [
    `Name:      ${name}`,
    `Business:  ${business}`,
    `Email:     ${email}`,
    `Website:   ${website || '(not given)'}`,
    `Serves:    ${towns || '(not given)'}`,
    '',
    'Message:',
    message || '(none)',
  ];

  let sent;
  try {
    sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Rankers website <hello@rankers.so>',
        to: ['hello@rankers.so'],
        reply_to: email,
        subject: `New lead: ${business} (${name})`,
        text: lines.join('\n'),
      }),
    });
  } catch {
    return json(res, 502, { error: 'Sending failed on our end.' });
  }

  if (!sent.ok) {
    return json(res, 502, { error: 'Sending failed on our end.' });
  }

  return json(res, 200, { ok: true });
};
