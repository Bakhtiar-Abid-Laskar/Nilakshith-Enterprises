'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const DynamicSharedCanvas = dynamic(
  () => import('./SceneCanvas').then((m) => m.SharedSceneCanvas),
  { ssr: false }
);

export function Lazy3DRoot() {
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
    events.forEach((ev) => window.addEventListener(ev, activate, { once: true, passive: true }));

    const timer = window.setTimeout(activate, 8000);

    function cleanup() {
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, activate));
    }

    return cleanup;
  }, []);

  if (!mountCanvas) return null;
  return <DynamicSharedCanvas />;
}
