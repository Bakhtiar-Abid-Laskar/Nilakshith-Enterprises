'use client';

import { useEffect, useState } from 'react';

export function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setHidden(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <div id="preloader" className="preloader" aria-hidden="true">
      <div className="preloader__spinner" />
    </div>
  );
}
