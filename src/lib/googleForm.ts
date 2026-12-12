/**
 * Single typed configuration and payload mapper for the live Google Form:
 * "Nilakshith Enterprise Customer Details"
 */

import { CONTACT_FORM_FIELDS } from '@/content/contactFormFields';

export const GOOGLE_FORM_RESPONSE_URL =
  process.env.GOOGLE_FORM_URL ||
  'https://docs.google.com/forms/d/e/1FAIpQLSctKilSs21wFSBR3IfzwFb5-rwdP4zQMnGfrgXDr1AMDVozWw/formResponse';

export const GOOGLE_FORM_ENTRIES = {
  name: process.env.GOOGLE_FORM_ENTRY_NAME || 'entry.1866776230',
  phone: process.env.GOOGLE_FORM_ENTRY_PHONE || 'entry.2036756812',
  service: process.env.GOOGLE_FORM_ENTRY_SERVICE || 'entry.741773549',
  message: process.env.GOOGLE_FORM_ENTRY_MESSAGE || 'entry.573882330',
} as const;

/**
 * Exact lookup mapping from site Service dropdown labels (plus legacy live value)
 * to the exact option strings configured in the live Google Form dropdown.
 * Note: Option 3 in the live Google Form currently has the value pasted twice
 * ("Website Design & DevelopmentWebsite Design & Development").
 */
export const GOOGLE_FORM_SERVICE_MAP: Record<string, string> = {
  'Network Infrastructure & IT Solutions': 'Network Infrastructure & IT Solutions',
  'CCTV & Security Surveillance Solutions': 'CCTV & Security Surveillance Solutions',
  'Website Design & Development':
    process.env.GOOGLE_FORM_OPTION_WEBSITE ||
    'Website Design & DevelopmentWebsite Design & Development',
  'Website Design & DevelopmentWebsite Design & Development':
    process.env.GOOGLE_FORM_OPTION_WEBSITE ||
    'Website Design & DevelopmentWebsite Design & Development',
  'Mobile App Development': 'Mobile App Development',
  'IT Support & Technical Services': 'IT Support & Technical Services',
  'Solar Energy Solutions': 'Solar Energy Solutions',
};

export const GOOGLE_FORM_TIMEOUT_MS = 8000;
export const GOOGLE_FORM_MAX_MESSAGE_LENGTH = 4000;

/**
 * Strip unsafe ASCII control characters (preserving tabs/newlines when multiline is true),
 * normalize CRLF line endings, trim ends, and cap length.
 */
export function sanitizeInput(val: unknown, maxLen = 500, multiline = false): string {
  if (typeof val !== 'string') return '';
  let normalized = val.replace(/\r\n?/g, '\n');
  // Strip C0/C1 control characters (keep \n and \t temporarily, then strip/collapse cleanly)
  normalized = normalized.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, '');
  if (!multiline) {
    normalized = normalized.replace(/[\t\n]+/g, ' ');
  }
  return normalized.trim().slice(0, maxLen);
}

export function mapServiceToGoogleOption(siteService: string): string | null {
  const key = sanitizeInput(siteService, 150, false);
  if (!key) return null;
  return GOOGLE_FORM_SERVICE_MAP[key] ?? null;
}

export interface NormalizedEnquiryFields {
  name: string;
  phone: string;
  email: string;
  service: string;
  googleServiceOption: string | null;
  message: string;
  extrasBlock: string;
  formattedMessage: string;
}

function readField(
  body: Record<string, unknown>,
  legacyKey: string,
  semanticKey: string,
  maxLen: number,
  multiline = false
): string {
  const raw = body[legacyKey] !== undefined ? body[legacyKey] : body[semanticKey];
  return sanitizeInput(raw, maxLen, multiline);
}

