'use client';

import { AnimatePresence, m } from 'motion/react';
import { useEffect, useRef } from 'react';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { subscribeScroll, useScrollProgress } from '@/hooks/useScrollProgress';
import { MOTION } from '@/lib/motion';

const RING_RADIUS = 19;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function ScrollToTop() {
  const { isScrolled: visible } = useScrollProgress(400, 400);
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const arcRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (!visible) return;
    return subscribeScroll((snap) => {
      if (arcRef.current) {
        arcRef.current.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - snap.progress));
      }
    });
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          className="ne-scroll-top is-visible"
          aria-label="Scroll to top"
          onClick={() => scrollTo(0, 0)}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 8 }}
          transition={{ duration: reducedMotion ? 0.14 : 0.2, ease: MOTION.ease.out }}
          whileHover={reducedMotion ? undefined : { y: -2 }}
          whileTap={reducedMotion ? undefined : { scale: 0.97 }}
        >
          <svg
            className="ne-scroll-top__ring"
            width="46"
            height="46"
            viewBox="0 0 46 46"
            aria-hidden="true"
          >
            <circle className="ne-scroll-top__track" cx="23" cy="23" r={RING_RADIUS} />
            <circle
              ref={arcRef}
              className="ne-scroll-top__arc"
              cx="23"
              cy="23"
              r={RING_RADIUS}
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE}
            />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m18 15-6-6-6 6" />
          </svg>
        </m.button>
      )}
    </AnimatePresence>
  );
}
