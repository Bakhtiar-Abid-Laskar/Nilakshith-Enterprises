'use client';

import { useEffect, useRef, useState } from 'react';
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

const ONSITE_SERVICES = new Set<string>([
  'Network Infrastructure & IT Solutions',
  'CCTV & Security Surveillance Solutions',
  'IT Support & Technical Services',
  'Solar Energy Solutions',
]);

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
  email?: string;
  cctvCameras?: string;
  pincode?: string;
}

export function EnquiryForm({ defaultService = '' }: EnquiryFormProps) {
  const formLoadedAtRef = useRef<number>(0);

  // Primary visible fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');

  // Optional secondary fields (collapsed under "More details (optional)")
  const [email, setEmail] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [referral, setReferral] = useState('');
  const [cctvCameras, setCctvCameras] = useState('');
  const [address, setAddress] = useState('');
  const [area, setArea] = useState('');
  const [pincode, setPincode] = useState('');
  const [district, setDistrict] = useState('Cachar (Silchar)');

  // Honeypot spam protection
  const [websiteUrl, setWebsiteUrl] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  const isOnsiteService = ONSITE_SERVICES.has(service);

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
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address';
    }
    if (service === 'CCTV & Security Surveillance Solutions' && cctvCameras.trim()) {
      const camCount = Number(cctvCameras);
      if (Number.isNaN(camCount) || camCount < 1 || camCount > 100) {
        next.cctvCameras = 'Please enter a camera count between 1 and 100';
      }
    }
    if (pincode.trim() && !/^[0-9]{6}$/.test(pincode.trim())) {
      next.pincode = 'Please enter a valid 6-digit Pincode';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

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
      [CONTACT_FORM_FIELDS.cctvCameras]:
        service === 'CCTV & Security Surveillance Solutions' ? cctvCameras.trim() : '',
      [CONTACT_FORM_FIELDS.cctvRequirements]:
        service === 'CCTV & Security Surveillance Solutions' ? trimmedMessage : '',
      [CONTACT_FORM_FIELDS.email]: email.trim(),
      [CONTACT_FORM_FIELDS.address]: isOnsiteService ? address.trim() : '',
      [CONTACT_FORM_FIELDS.area]: isOnsiteService ? area.trim() : '',
      [CONTACT_FORM_FIELDS.pincode]: isOnsiteService ? pincode.trim() : '',
      [CONTACT_FORM_FIELDS.district]: isOnsiteService && district ? district : 'Cachar (Silchar)',
      [CONTACT_FORM_FIELDS.state]: 'Assam',
      [CONTACT_FORM_FIELDS.timeSlot]: timeSlot,
      [CONTACT_FORM_FIELDS.referral]: referral,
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
          <div className="success-checkmark">
            <div className="checkmark-circle" />
            <div className="checkmark-stem" />
            <div className="checkmark-kick" />
          </div>
        </div>
        <h3 className="result-title">Enquiry Sent Successfully!</h3>
        <p className="result-desc">
          Thank you for reaching out. Our Silchar team will call you back shortly during business
          hours (Mon–Sat, 9 AM – 7 PM).
        </p>
        <button type="button" className="ds-btn ds-btn--secondary ds-btn--compact" onClick={resetForm}>
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form id="enquiry-form" className="enquiry-form" noValidate onSubmit={handleSubmit}>
      <h3 className="ne-form-heading">Let&apos;s discuss your project</h3>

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
              Phone <span className="required">*</span>
            </label>
            <input
              type="tel"
              id="form-phone"
              name={CONTACT_FORM_FIELDS.phone}
              className="form-input"
              placeholder="10-digit mobile number"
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
              Choose a service...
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
            placeholder="Share your requirements, site location, or questions..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      </div>

      {/* Optional More Details Disclosure */}
      <details id="form-more-details" className="ne-form-disclosure">
        <summary className="ne-form-disclosure__summary">
          More details (optional)
        </summary>
        <div className="ne-form-disclosure__body">
          <div className={`form-group${errors.email ? ' has-error' : ''}`}>
            <label htmlFor="form-email" className="form-label">
              Email <span className="optional">(Optional)</span>
            </label>
            <input
              type="email"
              id="form-email"
              name={CONTACT_FORM_FIELDS.email}
              className="form-input"
              placeholder="you@example.com"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'err-email' : undefined}
            />
            {errors.email && (
              <span id="err-email" className="form-error-msg" role="alert">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-row-two">
            <div className="form-group">
              <label htmlFor="form-timeslot" className="form-label">
                Preferred time slot <span className="optional">(Optional)</span>
              </label>
              <select
                id="form-timeslot"
                name={CONTACT_FORM_FIELDS.timeSlot}
                className="form-select"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
              >
                <option value="">Anytime</option>
                <option value="Morning (9am - 12pm)">Morning (9 AM - 12 PM)</option>
                <option value="Afternoon (12pm - 4pm)">Afternoon (12 PM - 4 PM)</option>
                <option value="Evening (4pm - 7pm)">Evening (4 PM - 7 PM)</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="form-referral" className="form-label">
                Referral source <span className="optional">(Optional)</span>
              </label>
              <select
                id="form-referral"
                name={CONTACT_FORM_FIELDS.referral}
                className="form-select"
                value={referral}
                onChange={(e) => setReferral(e.target.value)}
              >
                <option value="">Select (optional)</option>
                <option value="Google Search">Google Search</option>
                <option value="Social Media">Social Media</option>
                <option value="Friend/Referral">Friend/Referral</option>
                <option value="Local Advertisement">Local Advertisement</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {service === 'CCTV & Security Surveillance Solutions' && (
            <div className={`form-group${errors.cctvCameras ? ' has-error' : ''}`}>
              <label htmlFor="form-cctv-cameras" className="form-label">
                Approximate CCTV cameras <span className="optional">(Optional)</span>
              </label>
              <input
                type="number"
                id="form-cctv-cameras"
                name={CONTACT_FORM_FIELDS.cctvCameras}
                className="form-input"
                min={1}
                max={100}
                inputMode="numeric"
                placeholder="e.g. 4"
                value={cctvCameras}
                onChange={(e) => setCctvCameras(e.target.value)}
                aria-invalid={Boolean(errors.cctvCameras)}
                aria-describedby={errors.cctvCameras ? 'err-cctv-cameras' : undefined}
              />
              {errors.cctvCameras && (
                <span id="err-cctv-cameras" className="form-error-msg" role="alert">
                  {errors.cctvCameras}
                </span>
              )}
            </div>
          )}

          {isOnsiteService && (
            <div id="form-onsite-address" className="ne-form-disclosure__onsite">
              <div className="form-group">
                <label htmlFor="form-address" className="form-label">
                  Site address <span className="optional">(Optional)</span>
                </label>
                <textarea
                  id="form-address"
                  name={CONTACT_FORM_FIELDS.address}
                  className="form-textarea"
                  rows={2}
                  placeholder="Building, Street, Landmark, Town/City"
                  autoComplete="street-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>

              <div className="form-row-two">
                <div className="form-group">
                  <label htmlFor="form-area" className="form-label">
                    Area / Locality <span className="optional">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    id="form-area"
                    name={CONTACT_FORM_FIELDS.area}
                    className="form-input"
                    placeholder="e.g. Rangirkhari"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                  />
                </div>
                <div className={`form-group${errors.pincode ? ' has-error' : ''}`}>
                  <label htmlFor="form-pincode" className="form-label">
                    Pincode <span className="optional">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    id="form-pincode"
                    name={CONTACT_FORM_FIELDS.pincode}
                    className="form-input"
                    placeholder="788005"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    aria-invalid={Boolean(errors.pincode)}
                    aria-describedby={errors.pincode ? 'err-pincode' : undefined}
                  />
                  {errors.pincode && (
                    <span id="err-pincode" className="form-error-msg" role="alert">
                      {errors.pincode}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="form-district" className="form-label">
                  District <span className="optional">(Optional)</span>
                </label>
                <select
                  id="form-district"
                  name={CONTACT_FORM_FIELDS.district}
                  className="form-select"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                >
                  <option value="Cachar (Silchar)">Cachar (Silchar)</option>
                  <option value="Hailakandi">Hailakandi</option>
                  <option value="Karimganj (Sribhumi)">Karimganj (Sribhumi)</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </details>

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
        <span className="btn-text">{submitting ? 'Submitting…' : 'Submit Enquiry'}</span>
      </button>
    </form>
  );
}
