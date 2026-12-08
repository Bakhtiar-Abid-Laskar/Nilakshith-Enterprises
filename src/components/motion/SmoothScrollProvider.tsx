'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  type ReactNode,
} from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface SmoothScrollContextValue {
  scrollTo: (target: number | string, offset?: number) => void;
  scrollToTop: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  scrollToTop: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  const scrollTo = useCallback(
    (target: number | string, offset = 0) => {
      if (typeof target === 'number') {
        window.scrollTo({
          top: Math.max(0, target + offset),
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
        return;
      }
      const el = document.querySelector(target);
      if (el instanceof HTMLElement) {
        const header = document.querySelector<HTMLElement>('.ne-header');
        const headerOffset = (header?.offsetHeight ?? 72) + 8;
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset + offset);
        window.scrollTo({
          top,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [reducedMotion]
  );

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  // Smooth anchor navigation with sticky header offset (no scroll-jacking)
  useEffect(() => {
    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href^="#"]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const rawHash = anchor.getAttribute('href');
      if (!rawHash || rawHash.length <= 1) return;

      const dest = document.getElementById(rawHash.slice(1));
      if (!dest) return;

      e.preventDefault();
      const header = document.querySelector<HTMLElement>('.ne-header');
      const offset = (header?.offsetHeight ?? 72) + 8;
      const top = Math.max(0, dest.getBoundingClientRect().top + window.scrollY - offset);
      window.scrollTo({
        top,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      if (window.location.hash !== rawHash) {
        window.history.pushState(null, '', rawHash);
      }
    };

    document.addEventListener('click', onAnchorClick);
    return () => {
      document.removeEventListener('click', onAnchorClick);
    };
  }, [reducedMotion]);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, scrollToTop }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
