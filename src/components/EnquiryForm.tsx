'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CONTACT_FORM_FIELDS } from '@/content/contactFormFields';
import { SITE } from '@/content/site';

export const SERVICE_OPTIONS = [
  'Network Infrastructure & IT Solutions',
  'CCTV & Security Surveillance Solutions',
  'Website Design & Development',
  'Mobile App Development',
  'IT Support & Technical Services',
  'Solar Energy Solutions',
] as const;

const SERVICE_QUERY_ALIASES: Record<string, (typeof SERVICE_OPTIONS)[number]> = {
  network: 'Network Infrastructure & IT Solutions',
  'network-infrastructure': 'Network Infrastructure & IT Solutions',
  networking: 'Network Infrastructure & IT Solutions',
  cctv: 'CCTV & Security Surveillance Solutions',
  'cctv-security': 'CCTV & Security Surveillance Solutions',
  website: 'Website Design & Development',
  'website-design': 'Website Design & Development',
  web: 'Website Design & Development',
  'mobile-app': 'Mobile App Development',
  'mobile-app-development': 'Mobile App Development',
  app: 'Mobile App Development',
  'it-support': 'IT Support & Technical Services',
  it: 'IT Support & Technical Services',
  solar: 'Solar Energy Solutions',
  'solar-energy': 'Solar Energy Solutions',
};

interface EnquiryFormProps {
  defaultService?: string;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  service?: string;
}

