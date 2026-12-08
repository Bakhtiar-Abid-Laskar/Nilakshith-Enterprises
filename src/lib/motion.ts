export const MOTION = {
  durations: {
    instant: 0.12,
    fast: 0.18,
    base: 0.28,
    slow: 0.38,
    wipe: 0.42,
    counter: 0.85,
  },
  ease: {
    /** Emil Kowalski crisp UI ease-out */
    out: [0.23, 1, 0.32, 1] as const,
    css: 'cubic-bezier(0.23, 1, 0.32, 1)',
    drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
  },
  stagger: {
    tight: 0.04,
    base: 0.06,
    strip: 0.05,
    item: 0.07,
  },
  distances: {
    desktopY: 16,
    mobileY: 10,
    x: 12,
  },
  viewport: {
    once: true,
    amount: 0.15,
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
