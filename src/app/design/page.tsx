import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Design System — Nilakshith Enterprise',
  description: 'Internal Signal Line design system tokens, typography, buttons, cards, and form controls.',
  robots: { index: false, follow: false },
};

const SWATCHES = [
  { name: '--ink-950', hex: '#0A1020', fg: '#F7F5F0', ratio: '17.4:1 on paper' },
  { name: '--ink-900', hex: '#0F1830', fg: '#F7F5F0', ratio: '16.15:1 on paper' },
  { name: '--ink-700', hex: '#26324F', fg: '#F7F5F0', ratio: '11.67:1 on paper' },
  { name: '--blue-600', hex: '#1A4FBF', fg: '#FFFFFF', ratio: '7.21:1 white text' },
  { name: '--blue-500', hex: '#2F6BEA', fg: '#0A1020', ratio: 'Accent hover' },
  { name: '--blue-100', hex: '#E6EEFD', fg: '#0A1020', ratio: 'Soft highlight' },
  { name: '--sun-500', hex: '#F5A524', fg: '#0A1020', ratio: '9.29:1 ink text' },
  { name: '--paper', hex: '#F7F5F0', fg: '#0A1020', ratio: 'Warm primary canvas' },
  { name: '--paper-2', hex: '#EEEBE3', fg: '#0A1020', ratio: 'Secondary canvas' },
  { name: '--wa-green', hex: '#25D366', fg: '#0A1020', ratio: '9.56:1 ink text' },
];

export default function DesignSystemPage() {
  return (
    <main id="main-content" className="ds-surface-paper">
      <section className="ds-section">
        <div className="ds-container" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="ds-spec-caption">SPEC 00 — SIGNAL LINE DESIGN SYSTEM (NOINDEX)</span>
            <h1 className="ds-h1">Signal Line Tokens &amp; Components</h1>
            <p className="ds-body">
              Internal specimen route verifying warm paper surfaces, ink typography, WCAG AA/AAA
              contrast pairs, button states, three distinct card archetypes, and form controls.
            </p>
            <div className="signal-line-rule" aria-hidden="true">
              <span className="signal-node" />
              <span className="signal-line-rule__track">
                <span className="signal-line-rule__pulse" />
              </span>
              <span className="signal-node signal-node--amber" />
            </div>
          </div>

          {/* 1. Color Palette */}
          <section aria-labelledby="ds-colors-heading">
            <h2 id="ds-colors-heading" className="ds-h2" style={{ marginBottom: '20px' }}>
              Color Palette
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
                gap: '16px',
              }}
            >
              {SWATCHES.map((s) => (
                <div
                  key={s.name}
                  className="ds-card-spec"
                  style={{ padding: 0, overflow: 'hidden' }}
                >
                  <div
                    style={{
                      backgroundColor: s.hex,
                      color: s.fg,
                      padding: '24px 16px',
                      fontFamily: 'var(--font-mono-spec)',
                      fontSize: '0.8125rem',
                    }}
                  >
                    {s.hex}
                  </div>
                  <div style={{ padding: '12px 16px' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>{s.name}</div>
                    <div className="ds-spec-caption" style={{ marginTop: '4px' }}>
                      {s.ratio}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Typography */}
          <section aria-labelledby="ds-type-heading" className="ds-card-spec spec-frame">
            <span className="ds-spec-caption">FIG. 01 — TYPOGRAPHY SCALE</span>
            <h2 id="ds-type-heading" className="ds-h2">
              Bricolage Grotesque Display
            </h2>
            <p className="ds-h3">Heading 3 — Instrument &amp; Bricolage Pairing</p>
            <p className="ds-body">
              Body copy set in Instrument Sans (16–18px, 1.6 line-height, 68ch max measure) for
              comfortable long-form reading across desktop and mobile viewports.
            </p>
            <p className="ds-spec-caption">
              JETBRAINS MONO — FIG. 01 · 01 / 06 · MON–SAT 9–7 IST · SILCHAR 788005
            </p>
          </section>

          {/* 3. Buttons */}
          <section aria-labelledby="ds-buttons-heading">
            <h2 id="ds-buttons-heading" className="ds-h2" style={{ marginBottom: '20px' }}>
              Buttons &amp; Interactive States
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
              <button type="button" className="ds-btn ds-btn--primary">
                Get a Free Quote
              </button>
              <button type="button" className="ds-btn ds-btn--whatsapp">
                WhatsApp Us
              </button>
              <button type="button" className="ds-btn ds-btn--secondary">
                Secondary Outline
              </button>
              <button type="button" className="ds-btn ds-btn--primary" disabled>
                Disabled
              </button>
              <a href="#ds-cards-heading" className="ds-link-arrow">
                Explore Services →
              </a>
            </div>
          </section>

          {/* 4. Three Distinct Card Types */}
          <section aria-labelledby="ds-cards-heading">
            <h2 id="ds-cards-heading" className="ds-h2" style={{ marginBottom: '20px' }}>
              Three Card Archetypes
            </h2>
            <div style={{ display: 'grid', gap: '20px' }}>
              <article className="ds-card-featured">
                <span className="ds-spec-caption">01 / FEATURED ARCHETYPE</span>
                <h3 className="ds-h3">Network Infrastructure &amp; IT Solutions</h3>
                <p className="ds-body">
                  Asymmetric featured tile with elevated multi-layer shadow and clear hierarchy.
                </p>
              </article>

              <article className="ds-card-list-row">
                <span className="ds-spec-caption">02 / LIST-ROW</span>
                <div>
                  <h3 className="ds-h3">CCTV &amp; Security Surveillance Solutions</h3>
                  <p className="ds-body">Hairline-delimited editorial row without boxed clutter.</p>
                </div>
                <span className="ds-link-arrow">Inspect →</span>
              </article>

              <article className="ds-card-spec spec-frame">
                <span className="ds-spec-caption">03 / SPEC CARD</span>
                <h3 className="ds-h3">Solar Energy Solutions</h3>
                <p className="ds-body">
                  Technical spec card with crisp 8px radius and corner engineering ticks.
                </p>
              </article>
            </div>
          </section>

          {/* 5. Form Controls */}
          <section aria-labelledby="ds-forms-heading" className="ds-card-featured">
            <h2 id="ds-forms-heading" className="ds-h2">
              Form Controls
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '20px',
              }}
            >
              <div className="ds-field">
                <label htmlFor="ds-sample-name" className="ds-label">
                  Full Name
                </label>
                <input
                  id="ds-sample-name"
                  type="text"
                  className="ds-input"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="ds-field ds-field--error">
                <label htmlFor="ds-sample-phone" className="ds-label">
                  Phone Number (Error State)
                </label>
                <input
                  id="ds-sample-phone"
                  type="tel"
                  className="ds-input"
                  defaultValue="1234"
                  aria-invalid="true"
                />
                <span className="ds-field__error">Please enter a valid 10-digit Indian number</span>
              </div>

              <div className="ds-field">
                <span className="ds-label">Customer Status (Segmented)</span>
                <div className="ds-segmented" role="group" aria-label="Customer Status">
                  <button type="button" className="ds-segmented__btn" aria-pressed="true">
                    New Customer
                  </button>
                  <button type="button" className="ds-segmented__btn" aria-pressed="false">
                    Existing
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
