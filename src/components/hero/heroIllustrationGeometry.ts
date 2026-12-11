export interface HeroTimelineConfig {
  readonly cycleSec: number;
  readonly cascadeStartSec: number;
  readonly particleStaggerSec: number;
  readonly particleFlightSec: number;
}

/**
 * Single source of truth for the ~9-second story narrative:
 * 0.0-1.8s  Sun brightens, diagonal shafts fall onto solar panels
 * 1.1-3.2s  Panel surface sheen + diagonal glass glint + charge ring pulse
 * 2.1-5.8s  Particle cascades glide along painted conduits to CCTV, Web & Rack
 * 3.8-8.2s  Destination reactions trigger & idle softly (REC blink, Web click, Rack boot/LEDs)
 * 8.0-9.0s  Active beams/sweeps ease gently back before seamless loop restart
 */
export const HERO_TIMELINE: HeroTimelineConfig = {
  cycleSec: 9,
  cascadeStartSec: 2.1,
  particleStaggerSec: 0.35,
  particleFlightSec: 2.05,
} as const;

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface EnergyPath {
  readonly id: 'solar-to-cctv' | 'solar-to-web' | 'cctv-to-rack' | 'web-to-rack' | 'solar-to-web-outer';
  readonly d: string;
  readonly variant: 'warm' | 'cool';
  readonly cascadeDelaySec: number;
  readonly particleCount: number;
  readonly flightSec: number;
}

export interface SolarPanelCell {
  readonly id: string;
  readonly points: readonly [Point, Point, Point, Point];
}

export interface SunRaySpec {
  readonly id: string;
  readonly points: readonly [Point, Point, Point, Point];
  readonly durationSec: number;
  readonly delaySec: number;
  readonly peakOpacity: number;
}

export interface SolarSparkleSpec {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly delaySec: number;
  readonly durationSec: number;
}

export const HERO_VIEWBOX = {
  width: 840,
  height: 627,
  viewBox: '0 0 840 627',
} as const;

export function toSvgPoints(points: readonly Point[]): string {
  return points.map((p) => `${p.x},${p.y}`).join(' ');
}

export const SUN_GEOMETRY = {
  center: { x: 822, y: 24 } satisfies Point,
  coreRadius: 34,
  haloRadius: 96,
} as const;

export const SUN_BEAMS_CLIP_POLYGON: readonly Point[] = [
  { x: 735, y: 0 },
  { x: 840, y: 0 },
  { x: 840, y: 265 },
  { x: 717, y: 398 },
  { x: 678, y: 454 },
  { x: 655, y: 448 },
  { x: 614, y: 507 },
  { x: 562, y: 476 },
  { x: 548, y: 469 },
  { x: 497, y: 439 },
];

function buildRayQuad(xTopCenter: number, halfWidth: number): readonly [Point, Point, Point, Point] {
  const slope = -0.55;
  const yTop = -20;
  const yBot = 520;
  const xBotCenter = xTopCenter + (yBot - yTop) * slope;
  return [
    { x: Math.round(xTopCenter - halfWidth), y: yTop },
    { x: Math.round(xTopCenter + halfWidth), y: yTop },
    { x: Math.round(xBotCenter + halfWidth * 1.18), y: yBot },
    { x: Math.round(xBotCenter - halfWidth * 1.18), y: yBot },
  ];
}

export const SUN_RAYS: readonly SunRaySpec[] = [
  {
    id: 'ray-1',
    points: buildRayQuad(788, 12),
    durationSec: HERO_TIMELINE.cycleSec,
    delaySec: 0,
    peakOpacity: 0.24,
  },
  {
    id: 'ray-2',
    points: buildRayQuad(814, 17),
    durationSec: HERO_TIMELINE.cycleSec,
    delaySec: 0.15,
    peakOpacity: 0.34,
  },
  {
    id: 'ray-3',
    points: buildRayQuad(842, 11),
    durationSec: HERO_TIMELINE.cycleSec,
    delaySec: 0.3,
    peakOpacity: 0.22,
  },
  {
    id: 'ray-4',
    points: buildRayQuad(868, 20),
    durationSec: HERO_TIMELINE.cycleSec,
    delaySec: 0.08,
    peakOpacity: 0.38,
  },
  {
    id: 'ray-5',
    points: buildRayQuad(896, 13),
    durationSec: HERO_TIMELINE.cycleSec,
    delaySec: 0.22,
    peakOpacity: 0.28,
  },
  {
    id: 'ray-6',
    points: buildRayQuad(922, 16),
    durationSec: HERO_TIMELINE.cycleSec,
    delaySec: 0.36,
    peakOpacity: 0.32,
  },
];

export const SOLAR_SPARKLES: readonly SolarSparkleSpec[] = [
  { id: 'sparkle-1', x: 608, y: 372, size: 7, delaySec: 0.1, durationSec: HERO_TIMELINE.cycleSec },
  { id: 'sparkle-2', x: 668, y: 406, size: 6, delaySec: 0.55, durationSec: HERO_TIMELINE.cycleSec },
  { id: 'sparkle-3', x: 546, y: 424, size: 8, delaySec: 0.35, durationSec: HERO_TIMELINE.cycleSec },
  { id: 'sparkle-4', x: 612, y: 460, size: 6.5, delaySec: 0.85, durationSec: HERO_TIMELINE.cycleSec },
];

