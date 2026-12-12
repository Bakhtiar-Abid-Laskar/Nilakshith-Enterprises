import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST, resetRateLimiterForTests } from '@/app/api/contact/route';
import { CONTACT_FORM_FIELDS } from '@/content/contactFormFields';
import { GOOGLE_FORM_ENTRIES, GOOGLE_FORM_RESPONSE_URL } from '@/lib/googleForm';

function makeRequest(body: Record<string, unknown>, ip = '203.0.113.10') {
  return new NextRequest('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(body),
  });
}

function validPayload() {
  return {
    website_url: '',
    _form_ts: Date.now() - 5000,
    [CONTACT_FORM_FIELDS.name]: 'Test Customer',
    [CONTACT_FORM_FIELDS.phone]: '9876543210',
    [CONTACT_FORM_FIELDS.email]: 'test@example.com',
    [CONTACT_FORM_FIELDS.service]: 'Network Infrastructure & IT Solutions',
    [CONTACT_FORM_FIELDS.address]: 'Kathal Road, Silchar',
    [CONTACT_FORM_FIELDS.pincode]: '788005',
  };
}

describe('POST /api/contact', () => {
  beforeEach(() => {
    resetRateLimiterForTests();
    vi.restoreAllMocks();
  });

  it('drops honeypot submissions with 400 and never calls Google Forms', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch');
    const res = await POST(makeRequest({ ...validPayload(), website_url: 'http://spam.example' }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rejects fast bot submissions (< 1500ms) with 400', async () => {
    const res = await POST(makeRequest({ ...validPayload(), _form_ts: Date.now() }));
    expect(res.status).toBe(400);
  });

  it('validates phone, name, and unknown service values and returns 400 field errors', async () => {
    const res = await POST(
      makeRequest({
        ...validPayload(),
        [CONTACT_FORM_FIELDS.name]: 'A',
        [CONTACT_FORM_FIELDS.phone]: '123',
        [CONTACT_FORM_FIELDS.service]: 'Nonexistent Service',
      })
    );
    expect(res.status).toBe(400);
    const json = (await res.json()) as { fields?: Record<string, string> };
    expect(json.fields?.name).toBeDefined();
    expect(json.fields?.phone).toBeDefined();
    expect(json.fields?.service).toBeDefined();
  });

  it('forwards valid payload using live Google Form entry IDs, preserves extras in Message, and handles 302 success', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('', { status: 302 }));

    const res = await POST(makeRequest(validPayload()));
    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok?: boolean };
    expect(json.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe(GOOGLE_FORM_RESPONSE_URL);
    expect(fetchMock.mock.calls[0]?.[1]?.redirect).toBe('manual');

    const sent = new URLSearchParams(String(fetchMock.mock.calls[0]?.[1]?.body || ''));
    expect(sent.get(GOOGLE_FORM_ENTRIES.name)).toBe('Test Customer');
    expect(sent.get(GOOGLE_FORM_ENTRIES.phone)).toBe('9876543210');
    expect(sent.get(GOOGLE_FORM_ENTRIES.service)).toBe('Network Infrastructure & IT Solutions');
    const msg = sent.get(GOOGLE_FORM_ENTRIES.message) || '';
    expect(msg).toContain('Email: test@example.com');
    expect(msg).toContain('Address: Kathal Road, Silchar');
    expect(msg).toContain('Pincode: 788005');
  });

  it('retries once on network failure and returns 502 error payload', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockRejectedValue(new TypeError('network timeout'));

    const res = await POST(makeRequest(validPayload(), '198.51.100.22'));
    expect(res.status).toBe(502);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const json = (await res.json()) as { ok?: boolean; error?: string };
    expect(json.ok).toBe(false);
    expect(json.error).toContain('97068');
  });

  it('returns 502 without retrying when Google Form responds 400 (wrong entry/dropdown)', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('Bad Request', { status: 400 }));

    const res = await POST(makeRequest(validPayload(), '198.51.100.33'));
    expect(res.status).toBe(502);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('rate limits after 5 requests from the same IP with 429', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('', { status: 200 }));
    for (let i = 0; i < 5; i += 1) {
      const r = await POST(makeRequest(validPayload(), '198.51.100.7'));
      expect(r.status).toBe(200);
    }
    const blocked = await POST(makeRequest(validPayload(), '198.51.100.7'));
    expect(blocked.status).toBe(429);
  });
});
