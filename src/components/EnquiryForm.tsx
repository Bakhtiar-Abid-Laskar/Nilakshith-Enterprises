'use client';

import { useEffect, useRef, useState } from 'react';
import { CONTACT_FORM_FIELDS } from '@/content/contactFormFields';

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
  email?: string;
  service?: string;
  networkRequirements?: string;
  cctvCameras?: string;
  websiteType?: string;
  websiteRequirements?: string;
  appPlatform?: string;
  appRequirements?: string;
  itSupportType?: string;
  itSupportRequirements?: string;
  solarType?: string;
  solarPremises?: string;
  address?: string;
  pincode?: string;
}

export function EnquiryForm({ defaultService = '' }: EnquiryFormProps) {
  const formLoadedAtRef = useRef<number>(0);
  const [service, setService] = useState(defaultService);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // Network Infrastructure
  const [networkRequirements, setNetworkRequirements] = useState('');

  // CCTV & Security
  const [cctvCameras, setCctvCameras] = useState('');
  const [cctvRequirements, setCctvRequirements] = useState('');

  // Website Design & Development
  const [websiteType, setWebsiteType] = useState('');
  const [hasExistingDomain, setHasExistingDomain] = useState('No');
  const [websiteRequirements, setWebsiteRequirements] = useState('');

  // Mobile App Development
  const [appPlatform, setAppPlatform] = useState('');
  const [appType, setAppType] = useState('Business App');
  const [appRequirements, setAppRequirements] = useState('');

  // IT Support & Technical Services
  const [itSupportType, setItSupportType] = useState('');
  const [itSupportRequirements, setItSupportRequirements] = useState('');

  // Solar Energy Solutions
  const [solarType, setSolarType] = useState('');
  const [solarPremises, setSolarPremises] = useState('');
  const [solarMonthlyBill, setSolarMonthlyBill] = useState('');

  // Address (on-site services only) & optional preferences
  const [address, setAddress] = useState('');
  const [area, setArea] = useState('');
  const [pincode, setPincode] = useState('');
  const [district, setDistrict] = useState('Cachar (Silchar)');
  const [timeSlot, setTimeSlot] = useState('');
  const [referral, setReferral] = useState('');
  const [newCustomer, setNewCustomer] = useState('');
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
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address';
    }
    if (!service) {
      next.service = 'Please select a service';
    }
    if (
      service === 'Network Infrastructure & IT Solutions' &&
      !networkRequirements.trim()
    ) {
      next.networkRequirements = 'Please describe your network infrastructure requirements';
    }
    if (service === 'CCTV & Security Surveillance Solutions') {
      const camCount = Number(cctvCameras);
      if (!cctvCameras || Number.isNaN(camCount) || camCount < 1 || camCount > 100) {
        next.cctvCameras = 'Please enter a valid number of cameras (min 1)';
      }
    }
    if (service === 'Website Design & Development') {
      if (!websiteType) next.websiteType = 'Please select a website type';
      if (!websiteRequirements.trim()) {
        next.websiteRequirements = 'Please describe your website requirements';
      }
    }
    if (service === 'Mobile App Development') {
      if (!appPlatform) next.appPlatform = 'Please select a target platform';
      if (!appRequirements.trim()) {
        next.appRequirements = 'Please describe your mobile app requirements';
      }
    }
    if (service === 'IT Support & Technical Services') {
      if (!itSupportType) next.itSupportType = 'Please select an IT support type';
      if (!itSupportRequirements.trim()) {
        next.itSupportRequirements = 'Please describe your IT support requirements';
      }
    }
    if (service === 'Solar Energy Solutions') {
      if (!solarType) next.solarType = 'Please select a solar system type';
      if (!solarPremises) next.solarPremises = 'Please select residential or commercial';
    }
    if (isOnsiteService) {
      if (!address.trim()) {
        next.address = 'Please enter your installation address';
      }
      if (!/^[0-9]{6}$/.test(pincode.trim())) {
        next.pincode = 'Please enter a valid 6-digit Pincode';
      }
    } else if (pincode.trim() && !/^[0-9]{6}$/.test(pincode.trim())) {
      next.pincode = 'Please enter a valid 6-digit Pincode';
    }
    return next;
  };

  const buildServiceDetails = (): string => {
    const note = message.trim() ? `Message: ${message.trim()}` : '';
    if (service === 'Network Infrastructure & IT Solutions') {
      return [networkRequirements.trim(), note].filter(Boolean).join(' | ');
    }
    if (service === 'Website Design & Development') {
      return [
        `Website Type: ${websiteType}`,
        `Existing Domain: ${hasExistingDomain}`,
        `Requirements: ${websiteRequirements.trim()}`,
        note,
      ]
        .filter(Boolean)
        .join(' | ');
    }
    if (service === 'Mobile App Development') {
      return [
        `Platform: ${appPlatform}`,
        `App Type: ${appType}`,
        `Requirements: ${appRequirements.trim()}`,
        note,
      ]
        .filter(Boolean)
        .join(' | ');
    }
    if (service === 'IT Support & Technical Services') {
      return [
        `Support Type: ${itSupportType}`,
        `Requirements: ${itSupportRequirements.trim()}`,
        note,
      ]
        .filter(Boolean)
        .join(' | ');
    }
    if (service === 'Solar Energy Solutions') {
      return [
        `Solar System: ${solarType}`,
        `Premises: ${solarPremises}`,
        solarMonthlyBill.trim() ? `Monthly Bill: ${solarMonthlyBill.trim()}` : '',
        note,
      ]
        .filter(Boolean)
        .join(' | ');
    }
    return note;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setServerError(
        'You appear to be offline. Please check your connection or call +91 97068 17032.'
      );
      setSubmitState('error');
      return;
    }

    setSubmitting(true);
    setServerError('');

    const cctvNote = [cctvRequirements.trim(), message.trim() ? `Message: ${message.trim()}` : '']
      .filter(Boolean)
      .join(' | ');

    const payload: Record<string, string | number> = {
      website_url: websiteUrl,
      _form_ts: formLoadedAtRef.current || Date.now() - 2000,
      [CONTACT_FORM_FIELDS.name]: name.trim(),
      [CONTACT_FORM_FIELDS.phone]: phone.trim(),
      [CONTACT_FORM_FIELDS.email]: email.trim(),
      [CONTACT_FORM_FIELDS.service]: service,
      [CONTACT_FORM_FIELDS.cctvCameras]:
        service === 'CCTV & Security Surveillance Solutions' ? cctvCameras : '',
      [CONTACT_FORM_FIELDS.cctvRequirements]:
        service === 'CCTV & Security Surveillance Solutions' ? cctvNote : '',
      [CONTACT_FORM_FIELDS.serviceDetails]: buildServiceDetails(),
      [CONTACT_FORM_FIELDS.address]: isOnsiteService ? address.trim() : '',
      [CONTACT_FORM_FIELDS.area]: isOnsiteService ? area.trim() : '',
      [CONTACT_FORM_FIELDS.pincode]: isOnsiteService ? pincode.trim() : '',
      [CONTACT_FORM_FIELDS.district]: isOnsiteService ? district : 'Cachar (Silchar)',
      [CONTACT_FORM_FIELDS.state]: 'Assam',
      [CONTACT_FORM_FIELDS.timeSlot]: timeSlot,
      [CONTACT_FORM_FIELDS.referral]: referral,
      [CONTACT_FORM_FIELDS.newCustomer]: newCustomer,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setServerError(data.error || 'Could not submit enquiry. Please call +91 97068 17032.');
        setSubmitState('error');
      } else {
        setSubmitState('success');
      }
    } catch {
      setServerError('Network error submitting enquiry. Please call or WhatsApp +91 97068 17032.');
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

      {/* Core Fields */}
      <div className="form-section">
        <div className="form-row-two">
          <div className={`form-group${errors.name ? ' has-error' : ''}`}>
            <label htmlFor="form-name" className="form-label">
              Full Name <span className="required">*</span>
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
              Phone Number <span className="required">*</span>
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

        <div className="form-row-two">
          <div className={`form-group${errors.service ? ' has-error' : ''}`}>
            <label htmlFor="form-service" className="form-label">
              Required Service <span className="required">*</span>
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
        </div>

        {/* Conditional Service Fields */}
        {service === 'Network Infrastructure & IT Solutions' && (
          <div id="form-cond-networking" className="form-conditional-group">
            <div className={`form-group${errors.networkRequirements ? ' has-error' : ''}`}>
              <label htmlFor="form-networking-reqs" className="form-label">
                Network Infrastructure Requirements <span className="required">*</span>
              </label>
              <textarea
                id="form-networking-reqs"
                name={CONTACT_FORM_FIELDS.serviceDetails}
                className="form-textarea"
                placeholder="Describe LAN/WAN, Cat6 cabling, fiber splicing, server rack, or Wi-Fi needs..."
                value={networkRequirements}
                onChange={(e) => setNetworkRequirements(e.target.value)}
                aria-invalid={Boolean(errors.networkRequirements)}
                aria-describedby={errors.networkRequirements ? 'err-networking-reqs' : undefined}
              />
              {errors.networkRequirements && (
                <span id="err-networking-reqs" className="form-error-msg" role="alert">
                  {errors.networkRequirements}
                </span>
              )}
            </div>
          </div>
        )}

        {service === 'CCTV & Security Surveillance Solutions' && (
          <div id="form-cond-cctv" className="form-conditional-group">
            <div className={`form-group${errors.cctvCameras ? ' has-error' : ''}`}>
              <label htmlFor="form-cctv-cameras" className="form-label">
                Number of CCTV Cameras <span className="required">*</span>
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
            <div className="form-group">
              <label htmlFor="form-cctv-reqs" className="form-label">
                CCTV Installation Notes <span className="optional">(Optional)</span>
              </label>
              <textarea
                id="form-cctv-reqs"
                name={CONTACT_FORM_FIELDS.cctvRequirements}
                className="form-textarea"
                placeholder="Camera placement, IP vs HD, storage duration, or access control..."
                value={cctvRequirements}
                onChange={(e) => setCctvRequirements(e.target.value)}
              />
            </div>
          </div>
        )}

        {service === 'Website Design & Development' && (
          <div id="form-cond-website" className="form-conditional-group">
            <div className="form-row-two">
              <div className={`form-group${errors.websiteType ? ' has-error' : ''}`}>
                <label htmlFor="form-website-type" className="form-label">
                  Website Type <span className="required">*</span>
                </label>
                <select
                  id="form-website-type"
                  className="form-select"
                  value={websiteType}
                  onChange={(e) => setWebsiteType(e.target.value)}
                  aria-invalid={Boolean(errors.websiteType)}
                  aria-describedby={errors.websiteType ? 'err-website-type' : undefined}
                >
                  <option value="" disabled>
                    Choose website type...
                  </option>
                  <option value="Business">Business</option>
                  <option value="Corporate">Corporate</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="WordPress">WordPress</option>
                  <option value="Redesign">Redesign</option>
                  <option value="Other">Other</option>
                </select>
                {errors.websiteType && (
                  <span id="err-website-type" className="form-error-msg" role="alert">
                    {errors.websiteType}
                  </span>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="form-website-domain" className="form-label">
                  Existing Domain?
                </label>
                <select
                  id="form-website-domain"
                  className="form-select"
                  value={hasExistingDomain}
                  onChange={(e) => setHasExistingDomain(e.target.value)}
                >
                  <option value="No">No — need assistance</option>
                  <option value="Yes">Yes — I already have a domain</option>
                </select>
              </div>
            </div>
            <div className={`form-group${errors.websiteRequirements ? ' has-error' : ''}`}>
              <label htmlFor="form-website-reqs" className="form-label">
                Website Requirements <span className="required">*</span>
              </label>
              <textarea
                id="form-website-reqs"
                className="form-textarea"
                placeholder="Describe pages, features, design references, or timeline..."
                value={websiteRequirements}
                onChange={(e) => setWebsiteRequirements(e.target.value)}
                aria-invalid={Boolean(errors.websiteRequirements)}
                aria-describedby={errors.websiteRequirements ? 'err-website-reqs' : undefined}
              />
              {errors.websiteRequirements && (
                <span id="err-website-reqs" className="form-error-msg" role="alert">
                  {errors.websiteRequirements}
                </span>
              )}
            </div>
          </div>
        )}

        {service === 'Mobile App Development' && (
          <div id="form-cond-mobile-app" className="form-conditional-group">
            <div className="form-row-two">
              <div className={`form-group${errors.appPlatform ? ' has-error' : ''}`}>
                <label htmlFor="form-app-platform" className="form-label">
                  Target Platform <span className="required">*</span>
                </label>
                <select
                  id="form-app-platform"
                  className="form-select"
                  value={appPlatform}
                  onChange={(e) => setAppPlatform(e.target.value)}
                  aria-invalid={Boolean(errors.appPlatform)}
                  aria-describedby={errors.appPlatform ? 'err-app-platform' : undefined}
                >
                  <option value="" disabled>
                    Choose target platform...
                  </option>
                  <option value="Android">Android</option>
                  <option value="iOS">iOS</option>
                  <option value="Both (Cross-Platform)">Both (Android &amp; iOS)</option>
                </select>
                {errors.appPlatform && (
                  <span id="err-app-platform" className="form-error-msg" role="alert">
                    {errors.appPlatform}
                  </span>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="form-app-type" className="form-label">
                  App Category
                </label>
                <select
                  id="form-app-type"
                  className="form-select"
                  value={appType}
                  onChange={(e) => setAppType(e.target.value)}
                >
                  <option value="Business App">Business App</option>
                  <option value="E-commerce App">E-commerce App</option>
                  <option value="Booking / Service App">Booking / Service App</option>
                  <option value="Custom App">Custom App</option>
                </select>
              </div>
            </div>
            <div className={`form-group${errors.appRequirements ? ' has-error' : ''}`}>
              <label htmlFor="form-app-reqs" className="form-label">
                Mobile App Requirements <span className="required">*</span>
              </label>
              <textarea
                id="form-app-reqs"
                className="form-textarea"
                placeholder="Describe app features, user roles, integrations, or timeline..."
                value={appRequirements}
                onChange={(e) => setAppRequirements(e.target.value)}
                aria-invalid={Boolean(errors.appRequirements)}
                aria-describedby={errors.appRequirements ? 'err-app-reqs' : undefined}
              />
              {errors.appRequirements && (
                <span id="err-app-reqs" className="form-error-msg" role="alert">
                  {errors.appRequirements}
                </span>
              )}
            </div>
          </div>
        )}

        {service === 'IT Support & Technical Services' && (
          <div id="form-cond-it-support" className="form-conditional-group">
            <div className={`form-group${errors.itSupportType ? ' has-error' : ''}`}>
              <label htmlFor="form-it-support-type" className="form-label">
                Support Type <span className="required">*</span>
              </label>
              <select
                id="form-it-support-type"
                className="form-select"
                value={itSupportType}
                onChange={(e) => setItSupportType(e.target.value)}
                aria-invalid={Boolean(errors.itSupportType)}
                aria-describedby={errors.itSupportType ? 'err-it-support-type' : undefined}
              >
                <option value="" disabled>
                  Choose IT support type...
                </option>
                <option value="Office setup">Office setup</option>
                <option value="AMC">AMC (Annual Maintenance Contract)</option>
                <option value="Hardware">Hardware installation &amp; troubleshooting</option>
                <option value="Consultation">Technical consultation</option>
                <option value="Institutional">Institutional IT infrastructure</option>
              </select>
              {errors.itSupportType && (
                <span id="err-it-support-type" className="form-error-msg" role="alert">
                  {errors.itSupportType}
                </span>
              )}
            </div>
            <div className={`form-group${errors.itSupportRequirements ? ' has-error' : ''}`}>
              <label htmlFor="form-it-support-reqs" className="form-label">
                IT Support Requirements <span className="required">*</span>
              </label>
              <textarea
                id="form-it-support-reqs"
                className="form-textarea"
                placeholder="Describe number of systems, hardware issues, or ongoing maintenance needs..."
                value={itSupportRequirements}
                onChange={(e) => setItSupportRequirements(e.target.value)}
                aria-invalid={Boolean(errors.itSupportRequirements)}
                aria-describedby={errors.itSupportRequirements ? 'err-it-support-reqs' : undefined}
              />
              {errors.itSupportRequirements && (
                <span id="err-it-support-reqs" className="form-error-msg" role="alert">
                  {errors.itSupportRequirements}
                </span>
              )}
            </div>
          </div>
        )}

        {service === 'Solar Energy Solutions' && (
          <div id="form-cond-solar" className="form-conditional-group">
            <div className="form-row-two">
              <div className={`form-group${errors.solarType ? ' has-error' : ''}`}>
                <label htmlFor="form-solar-type" className="form-label">
                  Solar System Type <span className="required">*</span>
                </label>
                <select
                  id="form-solar-type"
                  className="form-select"
                  value={solarType}
                  onChange={(e) => setSolarType(e.target.value)}
                  aria-invalid={Boolean(errors.solarType)}
                  aria-describedby={errors.solarType ? 'err-solar-type' : undefined}
                >
                  <option value="" disabled>
                    Choose solar solution...
                  </option>
                  <option value="On-grid">On-grid Solar Power System</option>
                  <option value="Off-grid">Off-grid Solar Power System</option>
                  <option value="Hybrid">Hybrid Solar Solution</option>
                  <option value="Water pump">Solar Water Pump</option>
                  <option value="Street light">Solar Street Lighting</option>
                  <option value="Consultation">Solar Consultation</option>
                </select>
                {errors.solarType && (
                  <span id="err-solar-type" className="form-error-msg" role="alert">
                    {errors.solarType}
                  </span>
                )}
              </div>
              <div className={`form-group${errors.solarPremises ? ' has-error' : ''}`}>
                <label htmlFor="form-solar-premises" className="form-label">
                  Property Type <span className="required">*</span>
                </label>
                <select
                  id="form-solar-premises"
                  className="form-select"
                  value={solarPremises}
                  onChange={(e) => setSolarPremises(e.target.value)}
                  aria-invalid={Boolean(errors.solarPremises)}
                  aria-describedby={errors.solarPremises ? 'err-solar-premises' : undefined}
                >
                  <option value="" disabled>
                    Select residential or commercial...
                  </option>
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                </select>
                {errors.solarPremises && (
                  <span id="err-solar-premises" className="form-error-msg" role="alert">
                    {errors.solarPremises}
                  </span>
                )}
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="form-solar-bill" className="form-label">
                Approximate Monthly Electricity Bill <span className="optional">(Optional)</span>
              </label>
              <input
                type="text"
                id="form-solar-bill"
                className="form-input"
                placeholder="e.g. Rs. 3,500"
                value={solarMonthlyBill}
                onChange={(e) => setSolarMonthlyBill(e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Free-text Message (always available, optional) */}
        <div className="form-group" style={{ marginTop: '12px' }}>
          <label htmlFor="form-message" className="form-label">
            Message <span className="optional">(Optional)</span>
          </label>
          <textarea
            id="form-message"
            className="form-textarea"
            rows={2}
            placeholder="Any additional notes, site details, or questions..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      </div>

      {/* On-site Installation Address (shown only for on-site services) */}
      {isOnsiteService && (
        <div className="form-section" id="form-onsite-address">
          <h3 className="form-section-title">Site / Installation Address</h3>
          <div className={`form-group${errors.address ? ' has-error' : ''}`}>
            <label htmlFor="form-address" className="form-label">
              Complete Address <span className="required">*</span>
            </label>
            <textarea
              id="form-address"
              name={CONTACT_FORM_FIELDS.address}
              className="form-textarea"
              rows={2}
              placeholder="Building, Street, Landmark, Town/City"
              required
              autoComplete="street-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? 'err-address' : undefined}
            />
            {errors.address && (
              <span id="err-address" className="form-error-msg" role="alert">
                {errors.address}
              </span>
            )}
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
                Pincode <span className="required">*</span>
              </label>
              <input
                type="text"
                id="form-pincode"
                name={CONTACT_FORM_FIELDS.pincode}
                className="form-input"
                placeholder="788005"
                required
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

      {/* Optional More Details Disclosure */}
      <details className="ne-form-disclosure">
        <summary className="ne-form-disclosure__summary">
          More details (optional) — preferred call time &amp; referral
        </summary>
        <div className="ne-form-disclosure__body">
          <div className="form-row-two">
            <div className="form-group">
              <label htmlFor="form-timeslot" className="form-label">
                Preferred Time Slot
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
                How did you hear about us?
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

          <div className="form-group" style={{ marginTop: '8px' }}>
            <label className="form-label">Is this your first time using our services?</label>
            <input type="hidden" name={CONTACT_FORM_FIELDS.newCustomer} value={newCustomer} />
            <div className="ds-segmented" role="group" aria-label="Customer status">
              <button
                type="button"
                className="ds-segmented__btn"
                aria-pressed={newCustomer === 'Yes, I am a new customer'}
                onClick={() => setNewCustomer('Yes, I am a new customer')}
              >
                New Customer
              </button>
              <button
                type="button"
                className="ds-segmented__btn"
                aria-pressed={newCustomer === 'No, I am an existing customer'}
                onClick={() => setNewCustomer('No, I am an existing customer')}
              >
                Existing Customer
              </button>
            </div>
          </div>
        </div>
      </details>

      {submitState === 'error' && serverError && (
        <div
          className="form-error-banner"
          role="alert"
          style={{ marginBottom: '14px', color: 'var(--danger)', fontWeight: 600, fontSize: '0.9rem' }}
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
        <span className="btn-text">{submitting ? 'Submitting…' : 'Send Enquiry'}</span>
      </button>
    </form>
  );
}
