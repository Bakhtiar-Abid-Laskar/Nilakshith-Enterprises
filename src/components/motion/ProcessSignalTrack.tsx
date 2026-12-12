'use client';

import { useViewportAnimationState } from '@/hooks/useViewportAnimationState';

/**
 * Compact desktop-only (960px+) horizontal signal conduit tying together the 4 homepage steps:
 * Consult -> Design -> Install -> Support.
 */
export function ProcessSignalTrack() {
  const { svgRef, isPlaying, animationStateAttr } = useViewportAnimationState();
  const stateClass = isPlaying
    ? 'ne-process-signal-track--running'
    : 'ne-process-signal-track--paused';

  const busPath = 'M 125 13 L 875 13';

  return (
    <div className={`ne-process-signal-track ${stateClass}`} aria-hidden="true">
      <svg
        ref={svgRef}
        viewBox="0 0 1000 26"
        preserveAspectRatio="none"
        focusable="false"
        data-animation-state={animationStateAttr}
      >
        <defs>
          <radialGradient id="ne-process-dot-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="45%" stopColor="#00C2FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1E6BFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <line
          x1={125}
          y1={13}
          x2={875}
          y2={13}
          stroke="var(--blue-200)"
          strokeWidth={1.5}
          strokeDasharray="5 5"
        />
        <line
          x1={125}
          y1={13}
          x2={875}
          y2={13}
          pathLength={100}
          stroke="var(--blue-500)"
          strokeWidth={2.2}
          strokeLinecap="round"
          className="ne-process-signal-line"
        />
        <g className="ne-iso-particles">
          <animateMotion
            path={busPath}
            dur="4.2s"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0; 1"
            keySplines="0.42 0 0.58 1"
          />
          <animate
            attributeName="opacity"
            values="0; 1; 1; 0"
            keyTimes="0; 0.1; 0.9; 1"
            dur="4.2s"
            repeatCount="indefinite"
          />
          <circle cx={0} cy={0} r={8} fill="url(#ne-process-dot-glow)" />
          <circle cx={0} cy={0} r={2.8} fill="#FFFFFF" />
        </g>
        <circle cx={125} cy={13} r={4.5} fill="var(--blue-900)" stroke="var(--surface)" strokeWidth={2} />
        <circle cx={375} cy={13} r={4.5} fill="var(--blue-600)" stroke="var(--surface)" strokeWidth={2} />
        <circle cx={625} cy={13} r={4.5} fill="var(--blue-500)" stroke="var(--surface)" strokeWidth={2} />
        <circle cx={875} cy={13} r={4.5} fill="var(--cyan-accent)" stroke="var(--surface)" strokeWidth={2} />
      </svg>
    </div>
  );
}