export function normalizeEnquiryBody(body: Record<string, unknown>): NormalizedEnquiryFields {
  const name = readField(body, CONTACT_FORM_FIELDS.name, 'name', 120);
  const phone = readField(body, CONTACT_FORM_FIELDS.phone, 'phone', 30);
  const email = readField(body, CONTACT_FORM_FIELDS.email, 'email', 150);
  const service = readField(body, CONTACT_FORM_FIELDS.service, 'service', 120);
  const rawDetails =
    body[CONTACT_FORM_FIELDS.serviceDetails] !== undefined
      ? body[CONTACT_FORM_FIELDS.serviceDetails]
      : body.message;
  const message = sanitizeInput(rawDetails, 2000, true);

  const company = sanitizeInput(body.company, 120);
  const cctvCameras = readField(body, CONTACT_FORM_FIELDS.cctvCameras, 'cctvCameras', 50);
  const cctvRequirements = readField(
    body,
    CONTACT_FORM_FIELDS.cctvRequirements,
    'cctvRequirements',
    500,
    true
  );
  const address = readField(body, CONTACT_FORM_FIELDS.address, 'address', 300, true);
  const area = readField(body, CONTACT_FORM_FIELDS.area, 'area', 120);
  const pincode = readField(body, CONTACT_FORM_FIELDS.pincode, 'pincode', 20);
  const district = readField(body, CONTACT_FORM_FIELDS.district, 'district', 80);
  const state = readField(body, CONTACT_FORM_FIELDS.state, 'state', 40);
  const timeSlot = readField(body, CONTACT_FORM_FIELDS.timeSlot, 'timeSlot', 80);
  const referral = readField(body, CONTACT_FORM_FIELDS.referral, 'referral', 80);
  const newCustomer = readField(body, CONTACT_FORM_FIELDS.newCustomer, 'newCustomer', 80);

  const extras: string[] = [];
  if (email) extras.push(`Email: ${email}`);
  if (company) extras.push(`Company: ${company}`);
  if (cctvCameras) extras.push(`CCTV Cameras: ${cctvCameras}`);
  if (cctvRequirements && cctvRequirements !== message) {
    extras.push(`CCTV Requirements: ${cctvRequirements}`);
  }
  if (address) extras.push(`Address: ${address}`);
  if (area) extras.push(`Area: ${area}`);
  if (pincode) extras.push(`Pincode: ${pincode}`);

  const hasExplicitLocation =
    Boolean(address || area || pincode) ||
    (Boolean(district) && district !== 'Cachar (Silchar)') ||
    (Boolean(state) && state !== 'Assam');

  if (hasExplicitLocation && district) extras.push(`District: ${district}`);
  if (hasExplicitLocation && state) extras.push(`State: ${state}`);
  if (timeSlot) extras.push(`Preferred Time: ${timeSlot}`);
  if (referral) extras.push(`Referral: ${referral}`);
  if (newCustomer) extras.push(`Customer Type: ${newCustomer}`);

  const extrasBlock = extras.join('\n');
  let formattedMessage = '';
  if (extrasBlock && message) {
    formattedMessage = `${extrasBlock}\n\n${message}`;
  } else if (extrasBlock) {
    formattedMessage = extrasBlock;
  } else if (message) {
    formattedMessage = message;
  }

  formattedMessage = formattedMessage.slice(0, GOOGLE_FORM_MAX_MESSAGE_LENGTH);

  return {
    name,
    phone,
    email,
    service,
    googleServiceOption: mapServiceToGoogleOption(service),
    message,
    extrasBlock,
    formattedMessage,
  };
}

export function buildGoogleFormParams(fields: NormalizedEnquiryFields): URLSearchParams {
  const params = new URLSearchParams();
  params.set(GOOGLE_FORM_ENTRIES.name, fields.name);
  params.set(GOOGLE_FORM_ENTRIES.phone, fields.phone);
  params.set(GOOGLE_FORM_ENTRIES.service, fields.googleServiceOption ?? '');
  if (fields.formattedMessage) {
    params.set(GOOGLE_FORM_ENTRIES.message, fields.formattedMessage);
  }
  return params;
}
