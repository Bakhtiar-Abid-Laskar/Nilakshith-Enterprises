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
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setMountCanvas(true), { timeout: 900 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setMountCanvas(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  if (!mountCanvas) return null;
  return <DynamicSharedCanvas />;
}
