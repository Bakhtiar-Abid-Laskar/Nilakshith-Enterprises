/**
 * Single typed source of truth for the live Google Form entry.* field IDs.
 * Kept as-is per owner instruction; new service conditional details serialize
 * into existing text fields cleanly.
 */
export const GOOGLE_FORM_URL =
  process.env.GOOGLE_FORM_URL ||
  'https://docs.google.com/forms/d/e/1FAIpQLSdJ38JpziOKJ7DEL5AquCv7ao8jGfxm9RF2m8leQOoaCyuNaQ/formResponse';

export const CONTACT_FORM_FIELDS = {
  name: 'entry.2017955908',
  phone: 'entry.1532056414',
  email: 'entry.1876613078',
  service: 'entry.867996569',
  cctvCameras: 'entry.435521989',
  cctvRequirements: 'entry.2129940172',
  serviceDetails: 'entry.2021396544',
  address: 'entry.973863464',
  area: 'entry.729516900',
  pincode: 'entry.1573955057',
  district: 'entry.866563003',
  state: 'entry.513621642',
  timeSlot: 'entry.128483241',
  referral: 'entry.1990274724',
  newCustomer: 'entry.258092902',
} as const;

export type ContactFormFieldKey = keyof typeof CONTACT_FORM_FIELDS;
