import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST, resetRateLimiterForTests } from '@/app/api/contact/route';
import { CONTACT_FORM_FIELDS } from '@/content/contactFormFields';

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

  it('rejects honeypot submissions with 400', async () => {
    const res = await POST(makeRequest({ ...validPayload(), website_url: 'http://spam.example' }));
    expect(res.status).toBe(400);
  });

  it('rejects fast bot submissions (< 1500ms) with 400', async () => {
    const res = await POST(makeRequest({ ...validPayload(), _form_ts: Date.now() }));
    expect(res.status).toBe(400);
  });

  it('validates phone and name and returns 400 field errors', async () => {
    const res = await POST(
      makeRequest({
        ...validPayload(),
        [CONTACT_FORM_FIELDS.name]: 'A',
        [CONTACT_FORM_FIELDS.phone]: '123',
      })
    );
    expect(res.status).toBe(400);
    const json = (await res.json()) as { fields?: Record<string, string> };
    expect(json.fields?.name).toBeDefined();
    expect(json.fields?.phone).toBeDefined();
  });

  it('forwards valid payload using live Google Form entry IDs and returns 200', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('', { status: 200 }));

    const res = await POST(makeRequest(validPayload()));
    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok?: boolean };
    expect(json.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const callBody = String(fetchMock.mock.calls[0]?.[1]?.body || '');
    expect(callBody).toContain(
      `${CONTACT_FORM_FIELDS.service}=Network+Infrastructure+%26+IT+Solutions`
    );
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
