'use client';

import { Environment, Lightformer, PerformanceMonitor, View } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useEffect, useState } from 'react';

export function useCanRun3D(immediate = false): boolean {
  const [canRun, setCanRun] = useState(false);

  useEffect(() => {
    let activated = false;
    const checkAndEnable = () => {
      if (activated) return;
      activated = true;
      cleanup();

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
    };

    const events = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const;
    if (!immediate) {
      events.forEach((ev) =>
        window.addEventListener(ev, checkAndEnable, { once: true, passive: true })
      );
    }
    const timer = window.setTimeout(checkAndEnable, immediate ? 120 : 8000);

    function cleanup() {
      window.clearTimeout(timer);
      if (!immediate) {
        events.forEach((ev) => window.removeEventListener(ev, checkAndEnable));
      }
    }

    return cleanup;
  }, [immediate]);

  return canRun;
}

export function SharedSceneCanvas() {
  const [dpr, setDpr] = useState(1.5);
  const canRun3D = useCanRun3D(true);

  if (!canRun3D) return null;

  return (
    <Canvas
      dpr={[1, Math.min(dpr, 1.75)]}
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 20,
      }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      shadows="percentage"
    >
      <PerformanceMonitor
        onDecline={() => {
          if (dpr > 1) setDpr(1);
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