export function EnquiryForm({ defaultService = '' }: EnquiryFormProps) {
  const formLoadedAtRef = useRef<number>(0);

  // Primary visible fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');

  // Honeypot spam protection
  const [websiteUrl, setWebsiteUrl] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [shaking, setShaking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const qService = params.get('service');
      if (qService) {
        const key = qService.trim().toLowerCase();
        const mapped = SERVICE_QUERY_ALIASES[key];
        if (mapped) {
          setService(mapped);
        } else if (SERVICE_OPTIONS.includes(qService as (typeof SERVICE_OPTIONS)[number])) {
          setService(qService);
        }
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name';
    }
    const digits = phone.replace(/\D/g, '');
    if (!(digits.length === 10 && /^[6-9]/.test(digits))) {
      next.phone = 'Please enter a valid 10-digit Indian mobile number';
    }
    if (!service) {
      next.service = 'Please select a service';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setShaking(false);
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => setShaking(true));
      } else {
        setShaking(true);
      }
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setServerError(
        `You appear to be offline. Please check your connection or call ${SITE.phoneDisplay}.`
      );
      setSubmitState('error');
      return;
    }

    setSubmitting(true);
    setServerError('');

    const trimmedMessage = message.trim();
    const payload: Record<string, string | number> = {
      website_url: websiteUrl,
      _form_ts: formLoadedAtRef.current || Date.now() - 2000,
      [CONTACT_FORM_FIELDS.name]: name.trim(),
      [CONTACT_FORM_FIELDS.phone]: phone.trim(),
      [CONTACT_FORM_FIELDS.service]: service,
      [CONTACT_FORM_FIELDS.serviceDetails]: trimmedMessage,
      [CONTACT_FORM_FIELDS.cctvCameras]: '',
      [CONTACT_FORM_FIELDS.cctvRequirements]:
        service === 'CCTV & Security Surveillance Solutions' ? trimmedMessage : '',
      [CONTACT_FORM_FIELDS.email]: '',
      [CONTACT_FORM_FIELDS.address]: '',
      [CONTACT_FORM_FIELDS.area]: '',
      [CONTACT_FORM_FIELDS.pincode]: '',
      [CONTACT_FORM_FIELDS.district]: 'Cachar (Silchar)',
      [CONTACT_FORM_FIELDS.state]: 'Assam',
      [CONTACT_FORM_FIELDS.timeSlot]: '',
      [CONTACT_FORM_FIELDS.referral]: '',
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setServerError(data.error || `Could not submit enquiry. Please call ${SITE.phoneDisplay}.`);
        setSubmitState('error');
      } else {
        setSubmitState('success');
      }
    } catch {
      setServerError(
        `Network error submitting enquiry. Please call or WhatsApp ${SITE.phoneDisplay}.`
      );
      setSubmitState('error');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitState('idle');
    setServerError('');
    setErrors({});
    formLoadedAtRef.current = Date.now();
  };

  if (submitState === 'success') {
    return (
      <div id="form-success-card" className="form-result-card" role="status" aria-live="polite">
        <div className="success-icon-wrapper">
          <svg
            className="ne-checkmark-svg"
            viewBox="0 0 52 52"
            width="42"
            height="42"
            aria-hidden="true"
          >
            <circle
              className="ne-checkmark-svg__circle"
              cx="26"
              cy="26"
              r="22"
              fill="none"
              strokeWidth="3"
            />
            <path
              className="ne-checkmark-svg__check"
              fill="none"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16 26.5 22.8 33 36.5 19.5"
            />
          </svg>
        </div>
        <h3 className="result-title">Enquiry Sent Successfully!</h3>
        <p className="result-desc">
          Thank you. Our Silchar team will review your enquiry and contact you during office hours
          (Monday to Saturday, 9 AM–7 PM IST).
        </p>
        <button type="button" className="ds-btn ds-btn--secondary ds-btn--compact" onClick={resetForm}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      id="enquiry-form"
      className={`enquiry-form${shaking ? ' is-shaking' : ''}`}
      noValidate
      onSubmit={handleSubmit}
      onAnimationEnd={() => setShaking(false)}
    >
      <h3 className="ne-form-heading">Tell us about your project</h3>

      <input
        type="text"
        name="website_url"
        value={websiteUrl}
        onChange={(e) => setWebsiteUrl(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
      />

      {/* Primary Essential Fields */}
      <div className="form-section">
        <div className="form-row-two">
          <div className={`form-group${errors.name ? ' has-error' : ''}`}>
            <label htmlFor="form-name" className="form-label">
              Full name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="form-name"
              name={CONTACT_FORM_FIELDS.name}
              className="form-input"
              placeholder="e.g. Rajesh Das"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'err-name' : undefined}
            />
            {errors.name && (
              <span id="err-name" className="form-error-msg" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className={`form-group${errors.phone ? ' has-error' : ''}`}>
            <label htmlFor="form-phone" className="form-label">
              Mobile number <span className="required">*</span>
            </label>
            <input
              type="tel"
              id="form-phone"
              name={CONTACT_FORM_FIELDS.phone}
              className="form-input"
              placeholder="Enter your 10-digit number"
              required
              autoComplete="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'err-phone' : undefined}
            />
            {errors.phone && (
              <span id="err-phone" className="form-error-msg" role="alert">
                {errors.phone}
              </span>
            )}
          </div>
        </div>

        <div className={`form-group${errors.service ? ' has-error' : ''}`}>
          <label htmlFor="form-service" className="form-label">
            Service needed <span className="required">*</span>
          </label>
          <select
            id="form-service"
            name={CONTACT_FORM_FIELDS.service}
            className="form-select"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'err-service' : undefined}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.service && (
            <span id="err-service" className="form-error-msg" role="alert">
              {errors.service}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="form-message" className="form-label">
            Message <span className="optional">(Optional)</span>
          </label>
          <textarea
            id="form-message"
            name={CONTACT_FORM_FIELDS.serviceDetails}
            className="form-textarea"
            rows={3}
            placeholder="What would you like help with? You can include your location."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      </div>

      {submitState === 'error' && serverError && (
        <div
          className="form-error-banner"
          role="alert"
          style={{ color: 'var(--danger)', fontWeight: 600, fontSize: '0.9375rem' }}
        >
          {serverError}
        </div>
      )}

      <button
        type="submit"
        className="ds-btn ds-btn--primary ds-btn--compact"
        style={{ width: '100%' }}
        disabled={submitting}
        aria-busy={submitting || undefined}
      >
        {submitting && <span className="btn-spinner" aria-hidden="true" />}
        <span className="btn-text">{submitting ? 'Sending…' : 'Send enquiry'}</span>
      </button>
      <p className="form-privacy-note">
        We’ll use your details to respond to this enquiry. See our{' '}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </form>
  );
}
