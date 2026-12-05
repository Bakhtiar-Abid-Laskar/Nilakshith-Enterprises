'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { ServiceEmphasis } from './ConnectedBlockScene';
import { useCanRun3D } from './SceneCanvas';

const DynamicView = dynamic(() => import('@react-three/drei').then((m) => m.View), {
  ssr: false,
});
const DynamicConnectedBlock = dynamic(
  () => import('./ConnectedBlockScene').then((m) => m.ConnectedBlockScene),
  { ssr: false }
);
const DynamicPerspectiveCamera = dynamic(
  () => import('@react-three/drei').then((m) => m.PerspectiveCamera),
  { ssr: false }
);

interface Hero3DViewProps {
  emphasis?: ServiceEmphasis;
  posterSrc?: string;
  caption?: string;
}

export function Hero3DView({
  emphasis = 'all',
  posterSrc = '/assets/img/3d/hero-connected-block-poster.webp',
  caption = 'Isometric 3D block showing Nilakshith Enterprise network rack, CCTV dome camera, solar panels, and web/app screen linked by signal lines.',
}: Hero3DViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canRun3D = useCanRun3D();
  const [inView, setInView] = useState(true);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!canRun3D) return;
    const t = window.setTimeout(() => setCanvasReady(true), 350);
    return () => window.clearTimeout(t);
  }, [canRun3D]);

  return (
    <figure
      style={{
        margin: 0,
        position: 'relative',
        width: '100%',
        aspectRatio: '4 / 3',
        maxHeight: '480px',
      }}
    >
      <figcaption className="sr-only">{caption}</figcaption>
      <div
        ref={containerRef}
        aria-hidden="true"
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          borderRadius: 'var(--r-lg)',
        }}
      >
        {/* Pixel-aligned LCP poster image (stays visible behind transparent WebGL canvas) */}
        <img
          src={posterSrc}
          alt=""
          width={640}
          height={480}
          fetchPriority="high"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            opacity: canRun3D && canvasReady ? 0.01 : 1,
            transition: 'opacity 320ms cubic-bezier(0.2, 0.8, 0.2, 1)',
            pointerEvents: 'none',
          }}
        />

        {/* Shared-Canvas View */}
        {canRun3D && (
          <DynamicView
            track={containerRef as React.RefObject<HTMLElement>}
            style={{ position: 'absolute', inset: 0 }}
          >
            <DynamicPerspectiveCamera
              makeDefault
              position={[0, 2.6, 5.6]}
              rotation={[-0.366, 0, 0]}
              fov={35}
            />
            <DynamicConnectedBlock emphasis={emphasis} animate={inView} />
          </DynamicView>
        )}
      </div>
    </figure>
  );
}
