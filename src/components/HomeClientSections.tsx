'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useCanRun3D } from '@/components/three/SceneCanvas';

const DynamicView = dynamic(() => import('@react-three/drei').then((m) => m.View), {
  ssr: false,
});
const DynamicPerspectiveCamera = dynamic(
  () => import('@react-three/drei').then((m) => m.PerspectiveCamera),
  { ssr: false }
);
const DynamicCctvSpotlight = dynamic(
  () => import('@/components/three/SpotlightScenes').then((m) => m.CctvSpotlightScene),
  { ssr: false }
);
const DynamicSolarSpotlight = dynamic(
  () => import('@/components/three/SpotlightScenes').then((m) => m.SolarSpotlightScene),
  { ssr: false }
);
const DynamicClosingCta = dynamic(
  () => import('@/components/three/SpotlightScenes').then((m) => m.ClosingCtaObjectsScene),
  { ssr: false }
);

export function SignalProcessPath() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [drawPct, setDrawPct] = useState(1);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(Math.max((window.innerHeight - rect.top) / (window.innerHeight * 0.7), 0.25), 1);
      setDrawPct(progress);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dashLen = 1000;
  const dashOffset = dashLen * (1 - drawPct);

  return (
    <div ref={wrapRef} className="ne-process-wrap">
      <svg
        className="ne-process-svg"
        viewBox="0 0 1000 32"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          x1="166"
          y1="16"
          x2="834"
          y2="16"
          stroke="#D7E0EA"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <line
          x1="166"
          y1="16"
          x2="834"
          y2="16"
          stroke="var(--blue-500)"
          strokeWidth="2.5"
          strokeDasharray={dashLen}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 120ms linear' }}
        />
        <circle cx="166" cy="16" r="6" fill="var(--blue-900)" stroke="var(--surface)" strokeWidth="2" />
        <circle cx="500" cy="16" r="6" fill="var(--blue-600)" stroke="var(--surface)" strokeWidth="2" />
        <circle cx="834" cy="16" r="6" fill="var(--cyan-accent)" stroke="var(--surface)" strokeWidth="2" />
      </svg>

      <div className="ne-process-grid">
        <div className="ne-process-step">
          <span className="ds-spec-caption" style={{ color: 'var(--blue-600)' }}>
            STEP 01 / 03
          </span>
          <h3 className="ds-h3" style={{ marginTop: '8px' }}>
            Consult
          </h3>
          <p className="ds-body" style={{ marginTop: '8px', fontSize: '0.9375rem' }}>
            Tell us what you need via enquiry form, phone, or WhatsApp and schedule a site visit in
            Silchar or Barak Valley.
          </p>
        </div>

        <div className="ne-process-step">
          <span className="ds-spec-caption" style={{ color: 'var(--blue-600)' }}>
            STEP 02 / 03
          </span>
          <h3 className="ds-h3" style={{ marginTop: '8px' }}>
            Install &amp; Deliver
          </h3>
          <p className="ds-body" style={{ marginTop: '8px', fontSize: '0.9375rem' }}>
            Our engineers handle structured installation, configuration, testing, and clean handover
            on time.
          </p>
        </div>

        <div className="ne-process-step">
          <span className="ds-spec-caption" style={{ color: 'var(--blue-600)' }}>
            STEP 03 / 03
          </span>
          <h3 className="ds-h3" style={{ marginTop: '8px' }}>
            Ongoing Support
          </h3>
          <p className="ds-body" style={{ marginTop: '8px', fontSize: '0.9375rem' }}>
            Count on our local Rangirkhari team for fast troubleshooting and Annual Maintenance
            Contracts (AMC).
          </p>
        </div>
      </div>
    </div>
  );
}

export function HomeSpotlights() {
  const canRun3D = useCanRun3D();
  const cctvRef = useRef<HTMLDivElement>(null);
  const solarRef = useRef<HTMLDivElement>(null);
  const [solarProgress, setSolarProgress] = useState(0.5);

  useEffect(() => {
    const onScroll = () => {
      const el = solarRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setSolarProgress(Math.min(Math.max(1 - rect.top / window.innerHeight, 0), 1));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        marginTop: '28px',
      }}
    >
      <div className="ds-card-spec spec-frame">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="ds-spec-caption">FIG. 02 — CCTV SURVEILLANCE</span>
          <Link href="/cctv-security" className="ds-link-arrow" style={{ fontSize: '0.85rem' }}>
            Explore CCTV →
          </Link>
        </div>
        <div ref={cctvRef} style={{ height: '220px', position: 'relative' }}>
          <Image
            src="/assets/img/3d/icon-cctv-security.webp"
            alt="CCTV Surveillance 3D spotlight"
            width={220}
            height={220}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              pointerEvents: 'none',
            }}
          />
          {canRun3D && (
            <DynamicView
              track={cctvRef as React.RefObject<HTMLElement>}
              style={{ position: 'absolute', inset: 0 }}
            >
              <DynamicPerspectiveCamera
                makeDefault
                position={[0, 0.85, 3.3]}
                rotation={[-0.223, 0, 0]}
                fov={36}
              />
              <DynamicCctvSpotlight />
            </DynamicView>
          )}
        </div>
        <p className="ds-body" style={{ fontSize: '0.9rem' }}>
          IP &amp; HD camera systems, NVR storage, remote mobile viewing, and scheduled CCTV AMC.
        </p>
      </div>

      <div className="ds-card-spec spec-frame">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="ds-spec-caption">FIG. 03 — SOLAR ENERGY</span>
          <Link href="/solar-energy" className="ds-link-arrow" style={{ fontSize: '0.85rem' }}>
            Explore Solar →
          </Link>
        </div>
        <div ref={solarRef} style={{ height: '220px', position: 'relative' }}>
          <Image
            src="/assets/img/3d/icon-solar-energy.webp"
            alt="Solar Energy 3D spotlight"
            width={220}
            height={220}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              pointerEvents: 'none',
            }}
          />
          {canRun3D && (
            <DynamicView
              track={solarRef as React.RefObject<HTMLElement>}
              style={{ position: 'absolute', inset: 0 }}
            >
              <DynamicPerspectiveCamera
                makeDefault
                position={[0, 1.3, 4.0]}
                rotation={[-0.233, 0, 0]}
                fov={36}
              />
              <DynamicSolarSpotlight scrollProgress={solarProgress} />
            </DynamicView>
          )}
        </div>
        <p className="ds-body" style={{ fontSize: '0.9rem' }}>
          On-grid, off-grid, and hybrid solar installations engineered for homes and institutions.
        </p>
      </div>
    </div>
  );
}

export function ClosingCtaVisual() {
  const canRun3D = useCanRun3D();
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} style={{ height: '160px', position: 'relative', marginTop: '16px' }}>
      {canRun3D && (
        <DynamicView
          track={ref as React.RefObject<HTMLElement>}
          style={{ position: 'absolute', inset: 0 }}
        >
          <DynamicPerspectiveCamera
            makeDefault
            position={[0, 0.9, 4.4]}
            rotation={[-0.202, 0, 0]}
            fov={36}
          />
          <DynamicClosingCta />
        </DynamicView>
      )}
    </div>
  );
}
