// Vercel Serverless Function: /api/contact
// Server-side validation, honeypot + timing spam protection, IP rate limiting,
// and reliable forwarding to the configured Google Form endpoint.

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdJ38JpziOKJ7DEL5AquCv7ao8jGfxm9RF2m8leQOoaCyuNaQ/formResponse';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 5;
const ipHits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function sanitize(val, maxLen = 500) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const forwardedFor = req.headers['x-forwarded-for'] || '';
  const clientIp = (Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor.split(',')[0]).trim() || 'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many enquiries sent from this connection. Please wait a few minutes or call +91 97068 17032.'
    });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};

  // Honeypot check (must be empty)
  if (sanitize(body.website_url, 100) !== '') {
    return res.status(400).json({ ok: false, error: 'Invalid submission.' });
  }

  // Timing check (bots submit in < 1.5s)
  const formTs = Number(body._form_ts || 0);
  if (!formTs || Date.now() - formTs < 1500) {
    return res.status(400).json({ ok: false, error: 'Please wait a moment before submitting the form.' });
  }

  const name = sanitize(body['entry.1879300756'], 120);
  const phone = sanitize(body['entry.2072681512'], 30);
  const email = sanitize(body['entry.2089287181'], 150);
  const service = sanitize(body['entry.1714851137'], 100);
  const address = sanitize(body['entry.1476479923'], 300);
  const district = sanitize(body['entry.866563003'], 80) || 'Cachar (Silchar)';
  const state = sanitize(body['entry.513621642'], 40) || 'Assam';
  const source = sanitize(body['entry.1059994025'], 80);
  const message = sanitize(body['entry.639150257'], 1500);
  const broadbandPlan = sanitize(body['entry.995022634'], 100);
  const cctvCameras = sanitize(body['entry.2016503175'], 50);
  const networkingReqs = sanitize(body['entry.1277069448'], 500);

  const errors = {};
  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  const digits = phone.replace(/\D/g, '');
  if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) {
    errors.phone = 'Please enter a valid 10-digit Indian phone number.';
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!service) {
    errors.service = 'Please select a service.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, error: 'Please check the highlighted fields.', fields: errors });
  }

  // Forward to Google Forms
  const params = new URLSearchParams();
  params.set('entry.1879300756', name);
  params.set('entry.2072681512', phone);
  if (email) params.set('entry.2089287181', email);
  params.set('entry.1714851137', service);
  if (address) params.set('entry.1476479923', address);
  params.set('entry.866563003', district);
  params.set('entry.513621642', state);
  if (source) params.set('entry.1059994025', source);
  if (message) params.set('entry.639150257', message);
  if (broadbandPlan) params.set('entry.995022634', broadbandPlan);
  if (cctvCameras) params.set('entry.2016503175', cctvCameras);
  if (networkingReqs) params.set('entry.1277069448', networkingReqs);

  try {
    const gfRes = await fetch(GOOGLE_FORM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString()
    });

    if (!gfRes.ok && gfRes.status >= 400) {
      return res.status(502).json({
        ok: false,
        error: 'We could not reach our enquiry inbox right now. Please try again or WhatsApp +91 97068 17032.'
      });
    }

    return res.status(200).json({ ok: true, message: 'Enquiry submitted successfully.' });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: 'Network error while submitting your enquiry. Please try again or call +91 97068 17032.'
    });
  }
};