export const SOLAR_PANELS = {
  outputPoint: { x: 503, y: 405 } satisfies Point,
  panels: [
    {
      id: 'back-left',
      points: [
        { x: 602, y: 333 },
        { x: 652, y: 362 },
        { x: 614, y: 417 },
        { x: 563, y: 388 },
      ],
    },
    {
      id: 'back-right',
      points: [
        { x: 667, y: 369 },
        { x: 717, y: 398 },
        { x: 678, y: 454 },
        { x: 628, y: 424 },
      ],
    },
    {
      id: 'front-left',
      points: [
        { x: 537, y: 381 },
        { x: 589, y: 410 },
        { x: 548, y: 469 },
        { x: 497, y: 439 },
      ],
    },
    {
      id: 'front-right',
      points: [
        { x: 603, y: 418 },
        { x: 655, y: 448 },
        { x: 614, y: 507 },
        { x: 562, y: 476 },
      ],
    },
  ] satisfies readonly SolarPanelCell[],
} as const;

/**
 * Painted isometric conduit paths in 840x627 illustration coordinates:
 * - Upper Orange connects Solar -> CCTV
 * - Lower Orange connects Solar -> Web
 * - Dark Navy relays CCTV -> Rack
 * - Inner Blue relays Web -> Rack
 * - Outer Blue connects Solar -> Web along the bottom edge
 */
export const ENERGY_PATHS: readonly EnergyPath[] = [
  {
    id: 'solar-to-cctv',
    d: 'M 512 396 L 456 358 Q 427 338 456 318 L 535 268',
    variant: 'warm',
    cascadeDelaySec: 0,
    particleCount: 4,
    flightSec: 1.95,
  },
  {
    id: 'solar-to-web',
    d: 'M 498 411 L 442 374 Q 413 354 385 372 L 325 411',
    variant: 'warm',
    cascadeDelaySec: 0.3,
    particleCount: 4,
    flightSec: 2.05,
  },
  {
    id: 'cctv-to-rack',
    d: 'M 526 258 L 462 300 Q 434 318 406 300 L 336 257',
    variant: 'cool',
    cascadeDelaySec: 0.7,
    particleCount: 3,
    flightSec: 2.05,
  },
  {
    id: 'web-to-rack',
    d: 'M 304 396 L 376 350 Q 410 330 376 312 L 315 271',
    variant: 'cool',
    cascadeDelaySec: 0.85,
    particleCount: 3,
    flightSec: 2.0,
  },
  {
    id: 'solar-to-web-outer',
    d: 'M 526 497 L 446 549 Q 412 570 378 549 L 290 494',
    variant: 'cool',
    cascadeDelaySec: 0.9,
    particleCount: 2,
    flightSec: 2.3,
  },
];

export const CCTV_GEOMETRY = {
  lensCenter: { x: 571, y: 147 } satisfies Point,
  lensRadius: 18,
  recLed: { x: 546, y: 183 } satisfies Point,
  scanCone: [
    { x: 571, y: 147 },
    { x: 494, y: 174 },
    { x: 522, y: 224 },
  ] as readonly [Point, Point, Point],
} as const;

export const WEB_GEOMETRY = {
  viewportQuad: [
    { x: 220, y: 349 },
    { x: 347, y: 431 },
    { x: 244, y: 496 },
    { x: 118, y: 412 },
  ] as readonly [Point, Point, Point, Point],
  loadingBar: {
    start: { x: 222, y: 353 } satisfies Point,
    end: { x: 339, y: 429 } satisfies Point,
  },
  heroThumbPoints: [
    { x: 206, y: 365 },
    { x: 245, y: 390 },
    { x: 227, y: 405 },
    { x: 188, y: 380 },
  ] as readonly [Point, Point, Point, Point],
  ctaPillPoints: [
    { x: 239, y: 411 },
    { x: 262, y: 426 },
    { x: 253, y: 433 },
    { x: 230, y: 418 },
  ] as readonly [Point, Point, Point, Point],
} as const;

export const RACK_GEOMETRY = {
  frontBayQuad: [
    { x: 141, y: 102 },
    { x: 256, y: 169 },
    { x: 256, y: 250 },
    { x: 141, y: 183 },
  ] as readonly [Point, Point, Point, Point],
  leds: [
    { id: 'rail-top', x: 147, y: 115, color: '#22C55E' },
    { id: 'rail-mid', x: 147, y: 123, color: '#F59E0B' },
    { id: 'rail-low', x: 147, y: 131, color: '#4DA3FF' },
    { id: 'blade-1-top', x: 166, y: 131, color: '#4DA3FF' },
    { id: 'blade-1-mid', x: 166, y: 162, color: '#22C55E' },
    { id: 'blade-2-top', x: 188, y: 144, color: '#4DA3FF' },
    { id: 'blade-2-mid', x: 188, y: 175, color: '#F59E0B' },
    { id: 'blade-3-top', x: 211, y: 157, color: '#22C55E' },
    { id: 'blade-3-mid', x: 211, y: 188, color: '#4DA3FF' },
    { id: 'blade-4-top', x: 233, y: 170, color: '#4DA3FF' },
    { id: 'blade-4-mid', x: 233, y: 201, color: '#22C55E' },
  ] as readonly { readonly id: string; readonly x: number; readonly y: number; readonly color: string }[],
} as const;
