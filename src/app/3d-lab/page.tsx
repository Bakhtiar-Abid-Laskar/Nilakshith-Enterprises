'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Hero3DView } from '@/components/three/Hero3DView';
import { Lazy3DRoot } from '@/components/three/Lazy3DRoot';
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

const ICON_ITEMS = [
  { slug: 'network-infrastructure', label: '01 / NETWORK' },
  { slug: 'cctv-security', label: '02 / CCTV' },
  { slug: 'website-design', label: '03 / WEBSITE' },
  { slug: 'mobile-app-development', label: '04 / MOBILE APP' },
  { slug: 'it-support', label: '05 / IT SUPPORT' },
  { slug: 'solar-energy', label: '06 / SOLAR' },
];

export default function ThreeDLabPage() {
  const canRun3D = useCanRun3D(true);
  const cctvRef = useRef<HTMLDivElement>(null);
  const solarRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [solarProgress, setSolarProgress] = useState(0.5);

  useEffect(() => {
    const onScroll = () => {
      const el = solarRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(Math.max(1 - rect.top / window.innerHeight, 0), 1);
      setSolarProgress(progress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <main id="main-content" className="ds-surface-paper">
      <Lazy3DRoot immediate />

      <section className="ds-section">
        <div className="ds-container" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          <div>
            <span className="ds-spec-caption">PHASE 2 — 3D LAB (NOINDEX)</span>
            <h1 className="ds-h1" style={{ marginTop: '8px' }}>
              The Connected Block &amp; R3F System
            </h1>
            <p className="ds-body" style={{ marginTop: '12px' }}>
              Single shared WebGL Canvas with drei Views, procedural Lightformer lighting,
              IntersectionObserver pause, DPR cap [1, 1.75], and pixel-aligned poster fallback.
            </p>
          </div>

          {/* 1. Hero 3D Scene */}
          <div className="ds-card-featured spec-frame">
            <span className="ds-spec-caption">FIG. 01 — HERO SCENE: THE CONNECTED BLOCK</span>
            <div style={{ maxWidth: '640px', marginInline: 'auto', width: '100%' }}>
              <Hero3DView emphasis="all" />
            </div>
          </div>

          {/* 2. Spotlights */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            <div className="ds-card-spec spec-frame">
              <span className="ds-spec-caption">FIG. 02 — CCTV SPOTLIGHT (POINTER TRACK)</span>
              <div ref={cctvRef} style={{ height: '260px', position: 'relative' }}>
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
            </div>

            <div className="ds-card-spec spec-frame">
              <span className="ds-spec-caption">FIG. 03 — SOLAR SPOTLIGHT (SCROLL SUN-ARC)</span>
              <div ref={solarRef} style={{ height: '260px', position: 'relative' }}>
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
            </div>
          </div>

          {/* 3. Closing CTA Ink Band */}
          <div className="ds-surface-ink ds-card-featured" style={{ borderColor: 'transparent' }}>
            <span className="ds-spec-caption">FIG. 04 — CLOSING CTA ASSEMBLED OBJECTS</span>
            <div ref={ctaRef} style={{ height: '220px', position: 'relative' }}>
              {canRun3D && (
                <DynamicView
                  track={ctaRef as React.RefObject<HTMLElement>}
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
          </div>

          {/* 4. Pre-rendered 3D Service Icons */}
          <div>
            <span className="ds-spec-caption">FIG. 05 — 6 PRE-RENDERED 3D ISOMETRIC ICONS</span>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                gap: '16px',
                marginTop: '16px',
              }}
            >
              {ICON_ITEMS.map((item) => (
                <div key={item.slug} className="ds-card-spec" style={{ alignItems: 'center' }}>
                  <Image
                    src={`/assets/img/3d/icon-${item.slug}.webp`}
                    alt={item.label}
                    width={160}
                    height={160}
                    style={{ width: '120px', height: '120px', objectFit: 'contain' }}
                  />
                  <span className="ds-spec-caption">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
