export const MOTION = {
  durations: {
    press: 0.12,
    instant: 0.12,
    fast: 0.16,
    base: 0.24,
    wipe: 0.38,
    slow: 0.48,
    counter: 0.8,
  },
  ease: {
    /** Emil Kowalski crisp UI ease-out */
    out: [0.23, 1, 0.32, 1] as const,
    drawerEase: [0.32, 0.72, 0, 1] as const,
    css: 'cubic-bezier(0.23, 1, 0.32, 1)',
    drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
  },
  stagger: {
    tight: 0.04,
    base: 0.04,
    strip: 0.045,
    item: 0.04,
    maxDelay: 0.24,
  },
  distances: {
    desktopY: 16,
    mobileY: 10,
    x: 12,
  },
  viewport: {
    once: true,
    amount: 0.12,
  },
  stripColors: [
    'var(--stripe-1)',
    'var(--stripe-2)',
    'var(--stripe-3)',
    'var(--stripe-4)',
    'var(--stripe-5)',
  ] as const,
} as const;

export function getStripAccentColor(index: number): string {
  const palette = MOTION.stripColors;
  return palette[Math.abs(index) % palette.length];
}

/** True during SSR and in real browsers; false in jsdom test environments lacking IO. */
export function hasBrowserIntersectionObserver(): boolean {
  return typeof window === 'undefined' || typeof IntersectionObserver !== 'undefined';
}
