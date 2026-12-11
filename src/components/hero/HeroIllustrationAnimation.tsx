'use client';

import { useEffect, useRef, useState } from 'react';
import { useIsMounted, useReducedMotion } from '@/hooks/useReducedMotion';
import '../../styles/hero-animation.css';
import {
  CCTV_GEOMETRY,
  ENERGY_PATHS,
  HERO_TIMELINE,
  HERO_VIEWBOX,
  RACK_GEOMETRY,
  SOLAR_PANELS,
  SOLAR_SPARKLES,
  SUN_BEAMS_CLIP_POLYGON,
  SUN_GEOMETRY,
  SUN_RAYS,
  WEB_GEOMETRY,
  toSvgPoints,
} from './heroIllustrationGeometry';

// Clean integer divisors of HERO_TIMELINE.cycleSec (9s) so loop wrap is imperceptible
const RACK_LED_TIMINGS: ReadonlyArray<{ durSec: number; delaySec: number }> = [
  { durSec: 1.5, delaySec: -0.2 },
  { durSec: 2.25, delaySec: -1.1 },
  { durSec: 1.8, delaySec: -0.6 },
  { durSec: 2.25, delaySec: -0.4 },
  { durSec: 3.0, delaySec: -1.5 },
  { durSec: 1.8, delaySec: -0.9 },
  { durSec: 2.25, delaySec: -1.8 },
  { durSec: 1.5, delaySec: -0.3 },
  { durSec: 3.0, delaySec: -1.3 },
  { durSec: 1.8, delaySec: -0.7 },
  { durSec: 2.25, delaySec: -1.6 },
];

function sparklePath(cx: number, cy: number, r: number): string {
  const inner = r * 0.28;
  return [
    `M ${cx} ${cy - r}`,
    `Q ${cx} ${cy} ${cx + r} ${cy}`,
    `Q ${cx} ${cy} ${cx} ${cy + r}`,
    `Q ${cx} ${cy} ${cx - r} ${cy}`,
    `Q ${cx} ${cy} ${cx} ${cy - r}`,
    `M ${cx - inner} ${cy - inner} L ${cx + inner} ${cy + inner}`,
  ].join(' ');
}

function buildParticleCycleTiming(
  startSec: number,
  flightSec: number,
  cycleSec: number,
): {
  motionKeyTimes: string;
  motionKeySplines: string;
  opacityKeyTimes: string;
} {
  const t0 = Number((startSec / cycleSec).toFixed(4));
  const tIn = Number(((startSec + flightSec * 0.14) / cycleSec).toFixed(4));
  const tOut = Number(((startSec + flightSec * 0.84) / cycleSec).toFixed(4));
  const tEnd = Number(Math.min((startSec + flightSec) / cycleSec, 0.99).toFixed(4));

  return {
    motionKeyTimes: `0; ${t0}; ${tEnd}; 1`,
    motionKeySplines: '0 0 1 1; 0.42 0 0.58 1; 0 0 1 1',
    opacityKeyTimes: `0; ${t0}; ${tIn}; ${tOut}; ${tEnd}; 1`,
  };
}

