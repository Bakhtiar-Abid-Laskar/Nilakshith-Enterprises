'use client';

import { Environment, Lightformer, PerformanceMonitor, View } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useEffect, useState } from 'react';

export function useCanRun3D(): boolean {
  const [canRun, setCanRun] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      const saveData = Boolean(conn?.saveData);

      let hasWebGL = false;
      try {
        const canvas = document.createElement('canvas');
        hasWebGL = Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext('webgl2') || canvas.getContext('webgl'))
        );
      } catch {
        hasWebGL = false;
      }

      if (!reducedMotion && !saveData && hasWebGL) {
        setCanRun(true);
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, []);

  return canRun;
}

export function SharedSceneCanvas({ eventSource }: { eventSource?: HTMLElement | null }) {
  const [dpr, setDpr] = useState(1.5);
  const [degraded, setDegraded] = useState(false);
  const canRun3D = useCanRun3D();

  if (!canRun3D || degraded) return null;

  return (
    <Canvas
      dpr={[1, Math.min(dpr, 1.75)]}
      eventSource={eventSource ?? undefined}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 5,
      }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      shadows
    >
      <PerformanceMonitor
        onDecline={() => {
          if (dpr > 1) setDpr(1);
          else setDegraded(true);
        }}
      />
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={1.45} castShadow color="#FFF8EC" />
      <directionalLight position={[-4, 2, -3]} intensity={0.45} color="#E6EEFD" />
      {/* Pure procedural Lightformer Environment (zero external HDRI CDN fetch) */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[4, 5, 3]}
          scale={[6, 4, 1]}
          color="#FFF3DB"
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          position={[-5, 2, -2]}
          scale={[5, 4, 1]}
          color="#E6EEFD"
          target={[0, 0, 0]}
        />
      </Environment>
      <View.Port />
    </Canvas>
  );
}
