'use client';

import { useId, type CSSProperties, type ReactNode } from 'react';
import { useViewportAnimationState } from '@/hooks/useViewportAnimationState';
import '../../styles/isometric-animations.css';

export type ServiceIllustrationKey =
  | 'network-infrastructure'
  | 'cctv-security'
  | 'website-design'
  | 'mobile-app-development'
  | 'it-support'
  | 'solar-energy';

interface IllustrationProps {
  className?: string;
  style?: CSSProperties;
  title?: string;
}

/**
 * Shared architectural glass-cube enclosure + round pedestal + dashed construction lines.
 */
function GlassCubePedestal({ children }: { children: ReactNode }) {
  return (
    <g>
      {/* Subtle ground shadow */}
      <ellipse cx="180" cy="284" rx="108" ry="22" fill="var(--blue-900)" fillOpacity="0.08" />

      {/* Round pedestal */}
      <path
        d="M84 268 C84 282 276 282 276 268 L276 254 C276 268 84 268 84 254 Z"
        fill="var(--blue-50)"
        stroke="var(--blue-900)"
        strokeWidth="1.5"
      />
      <ellipse
        cx="180"
        cy="254"
        rx="96"
        ry="20"
        fill="var(--surface)"
        stroke="var(--blue-900)"
        strokeWidth="1.5"
      />
      <ellipse
        cx="180"
        cy="254"
        rx="74"
        ry="14"
        fill="none"
        stroke="var(--blue-300)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Back dashed construction lines of glass cube */}
      <path
        d="M180 56 L180 184 M180 184 L82 224 M180 184 L278 224"
        fill="none"
        stroke="var(--blue-300)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Isometric glass cube back faces */}
      <polygon
        points="180,56 278,96 278,224 180,184"
        fill="var(--blue-50)"
        fillOpacity="0.28"
        stroke="var(--blue-300)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <polygon
        points="180,56 82,96 82,224 180,184"
        fill="var(--surface-tint)"
        fillOpacity="0.45"
        stroke="var(--blue-300)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Subject */}
      {children}

      {/* Front translucent glass cube edges */}
      <polygon
        points="180,56 278,96 180,136 82,96"
        fill="var(--surface)"
        fillOpacity="0.16"
        stroke="var(--blue-600)"
        strokeWidth="1.25"
        strokeDasharray="5 4"
      />
      <line
        x1="82"
        y1="96"
        x2="82"
        y2="224"
        stroke="var(--blue-600)"
        strokeWidth="1.25"
        strokeDasharray="5 4"
      />
      <line
        x1="278"
        y1="96"
        x2="278"
        y2="224"
        stroke="var(--blue-600)"
        strokeWidth="1.25"
        strokeDasharray="5 4"
      />
      <path
        d="M82 224 L180 264 L278 224"
        fill="none"
        stroke="var(--blue-600)"
        strokeWidth="1.25"
        strokeDasharray="5 4"
      />
      <line
        x1="180"
        y1="136"
        x2="180"
        y2="264"
        stroke="var(--blue-300)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
    </g>
  );
}

/**
 * Shared SVG viewport wrapper that automatically pauses/resumes CSS + SMIL timelines
 * off-screen and in background tabs, while generating collision-free gradient/clip IDs.
 */
function AnimatedIsoSvg({
  className = '',
  style,
  title,
  children,
}: IllustrationProps & {
  title: string;
  children: (uid: string) => ReactNode;
}) {
  const uid = useId().replace(/:/g, '');
  const { svgRef, isPlaying, animationStateAttr } = useViewportAnimationState();
  const stateClass = isPlaying ? 'ne-iso-diagram--running' : 'ne-iso-diagram--paused';

  return (
    <svg
      ref={svgRef}
      width={360}
      height={310}
      viewBox="0 0 360 310"
      className={`ne-iso-diagram ${stateClass}${className ? ` ${className}` : ''}`}
      style={style}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      data-animation-state={animationStateAttr}
    >
      <title>{title}</title>
      {children(uid)}
    </svg>
  );
}