export function HeroIllustrationAnimation() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const isMounted = useIsMounted();
  const prefersReducedMotion = useReducedMotion();

  const [imageReady, setImageReady] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  // Wait for base hero <Image> load so LCP stays unblocked, then gate on IntersectionObserver + Page Visibility
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const container = svg.closest('.ne-hero-visual');
    const heroImg = container?.querySelector('.ne-hero-visual__img');

    let cleanupImg: (() => void) | undefined;
    if (heroImg instanceof HTMLImageElement) {
      if (heroImg.complete && heroImg.naturalWidth > 0) {
        setImageReady(true);
      } else {
        const onLoad = () => setImageReady(true);
        heroImg.addEventListener('load', onLoad, { once: true });
        cleanupImg = () => heroImg.removeEventListener('load', onLoad);
      }
    } else {
      setImageReady(true);
    }

    let observer: IntersectionObserver | undefined;
    if (container && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setIsInView(entry.isIntersecting);
          }
        },
        { threshold: 0.12 },
      );
      observer.observe(container);
    }

    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    handleVisibility();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cleanupImg?.();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const isPlaying = isMounted && imageReady && isInView && isTabVisible && !prefersReducedMotion;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || typeof svg.pauseAnimations !== 'function') return;

    if (isPlaying) {
      svg.unpauseAnimations();
    } else {
      svg.pauseAnimations();
    }
  }, [isPlaying]);

  const overlayStateClass = isPlaying ? 'ne-hero-overlay--running' : 'ne-hero-overlay--paused';
  const animationStateAttr = prefersReducedMotion
    ? 'reduced'
    : isPlaying
      ? 'running'
      : 'paused';

  return (
    <svg
      ref={svgRef}
      className={`ne-hero-overlay ${overlayStateClass}`}
      viewBox={HERO_VIEWBOX.viewBox}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      data-animation-state={animationStateAttr}
    >
      <defs>
        <radialGradient
          id="ne-hero-sun-halo"
          cx={SUN_GEOMETRY.center.x}
          cy={SUN_GEOMETRY.center.y}
          r={SUN_GEOMETRY.haloRadius * 1.45}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFF7CC" stopOpacity="0.88" />
          <stop offset="28%" stopColor="#FDE047" stopOpacity="0.52" />
          <stop offset="62%" stopColor="#FBBF24" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>

        <radialGradient
          id="ne-hero-sun-core"
          cx={SUN_GEOMETRY.center.x}
          cy={SUN_GEOMETRY.center.y}
          r={SUN_GEOMETRY.coreRadius}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="55%" stopColor="#FEF08A" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
        </radialGradient>

        <linearGradient
          id="ne-hero-beam-grad"
          x1="822"
          y1="24"
          x2="585"
          y2="495"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.72" />
          <stop offset="30%" stopColor="#FDE047" stopOpacity="0.34" />
          <stop offset="72%" stopColor="#FBBF24" stopOpacity="0.46" />
          <stop offset="90%" stopColor="#FBBF24" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="ne-hero-glint-grad" x1="0%" y1="0%" x2="100%" y2="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="36%" stopColor="#FEF08A" stopOpacity="0.24" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="64%" stopColor="#FEF08A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="ne-hero-cctv-shield" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#141414" />
          <stop offset="58%" stopColor="#262626" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </radialGradient>

        <mask id="ne-hero-beams-mask">
          <rect x="0" y="0" width="840" height="627" fill="white" />
          <ellipse cx="622" cy="192" rx="148" ry="108" fill="url(#ne-hero-cctv-shield)" />
        </mask>

        <radialGradient id="ne-hero-particle-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="28%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="56%" stopColor="#FF7A00" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="ne-hero-particle-cool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="28%" stopColor="#BAE6FD" stopOpacity="0.95" />
          <stop offset="56%" stopColor="#1E6BFF" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#00C2FF" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="ne-hero-tail-warm" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#FF7A00" stopOpacity="0" />
          <stop offset="65%" stopColor="#FBBF24" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FEF08A" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id="ne-hero-tail-cool" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#1E6BFF" stopOpacity="0" />
          <stop offset="65%" stopColor="#4DA3FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.9" />
        </linearGradient>

        <radialGradient id="ne-hero-rec-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.88" />
          <stop offset="52%" stopColor="#DC2626" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="ne-hero-scan-grad" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FCA5A5" stopOpacity="0.65" />
          <stop offset="60%" stopColor="#EF4444" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="ne-hero-lens-glint-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="ne-hero-web-progress-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E6BFF" />
          <stop offset="100%" stopColor="#00C2FF" />
        </linearGradient>

        <linearGradient id="ne-hero-web-shimmer-grad" x1="0%" y1="0%" x2="100%" y2="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="ne-hero-rack-boot-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4DA3FF" stopOpacity="0" />
          <stop offset="50%" stopColor="#4DA3FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#4DA3FF" stopOpacity="0" />
        </linearGradient>

        <clipPath id="ne-hero-cctv-lens-clip">
          <circle
            cx={CCTV_GEOMETRY.lensCenter.x}
            cy={CCTV_GEOMETRY.lensCenter.y}
            r={CCTV_GEOMETRY.lensRadius - 1}
          />
        </clipPath>

        <clipPath id="ne-hero-web-screen-clip">
          <polygon points={toSvgPoints(WEB_GEOMETRY.viewportQuad)} />
        </clipPath>

        <clipPath id="ne-hero-rack-bay-clip">
          <polygon points={toSvgPoints(RACK_GEOMETRY.frontBayQuad)} />
        </clipPath>

        <clipPath id="ne-hero-beams-clip">
          <polygon points={toSvgPoints(SUN_BEAMS_CLIP_POLYGON)} />
        </clipPath>

        <clipPath id="ne-hero-solar-cells-clip">
          {SOLAR_PANELS.panels.map((panel) => (
            <polygon key={panel.id} points={toSvgPoints(panel.points)} />
          ))}
        </clipPath>
      </defs>

      {/* 1. Sun Rays & Corona */}
      <g clipPath="url(#ne-hero-beams-clip)" mask="url(#ne-hero-beams-mask)">
        {SUN_RAYS.map((ray) => (
          <g
            key={ray.id}
            className="ne-hero-sun-ray"
            style={{
              animationDuration: `${ray.durationSec}s`,
              animationDelay: `${ray.delaySec}s`,
            }}
          >
            <polygon
              points={toSvgPoints(ray.points)}
              fill="url(#ne-hero-beam-grad)"
              opacity={ray.peakOpacity}
            />
          </g>
        ))}
      </g>

      <g className="ne-hero-sun-group">
        <circle
          cx={SUN_GEOMETRY.center.x}
          cy={SUN_GEOMETRY.center.y}
          r={SUN_GEOMETRY.haloRadius * 1.45}
          fill="url(#ne-hero-sun-halo)"
        />
        <circle
          cx={SUN_GEOMETRY.center.x}
          cy={SUN_GEOMETRY.center.y}
          r={SUN_GEOMETRY.coreRadius}
          fill="url(#ne-hero-sun-core)"
        />
      </g>

      {/* 2. Solar Panel Warming, Sheen & Twinkles */}
      <g clipPath="url(#ne-hero-solar-cells-clip)">
        <rect
          x="490"
          y="328"
          width="236"
          height="185"
          fill="#FBBF24"
          className="ne-hero-solar-warmth"
        />
        <polygon
          points="540,260 605,260 475,540 410,540"
          fill="url(#ne-hero-glint-grad)"
          className="ne-hero-solar-glint"
        />
      </g>

      <g>
        {SOLAR_SPARKLES.map((s) => (
          <path
            key={s.id}
            d={sparklePath(s.x, s.y, s.size)}
            fill="#FFFBEB"
            className="ne-hero-solar-sparkle"
            style={{
              animationDuration: `${s.durationSec}s`,
              animationDelay: `${s.delaySec}s`,
            }}
          />
        ))}
      </g>

      {/* 3. Charge Ring & Cascaded Energy Particles */}
      <g>
        <circle
          cx={SOLAR_PANELS.outputPoint.x}
          cy={SOLAR_PANELS.outputPoint.y}
          r={13}
          fill="none"
          stroke="#FBBF24"
          strokeWidth={2}
          className="ne-hero-charge-ring"
        />
        <circle
          cx={SOLAR_PANELS.outputPoint.x}
          cy={SOLAR_PANELS.outputPoint.y}
          r={11}
          fill="url(#ne-hero-particle-warm)"
          className="ne-hero-charge-core"
        />
      </g>

      <g>
        {ENERGY_PATHS.map((path) => (
          <path
            key={`pulse-${path.id}`}
            d={path.d}
            pathLength={100}
            fill="none"
            stroke={path.variant === 'warm' ? '#FDE047' : '#7DD3FC'}
            strokeWidth={path.id === 'solar-to-web-outer' ? 2 : 2.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ne-hero-conduit-pulse"
            style={{
              animationDelay: `${path.cascadeDelaySec}s`,
            }}
          />
        ))}
      </g>

      <g className="ne-hero-particles-layer">
        {ENERGY_PATHS.flatMap((path) =>
          Array.from({ length: path.particleCount }, (_, idx) => {
            const startSec =
              HERO_TIMELINE.cascadeStartSec +
              path.cascadeDelaySec +
              idx * HERO_TIMELINE.particleStaggerSec;
            const timing = buildParticleCycleTiming(
              startSec,
              path.flightSec,
              HERO_TIMELINE.cycleSec,
            );
            const isWarm = path.variant === 'warm';
            const scale = idx % 2 === 0 ? 1 : 0.84;
            const outerOpacity = path.id === 'solar-to-web-outer' ? 0.65 : 1;

            return (
              <g key={`${path.id}-p-${idx}`} opacity={outerOpacity}>
                <animateMotion
                  path={path.d}
                  dur={`${HERO_TIMELINE.cycleSec}s`}
                  begin="0s"
                  repeatCount="indefinite"
                  rotate="auto"
                  calcMode="spline"
                  keyPoints="0; 0; 1; 1"
                  keyTimes={timing.motionKeyTimes}
                  keySplines={timing.motionKeySplines}
                />
                <g transform={`scale(${scale})`}>
                  <animate
                    attributeName="opacity"
                    values="0; 0; 1; 1; 0; 0"
                    keyTimes={timing.opacityKeyTimes}
                    dur={`${HERO_TIMELINE.cycleSec}s`}
                    begin="0s"
                    repeatCount="indefinite"
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={9}
                    fill={isWarm ? 'url(#ne-hero-particle-warm)' : 'url(#ne-hero-particle-cool)'}
                  />
                  <rect
                    x={-13}
                    y={-1.6}
                    width={13}
                    height={3.2}
                    rx={1.6}
                    fill={isWarm ? 'url(#ne-hero-tail-warm)' : 'url(#ne-hero-tail-cool)'}
                  />
                  <circle cx={0} cy={0} r={2.8} fill="#FFFFFF" />
                </g>
              </g>
            );
          }),
        )}
      </g>

      {/* 4. Destination Tile Reactions */}
      <g>
        <polygon
          points={toSvgPoints(CCTV_GEOMETRY.scanCone)}
          fill="url(#ne-hero-scan-grad)"
          className="ne-hero-cctv-scan"
        />
        <g clipPath="url(#ne-hero-cctv-lens-clip)">
          <g transform={`rotate(-35 ${CCTV_GEOMETRY.lensCenter.x} ${CCTV_GEOMETRY.lensCenter.y})`}>
            <rect
              x={CCTV_GEOMETRY.lensCenter.x - 26}
              y={CCTV_GEOMETRY.lensCenter.y - 4}
              width={52}
              height={8}
              fill="url(#ne-hero-lens-glint-grad)"
              className="ne-hero-cctv-lens-glint"
            />
          </g>
        </g>
        <circle
          cx={CCTV_GEOMETRY.recLed.x}
          cy={CCTV_GEOMETRY.recLed.y}
          r={9}
          fill="url(#ne-hero-rec-glow)"
          className="ne-hero-cctv-rec-ring"
        />
        <circle
          cx={CCTV_GEOMETRY.recLed.x}
          cy={CCTV_GEOMETRY.recLed.y}
          r={3.2}
          fill="#EF4444"
          className="ne-hero-cctv-rec-dot"
        />
      </g>

      <g clipPath="url(#ne-hero-web-screen-clip)">
        <line
          x1={WEB_GEOMETRY.loadingBar.start.x}
          y1={WEB_GEOMETRY.loadingBar.start.y}
          x2={WEB_GEOMETRY.loadingBar.end.x}
          y2={WEB_GEOMETRY.loadingBar.end.y}
          pathLength={100}
          stroke="url(#ne-hero-web-progress-grad)"
          strokeWidth={2.6}
          strokeLinecap="round"
          className="ne-hero-web-progress"
        />
        <polygon
          points="160,310 215,310 125,520 70,520"
          fill="url(#ne-hero-web-shimmer-grad)"
          className="ne-hero-web-shimmer"
        />
        <polygon
          points={toSvgPoints(WEB_GEOMETRY.heroThumbPoints)}
          fill="#4DA3FF"
          className="ne-hero-web-card-pulse"
        />
        <polygon
          points={toSvgPoints(WEB_GEOMETRY.ctaPillPoints)}
          fill="#FFFBEB"
          className="ne-hero-web-cta-pulse"
        />
        <g className="ne-hero-web-cursor">
          <path
            d="M 0 0 L 0 11 L 3.2 8.2 L 5.6 12.2 L 7.4 11.2 L 5 7.4 L 8.8 7.4 Z"
            fill="#071B4D"
            stroke="#FFFFFF"
            strokeWidth={1.1}
            strokeLinejoin="round"
          />
        </g>
      </g>

      <g>
        <g clipPath="url(#ne-hero-rack-bay-clip)">
          <polygon
            points={toSvgPoints(RACK_GEOMETRY.frontBayQuad)}
            fill="#4DA3FF"
            className="ne-hero-rack-glow"
          />
          <rect
            x={135}
            y={140}
            width={130}
            height={26}
            fill="url(#ne-hero-rack-boot-grad)"
            className="ne-hero-rack-boot"
          />
        </g>
        {RACK_GEOMETRY.leds.map((led, idx) => {
          const timing = RACK_LED_TIMINGS[idx % RACK_LED_TIMINGS.length];
          return (
            <g
              key={led.id}
              className="ne-hero-rack-led"
              style={{
                animationDuration: `${timing.durSec}s`,
                animationDelay: `${timing.delaySec}s`,
              }}
            >
              <circle cx={led.x} cy={led.y} r={4.5} fill={led.color} opacity={0.34} />
              <circle cx={led.x} cy={led.y} r={2.1} fill={led.color} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
