'use client';

import { useEffect, useRef, useState } from 'react';

export interface ScrollState {
  progress: number;
  scrollY: number;
  direction: 'up' | 'down';
  isScrolled: boolean;
  velocity: number;
}

export function useScrollProgress(scrollThreshold = 24): ScrollState {
  const [state, setState] = useState<ScrollState>({
    progress: 0,
    scrollY: 0,
    direction: 'up',
    isScrolled: false,
    velocity: 0,
  });

  const lastYRef = useRef(0);
  const lastTimeRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    lastYRef.current = window.scrollY;
    lastTimeRef.current = performance.now();

    const measure = () => {
      rafRef.current = 0;
      const y = window.scrollY;
      const now = performance.now();
      const dt = Math.max(now - lastTimeRef.current, 16);
      const dy = y - lastYRef.current;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
      const velocity = Math.min(Math.abs(dy / dt) * 16, 40);

      let direction: 'up' | 'down' = state.direction;
      if (dy > 4) direction = 'down';
      else if (dy < -4) direction = 'up';

      lastYRef.current = y;
      lastTimeRef.current = now;

      setState({
        progress,
        scrollY: y,
        direction: y <= 16 ? 'up' : direction,
        isScrolled: y > scrollThreshold,
        velocity,
      });
    };

    const onScroll = () => {
      if (rafRef.current === 0) {
        rafRef.current = window.requestAnimationFrame(measure);
      }
    };

    const initTimer = window.requestAnimationFrame(measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(initTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current !== 0) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollThreshold]);

  return state;
}