/**
 * 2. Network Infrastructure: Rack, patch panel, optical fiber packet flow, live Wi-Fi beacons
 */
export function NetworkIllustration({
  className = '',
  style,
  title = 'Enterprise network rack, fiber cabling, and wireless access point diagram',
}: IllustrationProps) {
  return (
    <AnimatedIsoSvg className={className} style={style} title={title}>
      {(uid) => {
        const fiberGlowId = `${uid}-fiber-glow`;
        const fiberPath = 'M145 190 C112 190 110 156 130 144';
        return (
          <>
            <defs>
              <radialGradient id={fiberGlowId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="40%" stopColor="#00C2FF" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#1E6BFF" stopOpacity="0" />
              </radialGradient>
            </defs>
            <GlassCubePedestal>
              {/* Main Network Rack */}
              <polygon points="145,108 195,88 228,102 178,122" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <polygon points="145,108 178,122 178,224 145,210" fill="var(--blue-50)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <polygon points="178,122 228,102 228,204 178,224" fill="var(--blue-900)" stroke="var(--blue-900)" strokeWidth="1.5" />

              {/* Patch panels */}
              <line x1="184" y1="138" x2="222" y2="123" stroke="var(--blue-300)" strokeWidth="3" />
              <line x1="184" y1="156" x2="222" y2="141" stroke="var(--blue-600)" strokeWidth="3" />
              <line x1="184" y1="174" x2="222" y2="159" stroke="var(--blue-300)" strokeWidth="3" />
              <line x1="184" y1="192" x2="222" y2="177" stroke="var(--blue-600)" strokeWidth="3" />

              {/* Patch bay status LEDs */}
              <circle cx="187" cy="137" r="1.9" fill="#00C2FF" className="ne-iso-rack-led" style={{ animationDuration: '1.6s', animationDelay: '-0.2s' }} />
              <circle cx="187" cy="155" r="1.9" fill="#22C55E" className="ne-iso-rack-led" style={{ animationDuration: '2.2s', animationDelay: '-1.0s' }} />
              <circle cx="187" cy="173" r="1.9" fill="#00C2FF" className="ne-iso-rack-led" style={{ animationDuration: '1.9s', animationDelay: '-0.5s' }} />
              <circle cx="187" cy="191" r="1.9" fill="#4DA3FF" className="ne-iso-rack-led" style={{ animationDuration: '2.4s', animationDelay: '-1.4s' }} />

              {/* Fiber line & Optical Signal Packet */}
              <path d={fiberPath} stroke="var(--blue-600)" strokeWidth="2" strokeDasharray="4 3" />
              <path
                d={fiberPath}
                pathLength={100}
                stroke="var(--cyan-accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="ne-iso-fiber-pulse"
              />
              <g className="ne-iso-particles">
                {[0, -1.4].map((beginSec, i) => (
                  <g key={i}>
                    <animateMotion
                      path={fiberPath}
                      dur="2.8s"
                      begin={`${beginSec}s`}
                      repeatCount="indefinite"
                      calcMode="spline"
                      keyTimes="0; 1"
                      keySplines="0.42 0 0.58 1"
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 1; 1; 0"
                      keyTimes="0; 0.16; 0.84; 1"
                      dur="2.8s"
                      begin={`${beginSec}s`}
                      repeatCount="indefinite"
                    />
                    <circle cx={0} cy={0} r={6} fill={`url(#${fiberGlowId})`} />
                    <circle cx={0} cy={0} r={2} fill="#FFFFFF" />
                  </g>
                ))}
              </g>

              {/* Access Point & Animated Signal Arcs */}
              <ellipse cx="122" cy="140" rx="18" ry="8" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <path
                d="M112 124 C118 118 126 118 132 124"
                stroke="var(--blue-600)"
                strokeWidth="1.7"
                strokeLinecap="round"
                className="ne-iso-wifi-wave-1"
              />
              <path
                d="M106 118 C116 108 128 108 138 118"
                stroke="var(--cyan-accent)"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="ne-iso-wifi-wave-2"
              />
            </GlassCubePedestal>
          </>
        );
      }}
    </AnimatedIsoSvg>
  );
}

/**
 * 3. CCTV & Security: Dome camera with blinking REC LED, lens glint, NVR LEDs & shield sheen
 */
export function CctvIllustration({
  className = '',
  style,
  title = 'CCTV surveillance dome camera, NVR recorder, and security shield diagram',
}: IllustrationProps) {
  return (
    <AnimatedIsoSvg className={className} style={style} title={title}>
      {(uid) => {
        const recGlowId = `${uid}-rec-glow`;
        const lensClipId = `${uid}-lens-clip`;
        const lensGradId = `${uid}-lens-grad`;
        const shieldClipId = `${uid}-shield-clip`;
        const gleamGradId = `${uid}-gleam-grad`;
        const shieldPath =
          'M214 122 L242 132 L242 156 C242 172 228 182 214 188 C200 182 186 172 186 156 L186 132 Z';

        return (
          <>
            <defs>
              <radialGradient id={recGlowId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#DC2626" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={lensGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={gleamGradId} x1="0%" y1="0%" x2="100%" y2="60%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <clipPath id={lensClipId}>
                <circle cx="164" cy="126" r="9.5" />
              </clipPath>
              <clipPath id={shieldClipId}>
                <path d={shieldPath} />
              </clipPath>
            </defs>
            <GlassCubePedestal>
              {/* NVR Box & Live Indicator LEDs */}
              <polygon points="122,190 184,166 238,188 176,212" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <polygon points="122,190 176,212 176,234 122,212" fill="var(--blue-100)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <polygon points="176,212 238,188 238,210 176,234" fill="var(--blue-900)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <circle cx="188" cy="218" r="2.6" fill="var(--cyan-accent)" className="ne-iso-rack-led" style={{ animationDuration: '1.5s', animationDelay: '-0.1s' }} />
              <circle cx="198" cy="214" r="2.6" fill="var(--blue-300)" className="ne-iso-rack-led" style={{ animationDuration: '2.25s', animationDelay: '-0.8s' }} />

              {/* Dome Camera */}
              <ellipse cx="164" cy="138" rx="34" ry="13" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <path d="M134 138 C134 106 194 106 194 138" fill="var(--surface-tint)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <circle cx="164" cy="126" r="10" fill="var(--blue-900)" />
              <circle cx="167" cy="123" r="3.5" fill="var(--blue-300)" />

              {/* Clipped diagonal lens glint */}
              <g clipPath={`url(#${lensClipId})`}>
                <g transform="rotate(-35 164 126)">
                  <rect x="148" y="123" width="32" height="5" fill={`url(#${lensGradId})`} className="ne-iso-cctv-glint" />
                </g>
              </g>

              {/* Calm red REC bezel dot & radial halo */}
              <circle cx="144" cy="136" r="6" fill={`url(#${recGlowId})`} className="ne-iso-cctv-rec-ring" />
              <circle cx="144" cy="136" r="2.2" fill="#EF4444" className="ne-iso-cctv-rec-dot" />

              {/* Security Shield with Clipped Sheen */}
              <path
                d={shieldPath}
                fill="var(--blue-600)"
                stroke="var(--blue-900)"
                strokeWidth="1.5"
              />
              <g clipPath={`url(#${shieldClipId})`}>
                <polygon
                  points="190,115 210,115 170,195 150,195"
                  fill={`url(#${gleamGradId})`}
                  className="ne-iso-shield-gleam"
                />
              </g>
              <path d="M204 154 L211 161 L226 146" stroke="var(--surface)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </GlassCubePedestal>
          </>
        );
      }}
    </AnimatedIsoSvg>
  );
}

/**
 * 4. Website Design: Layered browser windows with top load sweep, shimmer & animated gauge needle
 */
export function WebsiteIllustration({
  className = '',
  style,
  title = 'Responsive website design browser interface and performance gauge diagram',
}: IllustrationProps) {
  return (
    <AnimatedIsoSvg className={className} style={style} title={title}>
      {(uid) => {
        const screenClipId = `${uid}-web-clip`;
        const shimmerGradId = `${uid}-web-shimmer`;
        const progGradId = `${uid}-web-prog`;
        return (
          <>
            <defs>
              <clipPath id={screenClipId}>
                <polygon points="146,154 246,116 246,192 146,230" />
              </clipPath>
              <linearGradient id={shimmerGradId} x1="0%" y1="0%" x2="100%" y2="60%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.68" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={progGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E6BFF" />
                <stop offset="100%" stopColor="#00C2FF" />
              </linearGradient>
            </defs>
            <GlassCubePedestal>
              {/* Back browser window */}
              <polygon points="122,126 218,88 218,176 122,214" fill="var(--blue-50)" stroke="var(--blue-900)" strokeWidth="1.5" />
              {/* Front browser window */}
              <polygon points="146,138 246,100 246,192 146,230" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <polygon points="146,138 246,100 246,116 146,154" fill="var(--blue-900)" />
              <line x1="158" y1="168" x2="210" y2="148" stroke="var(--blue-600)" strokeWidth="3" />
              <line x1="158" y1="182" x2="232" y2="154" stroke="var(--blue-300)" strokeWidth="2" />
              <line x1="158" y1="194" x2="220" y2="170" stroke="var(--blue-300)" strokeWidth="2" />

              {/* Progress line + clipped screen shimmer */}
              <line
                x1="148"
                y1="155"
                x2="244"
                y2="118"
                pathLength={100}
                stroke={`url(#${progGradId})`}
                strokeWidth="2.5"
                strokeLinecap="round"
                className="ne-iso-web-progress"
              />
              <g clipPath={`url(#${screenClipId})`}>
                <polygon
                  points="146,110 182,110 132,240 96,240"
                  fill={`url(#${shimmerGradId})`}
                  className="ne-iso-web-shimmer"
                />
              </g>

              {/* Performance Gauge Badge */}
              <circle cx="222" cy="186" r="24" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <path d="M206 190 A 16 16 0 1 1 238 190" stroke="var(--blue-100)" strokeWidth="3.5" strokeLinecap="round" />
              <path
                d="M206 190 A 16 16 0 1 1 238 190"
                pathLength={100}
                stroke="var(--blue-600)"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="ne-iso-gauge-arc"
              />
              <line
                x1="222"
                y1="186"
                x2="231"
                y2="176"
                stroke="var(--blue-900)"
                strokeWidth="2"
                strokeLinecap="round"
                className="ne-iso-gauge-needle"
              />
              <circle cx="222" cy="186" r="2.2" fill="var(--blue-600)" />
            </GlassCubePedestal>
          </>
        );
      }}
    </AnimatedIsoSvg>
  );
}

/**
 * 5. Mobile Apps: Phone with API data packets gliding cleanly into screen cards
 */
export function MobileAppIllustration({
  className = '',
  style,
  title = 'Cross-platform mobile application interface and connected API nodes diagram',
}: IllustrationProps) {
  return (
    <AnimatedIsoSvg className={className} style={style} title={title}>
      {(uid) => {
        const packetGlowId = `${uid}-api-glow`;
        const screenClipId = `${uid}-phone-clip`;
        const shimmerGradId = `${uid}-phone-shimmer`;
        const leftApiPath = 'M132 148 L166 148';
        const rightApiPath = 'M232 156 L216 154';

        return (
          <>
            <defs>
              <radialGradient id={packetGlowId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="40%" stopColor="#4DA3FF" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#1E6BFF" stopOpacity="0" />
              </radialGradient>
              <clipPath id={screenClipId}>
                <polygon points="168,124 216,105 216,192 168,211" />
              </clipPath>
              <linearGradient id={shimmerGradId} x1="0%" y1="0%" x2="100%" y2="60%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <GlassCubePedestal>
              {/* Isometric Smartphone */}
              <polygon points="146,106 206,82 222,90 162,114" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <polygon points="146,106 162,114 162,226 146,218" fill="var(--blue-100)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <polygon points="162,114 222,90 222,202 162,226" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.5" />

              {/* Screen UI + Clipped Shimmer */}
              <polygon points="168,124 216,105 216,132 168,151" fill="var(--blue-900)" />
              <polygon points="168,158 216,139 216,162 168,181" fill="var(--blue-50)" stroke="var(--blue-600)" strokeWidth="1" />
              <polygon points="168,188 216,169 216,192 168,211" fill="var(--surface-tint)" stroke="var(--blue-300)" strokeWidth="1" />
              <g clipPath={`url(#${screenClipId})`}>
                <polygon
                  points="160,100 185,100 148,216 123,216"
                  fill={`url(#${shimmerGradId})`}
                  className="ne-iso-phone-shimmer"
                />
              </g>

              {/* Floating API Nodes + Pulse Halos */}
              <circle cx="122" cy="148" r="13" stroke="var(--blue-400)" strokeWidth="1.2" className="ne-iso-api-ring" />
              <circle cx="122" cy="148" r="10" fill="var(--blue-600)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <circle cx="242" cy="158" r="13" stroke="var(--cyan-accent)" strokeWidth="1.2" className="ne-iso-api-ring" style={{ animationDelay: '-1.3s' }} />
              <circle cx="242" cy="158" r="10" fill="var(--blue-300)" stroke="var(--blue-900)" strokeWidth="1.5" />

              <path d="M132 148 L156 148 M222 154 L232 156" stroke="var(--blue-600)" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Live API Data Packets */}
              <g className="ne-iso-particles">
                <g>
                  <animateMotion path={leftApiPath} dur="2.4s" begin="0s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.2; 0.8; 1" dur="2.4s" repeatCount="indefinite" />
                  <circle cx={0} cy={0} r={5.5} fill={`url(#${packetGlowId})`} />
                  <circle cx={0} cy={0} r={1.8} fill="#FFFFFF" />
                </g>
                <g>
                  <animateMotion path={rightApiPath} dur="2.4s" begin="-1.1s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.2; 0.8; 1" dur="2.4s" begin="-1.1s" repeatCount="indefinite" />
                  <circle cx={0} cy={0} r={5.5} fill={`url(#${packetGlowId})`} />
                  <circle cx={0} cy={0} r={1.8} fill="#FFFFFF" />
                </g>
              </g>
            </GlassCubePedestal>
          </>
        );
      }}
    </AnimatedIsoSvg>
  );
}

/**
 * 6. IT Support: Workstation with live sweeping diagnostic waveform & precision wrench
 */
export function ItSupportIllustration({
  className = '',
  style,
  title = 'Managed IT workstation diagnostics and maintenance support diagram',
}: IllustrationProps) {
  return (
    <AnimatedIsoSvg className={className} style={style} title={title}>
      {(uid) => {
        const dotGlowId = `${uid}-ecg-glow`;
        const ecgPath = 'M152 158 L166 152 L174 136 L184 158 L194 132 L208 126';

        return (
          <>
            <defs>
              <radialGradient id={dotGlowId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="45%" stopColor="#00C2FF" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#1E6BFF" stopOpacity="0" />
              </radialGradient>
            </defs>
            <GlassCubePedestal>
              {/* Workstation Monitor */}
              <polygon points="136,120 224,86 224,162 136,196" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <polygon points="144,128 216,100 216,154 144,182" fill="var(--blue-900)" />

              {/* Base diagnostic track + animated luminous pulse */}
              <polyline
                points="152,158 166,152 174,136 184,158 194,132 208,126"
                stroke="var(--blue-400)"
                strokeOpacity="0.38"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={ecgPath}
                pathLength={100}
                stroke="#00C2FF"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="ne-iso-ecg-trace"
              />
              <g className="ne-iso-particles">
                <animateMotion path={ecgPath} dur="3.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.12; 0.86; 1" dur="3.4s" repeatCount="indefinite" />
                <circle cx={0} cy={0} r={5.5} fill={`url(#${dotGlowId})`} />
                <circle cx={0} cy={0} r={1.8} fill="#FFFFFF" />
              </g>

              {/* Desk Base */}
              <polygon points="122,202 192,174 242,194 172,222" fill="var(--blue-50)" stroke="var(--blue-900)" strokeWidth="1.5" />

              {/* Wrench icon badge */}
              <g className="ne-iso-wrench-badge">
                <circle cx="222" cy="170" r="18" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.5" />
                <path
                  d="M216 176 L228 164 M225 161 L231 167"
                  stroke="var(--blue-600)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            </GlassCubePedestal>
          </>
        );
      }}
    </AnimatedIsoSvg>
  );
}

/**
 * 7. Solar Energy: Roof-mounted panels with warm sun glow, cell glint & inverter power flow
 */
export function SolarIllustration({
  className = '',
  style,
  title = 'Rooftop solar photovoltaic array and inverter system diagram',
}: IllustrationProps) {
  return (
    <AnimatedIsoSvg className={className} style={style} title={title}>
      {(uid) => {
        const sunGradId = `${uid}-solar-sun`;
        const panelClipId = `${uid}-solar-clip`;
        const glintGradId = `${uid}-solar-glint`;
        const energyGlowId = `${uid}-solar-energy`;
        const energyPath = 'M176 176 L194 190 L207 201';

        return (
          <>
            <defs>
              <radialGradient id={sunGradId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.92" />
                <stop offset="52%" stopColor="#FBBF24" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
              <clipPath id={panelClipId}>
                <polygon points="132,158 188,124 232,142 176,176" />
              </clipPath>
              <linearGradient id={glintGradId} x1="0%" y1="0%" x2="100%" y2="60%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="40%" stopColor="#FEF08A" stopOpacity="0.28" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.72" />
                <stop offset="60%" stopColor="#FEF08A" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <radialGradient id={energyGlowId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="45%" stopColor="#FBBF24" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
              </radialGradient>
            </defs>
            <GlassCubePedestal>
              {/* Soft upper-right warm sun glow echoing hero card */}
              <circle cx="274" cy="66" r="32" fill={`url(#${sunGradId})`} className="ne-iso-solar-sun" />

              {/* Roof Base */}
              <polygon points="118,176 180,138 244,164 182,202" fill="var(--blue-50)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <polygon points="118,176 182,202 182,226 118,200" fill="var(--blue-100)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <polygon points="182,202 244,164 244,188 182,226" fill="var(--blue-200)" stroke="var(--blue-900)" strokeWidth="1.5" />

              {/* Solar Panel Array */}
              <polygon points="132,158 188,124 232,142 176,176" fill="var(--blue-900)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <line x1="154" y1="145" x2="198" y2="163" stroke="var(--blue-300)" strokeWidth="1" />
              <line x1="172" y1="134" x2="216" y2="152" stroke="var(--blue-300)" strokeWidth="1" />
              <line x1="154" y1="167" x2="210" y2="133" stroke="var(--blue-300)" strokeWidth="1" />

              {/* Warm cell sheen & diagonal specular glint strictly inside panel array */}
              <g clipPath={`url(#${panelClipId})`}>
                <rect x="130" y="120" width="106" height="60" fill="#FBBF24" className="ne-iso-solar-warmth" />
                <polygon points="145,105 175,105 135,190 105,190" fill={`url(#${glintGradId})`} className="ne-iso-solar-glint" />
              </g>

              {/* Energy trace to inverter */}
              <g className="ne-iso-particles">
                <animateMotion path={energyPath} dur="2.6s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.18; 0.82; 1" dur="2.6s" repeatCount="indefinite" />
                <circle cx={0} cy={0} r={5.5} fill={`url(#${energyGlowId})`} />
                <circle cx={0} cy={0} r={1.8} fill="#FFFFFF" />
              </g>

              {/* Inverter Box & Live Status LED */}
              <polygon points="196,192 222,182 222,216 196,226" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.5" />
              <circle cx="209" cy="204" r="3" fill="var(--cyan-accent)" className="ne-iso-rack-led" style={{ animationDuration: '1.8s' }} />
            </GlassCubePedestal>
          </>
        );
      }}
    </AnimatedIsoSvg>
  );
}

export function ServiceIllustration({
  slug,
  className = '',
  style,
}: {
  slug: ServiceIllustrationKey;
  className?: string;
  style?: CSSProperties;
}) {
  switch (slug) {
    case 'network-infrastructure':
      return <NetworkIllustration className={className} style={style} />;
    case 'cctv-security':
      return <CctvIllustration className={className} style={style} />;
    case 'website-design':
      return <WebsiteIllustration className={className} style={style} />;
    case 'mobile-app-development':
      return <MobileAppIllustration className={className} style={style} />;
    case 'it-support':
      return <ItSupportIllustration className={className} style={style} />;
    case 'solar-energy':
      return <SolarIllustration className={className} style={style} />;
  }
}

/**
 * 9. Small Isometric Keycap Icon Tiles (for bento cards & CTA orbit nodes)
 */
export function ServiceKeycapIcon({
  kind,
  size = 44,
}: {
  kind: ServiceIllustrationKey | 'local' | 'sla' | 'shield' | 'clock' | 'pin';
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Isometric keycap base */}
      <polygon points="24,6 42,15 24,24 6,15" fill="var(--surface)" stroke="var(--blue-900)" strokeWidth="1.4" />
      <polygon points="6,15 24,24 24,41 6,32" fill="var(--blue-50)" stroke="var(--blue-900)" strokeWidth="1.4" />
      <polygon points="24,24 42,15 42,32 24,41" fill="var(--blue-900)" stroke="var(--blue-900)" strokeWidth="1.4" />
      {/* Top symbol */}
      {kind === 'network-infrastructure' && (
        <path d="M18 15 H30 M24 11 V19" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" />
      )}
      {kind === 'cctv-security' && (
        <circle cx="24" cy="15" r="4" fill="var(--blue-600)" stroke="var(--blue-900)" strokeWidth="1.2" />
      )}
      {kind === 'website-design' && (
        <rect x="19" y="12" width="10" height="6" rx="1" stroke="var(--blue-600)" strokeWidth="1.6" />
      )}
      {kind === 'mobile-app-development' && (
        <rect x="21" y="11" width="6" height="8" rx="1" stroke="var(--blue-600)" strokeWidth="1.6" />
      )}
      {kind === 'it-support' && (
        <path d="M20 18 L28 12" stroke="var(--blue-600)" strokeWidth="2.2" strokeLinecap="round" />
      )}
      {kind === 'solar-energy' && (
        <polygon points="24,11 30,15 24,19 18,15" fill="var(--blue-600)" />
      )}
      {(kind === 'local' || kind === 'pin') && (
        <circle cx="24" cy="14" r="3.5" fill="var(--blue-600)" />
      )}
      {(kind === 'sla' || kind === 'shield') && (
        <path d="M20 15 L23 18 L29 12" stroke="var(--blue-600)" strokeWidth="2" strokeLinecap="round" />
      )}
      {kind === 'clock' && (
        <path d="M24 12 V15 H27" stroke="var(--blue-600)" strokeWidth="1.8" strokeLinecap="round" />
      )}
    </svg>
  );
}
