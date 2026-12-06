'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const DynamicSharedCanvas = dynamic(
  () => import('./SceneCanvas').then((m) => m.SharedSceneCanvas),
  { ssr: false }
);

export function Lazy3DRoot({ immediate = false }: { immediate?: boolean }) {
  const [mountCanvas, setMountCanvas] = useState(false);

  useEffect(() => {
    let mounted = false;
    const activate = () => {
      if (mounted) return;
      mounted = true;
      setMountCanvas(true);
      cleanup();
    };

    const events = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const;
    if (!immediate) {
      events.forEach((ev) => window.addEventListener(ev, activate, { once: true, passive: true }));
    }

    const timer = window.setTimeout(activate, immediate ? 80 : 8000);

    function cleanup() {
      window.clearTimeout(timer);
      if (!immediate) {
        events.forEach((ev) => window.removeEventListener(ev, activate));
      }
    }

    return cleanup;
  }, [immediate]);

  if (!mountCanvas) return null;
  return <DynamicSharedCanvas />;
}
