export const MOTION = {
  durations: {
    instant: 0.2,
    fast: 0.45,
    base: 0.65,
    slow: 0.85,
    wipe: 0.72,
    counter: 1.15,
  },
  ease: {
    out: [0.22, 1, 0.36, 1] as const,
    gsap: 'power3.out',
    css: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  stagger: {
    tight: 0.08,
    base: 0.1,
    strip: 0.09,
    item: 0.12,
  },
  distances: {
    desktopY: 32,
    mobileY: 18,
    x: 28,
    parallaxSlow: 24,
    parallaxLight: 10,
  },
  viewport: {
    once: true,
    amount: 0.2,
  },
  stripColors: [
    'var(--stripe-1)',
    'var(--stripe-2)',
    'var(--stripe-3)',
    'var(--stripe-4)',
    'var(--stripe-5)',
  ] as const,
} as const;

export type StripAccentIndex = 0 | 1 | 2 | 3 | 4;

export function getStripAccentColor(index: number): string {
  const idx = ((index % MOTION.stripColors.length) + MOTION.stripColors.length) % MOTION.stripColors.length;
  return MOTION.stripColors[idx];
}
