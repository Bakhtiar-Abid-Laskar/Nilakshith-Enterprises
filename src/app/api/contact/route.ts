import { NextRequest, NextResponse } from 'next/server';
import { CONTACT_FORM_FIELDS, GOOGLE_FORM_URL } from '@/content/contactFormFields';
import { SITE } from '@/content/site';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

export function resetRateLimiterForTests() {
  ipHits.clear();
}

function isRateLimited(ip: string): boolean {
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

function sanitize(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  const forwardedFor = req.headers.get('x-forwarded-for') || '';
  const clientIp = forwardedFor.split(',')[0]?.trim() || 'unknown';

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many enquiries sent from this connection. Please wait a few minutes or call ${SITE.phoneDisplay}.`,
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown> = {};
  try {
    const parsed = await req.json();
    if (parsed && typeof parsed === 'object') {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  if (sanitize(body.website_url, 100) !== '') {
    return NextResponse.json({ ok: false, error: 'Invalid submission.' }, { status: 400 });
  }

  const formTs = Number(body._form_ts || 0);
  if (!formTs || Date.now() - formTs < 1500) {
    return NextResponse.json(
      { ok: false, error: 'Please wait a moment before submitting the form.' },
      { status: 400 }
    );
  }

  const name = sanitize(body[CONTACT_FORM_FIELDS.name], 120);
  const phone = sanitize(body[CONTACT_FORM_FIELDS.phone], 30);
  const email = sanitize(body[CONTACT_FORM_FIELDS.email], 150);
  const service = sanitize(body[CONTACT_FORM_FIELDS.service], 100);
  const cctvCameras = sanitize(body[CONTACT_FORM_FIELDS.cctvCameras], 50);
  const cctvRequirements = sanitize(body[CONTACT_FORM_FIELDS.cctvRequirements], 500);
  const serviceDetails = sanitize(body[CONTACT_FORM_FIELDS.serviceDetails], 1000);
  const address = sanitize(body[CONTACT_FORM_FIELDS.address], 300);
  const area = sanitize(body[CONTACT_FORM_FIELDS.area], 120);
  const pincode = sanitize(body[CONTACT_FORM_FIELDS.pincode], 20);
  const district = sanitize(body[CONTACT_FORM_FIELDS.district], 80) || 'Cachar (Silchar)';
  const state = sanitize(body[CONTACT_FORM_FIELDS.state], 40) || 'Assam';
  const timeSlot = sanitize(body[CONTACT_FORM_FIELDS.timeSlot], 80);
  const referral = sanitize(body[CONTACT_FORM_FIELDS.referral], 80);
  const newCustomer = sanitize(body[CONTACT_FORM_FIELDS.newCustomer], 80);

  const errors: Record<string, string> = {};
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
    return NextResponse.json(
      { ok: false, error: 'Please check the highlighted fields.', fields: errors },
      { status: 400 }
    );
  }

  const params = new URLSearchParams();
  params.set(CONTACT_FORM_FIELDS.name, name);
  params.set(CONTACT_FORM_FIELDS.phone, phone);
  if (email) params.set(CONTACT_FORM_FIELDS.email, email);
  params.set(CONTACT_FORM_FIELDS.service, service);
  if (cctvCameras) params.set(CONTACT_FORM_FIELDS.cctvCameras, cctvCameras);
  if (cctvRequirements) params.set(CONTACT_FORM_FIELDS.cctvRequirements, cctvRequirements);
  if (serviceDetails) params.set(CONTACT_FORM_FIELDS.serviceDetails, serviceDetails);
  if (address) params.set(CONTACT_FORM_FIELDS.address, address);
  if (area) params.set(CONTACT_FORM_FIELDS.area, area);
  if (pincode) params.set(CONTACT_FORM_FIELDS.pincode, pincode);
  params.set(CONTACT_FORM_FIELDS.district, district);
  params.set(CONTACT_FORM_FIELDS.state, state);
  if (timeSlot) params.set(CONTACT_FORM_FIELDS.timeSlot, timeSlot);
  if (referral) params.set(CONTACT_FORM_FIELDS.referral, referral);
  if (newCustomer) params.set(CONTACT_FORM_FIELDS.newCustomer, newCustomer);

  try {
    const gfRes = await fetch(GOOGLE_FORM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });
    if (!gfRes.ok && gfRes.status >= 400) {
      return NextResponse.json(
        {
          ok: false,
          error: `Could not reach our form service. Please call or WhatsApp ${SITE.phoneDisplay}.`,
        },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Network error submitting enquiry. Please call or WhatsApp ${SITE.phoneDisplay}.`,
      },
      { status: 502 }
    );
  }
}
