import { describe, expect, it } from 'vitest';
import {
  buildGoogleFormParams,
  GOOGLE_FORM_ENTRIES,
  mapServiceToGoogleOption,
  normalizeEnquiryBody,
} from '@/lib/googleForm';
import { CONTACT_FORM_FIELDS } from '@/content/contactFormFields';

describe('Google Form mapping & sanitization (src/lib/googleForm.ts)', () => {
  it('maps all 6 site service options to exact live Google Form dropdown values', () => {
    expect(mapServiceToGoogleOption('Network Infrastructure & IT Solutions')).toBe(
      'Network Infrastructure & IT Solutions'
    );
    expect(mapServiceToGoogleOption('CCTV & Security Surveillance Solutions')).toBe(
      'CCTV & Security Surveillance Solutions'
    );
    expect(mapServiceToGoogleOption('Website Design & Development')).toBe(
      'Website Design & Development'
    );
    expect(mapServiceToGoogleOption('Mobile App Development')).toBe('Mobile App Development');
    expect(mapServiceToGoogleOption('IT Support & Technical Services')).toBe(
      'IT Support & Technical Services'
    );
    expect(mapServiceToGoogleOption('Solar Energy Solutions')).toBe('Solar Energy Solutions');
  });

  it('submits the exact website service choice expected by Google Forms', () => {
    const fields = normalizeEnquiryBody({
      [CONTACT_FORM_FIELDS.name]: 'Rajesh Das',
      [CONTACT_FORM_FIELDS.phone]: '9706817032',
      [CONTACT_FORM_FIELDS.service]: 'Website Design & Development',
    });

    expect(buildGoogleFormParams(fields).get(GOOGLE_FORM_ENTRIES.service)).toBe(
      'Website Design & Development'
    );
  });

  it('rejects unknown service strings', () => {
    expect(mapServiceToGoogleOption('Unknown Service')).toBeNull();
    expect(mapServiceToGoogleOption('')).toBeNull();
  });

  it('omits Message entry when optional message and extras are empty', () => {
    const normalized = normalizeEnquiryBody({
      [CONTACT_FORM_FIELDS.name]: 'Rajesh Das',
      [CONTACT_FORM_FIELDS.phone]: '9706817032',
      [CONTACT_FORM_FIELDS.service]: 'Solar Energy Solutions',
      [CONTACT_FORM_FIELDS.serviceDetails]: '   ',
      [CONTACT_FORM_FIELDS.district]: 'Cachar (Silchar)',
      [CONTACT_FORM_FIELDS.state]: 'Assam',
    });
    const params = buildGoogleFormParams(normalized);
    expect(params.get(GOOGLE_FORM_ENTRIES.name)).toBe('Rajesh Das');
    expect(params.get(GOOGLE_FORM_ENTRIES.phone)).toBe('9706817032');
    expect(params.get(GOOGLE_FORM_ENTRIES.service)).toBe('Solar Energy Solutions');
    expect(params.has(GOOGLE_FORM_ENTRIES.message)).toBe(false);
  });

  it('strips control characters, caps very long messages cleanly, and preserves Unicode/emoji/symbols', () => {
    const rawMsg = `Need <quote> & "setup" for 'office'\u0000\u0007\nनमस्ते सिलचर · বাংলা ✅\n${'x'.repeat(2500)}`;
    const normalized = normalizeEnquiryBody({
      name: '  Ananya\u0008 Sen  ',
      phone: '9876543210',
      service: 'IT Support & Technical Services',
      message: rawMsg,
    });
    expect(normalized.name).toBe('Ananya Sen');
    expect(normalized.formattedMessage).toContain('Need <quote> & "setup" for \'office\'');
    expect(normalized.formattedMessage).toContain('नमस्ते सिलचर · বাংলা ✅');
    expect(normalized.formattedMessage).not.toContain('\u0000');
    expect(normalized.formattedMessage.length).toBeLessThanOrEqual(2000);
  });

  it('prepends unmapped extra site fields as a clean labelled block above the message', () => {
    const normalized = normalizeEnquiryBody({
      [CONTACT_FORM_FIELDS.name]: 'Bikramjit Roy',
      [CONTACT_FORM_FIELDS.phone]: '9876543210',
      [CONTACT_FORM_FIELDS.service]: 'CCTV & Security Surveillance Solutions',
      [CONTACT_FORM_FIELDS.serviceDetails]: 'Require 8 night-vision dome cameras.',
      [CONTACT_FORM_FIELDS.email]: 'bikram@example.com',
      company: 'Roy Hardware Store',
      [CONTACT_FORM_FIELDS.address]: 'Premtala Point',
      [CONTACT_FORM_FIELDS.timeSlot]: 'Morning (9am - 12pm)',
      [CONTACT_FORM_FIELDS.cctvRequirements]: 'Require 8 night-vision dome cameras.',
    });
    const params = buildGoogleFormParams(normalized);
    const msg = params.get(GOOGLE_FORM_ENTRIES.message) || '';
    expect(msg).toContain(
      'Email: bikram@example.com\nCompany: Roy Hardware Store\nAddress: Premtala Point\nPreferred Time: Morning (9am - 12pm)\n\nRequire 8 night-vision dome cameras.'
    );
    // Avoid duplicating identical cctvRequirements
    expect(msg.match(/Require 8 night-vision dome cameras\./g)?.length).toBe(1);
  });
});
