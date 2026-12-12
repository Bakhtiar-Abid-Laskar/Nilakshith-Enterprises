import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  buildGoogleFormParams,
  GOOGLE_FORM_RESPONSE_URL,
  GOOGLE_FORM_TIMEOUT_MS,
  normalizeEnquiryBody,
  sanitizeInput,
} from '@/lib/googleForm';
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

async function postToGoogleFormWithRetry(
  url: string,
  encodedBody: string
): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      return await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodedBody,
        redirect: 'manual',
        signal: AbortSignal.timeout(GOOGLE_FORM_TIMEOUT_MS),
      });
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

export async function POST(req: NextRequest) {
  const requestId = crypto.randomUUID().slice(0, 8);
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

  if (sanitizeInput(body.website_url, 100) !== '') {
    return NextResponse.json({ ok: false, error: 'Invalid submission.' }, { status: 400 });
  }

  const formTs = Number(body._form_ts || 0);
  if (!formTs || Date.now() - formTs < 1500) {
    return NextResponse.json(
      { ok: false, error: 'Please wait a moment before submitting the form.' },
      { status: 400 }
    );
  }

  const fields = normalizeEnquiryBody(body);

  const errors: Record<string, string> = {};
  if (fields.name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  const digits = fields.phone.replace(/\D/g, '');
  if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) {
    errors.phone = 'Please enter a valid 10-digit Indian phone number.';
  }
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!fields.googleServiceOption) {
    errors.service = 'Please select a service.';
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, error: 'Please check the highlighted fields.', fields: errors },
      { status: 400 }
    );
  }

  const params = buildGoogleFormParams(fields);

  try {
    const gfRes = await postToGoogleFormWithRetry(GOOGLE_FORM_RESPONSE_URL, params.toString());
    const accepted =
      (gfRes.status >= 200 && gfRes.status < 400) || gfRes.type === 'opaqueredirect';

    if (!accepted) {
      console.error(`[api/contact] id=${requestId} status=${gfRes.status}`);
      return NextResponse.json(
        {
          ok: false,
          error: `Could not reach our form service. Please call or WhatsApp ${SITE.phoneDisplay}.`,
        },
        { status: 502 }
      );
    }

    console.info(`[api/contact] id=${requestId} status=${gfRes.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    console.error(`[api/contact] id=${requestId} status=network_error`);
    return NextResponse.json(
      {
        ok: false,
        error: `Network error submitting enquiry. Please call or WhatsApp ${SITE.phoneDisplay}.`,
      },
      { status: 502 }
    );
  }
}
