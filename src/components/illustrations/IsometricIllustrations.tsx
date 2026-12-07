import type { CSSProperties } from 'react';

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
}

/**
 * Shared architectural glass-cube enclosure + round pedestal + dashed construction lines.
 */
function GlassCubePedestal({ children }: { children: React.ReactNode }) {
  return (
    <g>
      {/* Subtle ground shadow */}
      <ellipse cx="180" cy="284" rx="108" ry="22" fill="#17365C" fillOpacity="0.08" />

      {/* Round pedestal */}
      <path
        d="M84 268 C84 282 276 282 276 268 L276 254 C276 268 84 268 84 254 Z"
        fill="#E4EDF7"
        stroke="#17365C"
        strokeWidth="1.5"
      />
      <ellipse
        cx="180"
        cy="254"
        rx="96"
        ry="20"
        fill="#FFFFFF"
        stroke="#17365C"
        strokeWidth="1.5"
      />
      <ellipse
        cx="180"
        cy="254"
        rx="74"
        ry="14"
        fill="none"
        stroke="#6EA1D4"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Back dashed construction lines of glass cube */}
      <path
        d="M180 56 L180 184 M180 184 L82 224 M180 184 L278 224"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Isometric glass cube back faces */}
      <polygon
        points="180,56 278,96 278,224 180,184"
        fill="#E4EDF7"
        fillOpacity="0.28"
        stroke="#94A3B8"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <polygon
        points="180,56 82,96 82,224 180,184"
        fill="#F8FAFC"
        fillOpacity="0.45"
        stroke="#94A3B8"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Subject */}
      {children}

      {/* Front translucent glass cube edges */}
      <polygon
        points="180,56 278,96 180,136 82,96"
        fill="#FFFFFF"
        fillOpacity="0.16"
        stroke="#25568A"
        strokeWidth="1.25"
        strokeDasharray="5 4"
      />
      <line
        x1="82"
        y1="96"
        x2="82"
        y2="224"
        stroke="#25568A"
        strokeWidth="1.25"
        strokeDasharray="5 4"
      />
      <line
        x1="278"
        y1="96"
        x2="278"
        y2="224"
        stroke="#25568A"
        strokeWidth="1.25"
        strokeDasharray="5 4"
      />
      <path
        d="M82 224 L180 264 L278 224"
        fill="none"
        stroke="#25568A"
        strokeWidth="1.25"
        strokeDasharray="5 4"
      />
      <line
        x1="180"
        y1="136"
        x2="180"
        y2="264"
        stroke="#6EA1D4"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
    </g>
  );
}

/**
 * 1. Hero Connected Block: Network rack + CCTV dome + Solar panel + App screen linked by signal lines
 */
export function HeroConnectedBlockIllustration({ className = '', style }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 420 340"
      className={className}
      style={style}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Pedestal base straddling horizon */}
      <ellipse cx="210" cy="306" rx="140" ry="24" fill="#020617" fillOpacity="0.35" />
      <path
        d="M82 286 C82 302 338 302 338 286 L338 268 C338 284 82 284 82 268 Z"
        fill="#17365C"
        stroke="#6EA1D4"
        strokeWidth="1.5"
      />
      <ellipse
        cx="210"
        cy="268"
        rx="128"
        ry="22"
        fill="#FFFFFF"
        stroke="#17365C"
        strokeWidth="1.5"
      />
      <ellipse
        cx="210"
        cy="268"
        rx="98"
        ry="15"
        fill="#E4EDF7"
        stroke="#25568A"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Translucent architectural frame */}
      <polygon
        points="210,36 334,86 210,136 86,86"
        fill="#FFFFFF"
        fillOpacity="0.4"
        stroke="#25568A"
        strokeWidth="1.2"
        strokeDasharray="5 4"
      />
      <path
        d="M86 86 L86 234 L210 284 L334 234 L334 86"
        stroke="#25568A"
        strokeWidth="1.2"
        strokeDasharray="5 4"
        fill="none"
      />
      <line x1="210" y1="136" x2="210" y2="284" stroke="#6EA1D4" strokeWidth="1" strokeDasharray="3 4" />

      {/* Central Isometric Server Rack */}
      <polygon points="175,118 225,98 258,112 208,132" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
      <polygon points="175,118 208,132 208,242 175,228" fill="#F1F5F9" stroke="#17365C" strokeWidth="1.5" />
      <polygon points="208,132 258,112 258,222 208,242" fill="#17365C" stroke="#17365C" strokeWidth="1.5" />
      {/* Rack server blades */}
      <line x1="214" y1="150" x2="252" y2="135" stroke="#6EA1D4" strokeWidth="2.5" />
      <line x1="214" y1="168" x2="252" y2="153" stroke="#25568A" strokeWidth="2.5" />
      <line x1="214" y1="186" x2="252" y2="171" stroke="#6EA1D4" strokeWidth="2.5" />
      <line x1="214" y1="204" x2="252" y2="189" stroke="#25568A" strokeWidth="2.5" />
      <circle cx="246" cy="147" r="2.2" fill="#25D366" />
      <circle cx="246" cy="183" r="2.2" fill="#6EA1D4" />

      {/* Top-Right: Solar Panel Array */}
      <g transform="translate(0,-6)">
        <polygon points="244,72 308,48 336,68 272,92" fill="#17365C" stroke="#17365C" strokeWidth="1.5" />
        <line x1="265" y1="64" x2="293" y2="84" stroke="#6EA1D4" strokeWidth="1" />
        <line x1="286" y1="56" x2="314" y2="76" stroke="#6EA1D4" strokeWidth="1" />
        <line x1="258" y1="82" x2="322" y2="58" stroke="#6EA1D4" strokeWidth="1" />
      </g>

      {/* Left: CCTV Dome Node */}
      <g transform="translate(-8, 4)">
        <polygon points="104,148 148,130 166,138 122,156" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <path d="M116 144 C116 122 154 122 154 144 Z" fill="#F8FAFC" stroke="#17365C" strokeWidth="1.5" />
        <circle cx="135" cy="138" r="7" fill="#17365C" />
        <circle cx="137" cy="136" r="2.5" fill="#6EA1D4" />
      </g>

      {/* Front-Right: App & Web Interface Card */}
      <g transform="translate(8, 12)">
        <polygon points="248,166 306,144 306,204 248,226" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="254,174 300,157 300,170 254,187" fill="#25568A" />
        <line x1="256" y1="196" x2="294" y2="181" stroke="#17365C" strokeWidth="2" />
        <line x1="256" y1="206" x2="286" y2="195" stroke="#6EA1D4" strokeWidth="2" />
      </g>

      {/* Signal lines linking nodes to rack */}
      <path
        d="M158 148 L190 162 M276 88 L236 112 M254 188 L236 178"
        stroke="#25568A"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <circle cx="190" cy="162" r="3.5" fill="#25568A" stroke="#FFFFFF" strokeWidth="1.2" />
      <circle cx="236" cy="112" r="3.5" fill="#25568A" stroke="#FFFFFF" strokeWidth="1.2" />
      <circle cx="236" cy="178" r="3.5" fill="#25568A" stroke="#FFFFFF" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * 2. Network Infrastructure: Rack, patch panel, fibre line, wireless AP
 */
export function NetworkIllustration({ className = '', style }: IllustrationProps) {
  return (
    <svg viewBox="0 0 360 310" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <GlassCubePedestal>
        {/* Main Network Rack */}
        <polygon points="145,108 195,88 228,102 178,122" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="145,108 178,122 178,224 145,210" fill="#F1F5F9" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="178,122 228,102 228,204 178,224" fill="#17365C" stroke="#17365C" strokeWidth="1.5" />
        {/* Patch panels */}
        <line x1="184" y1="138" x2="222" y2="123" stroke="#6EA1D4" strokeWidth="3" />
        <line x1="184" y1="156" x2="222" y2="141" stroke="#25568A" strokeWidth="3" />
        <line x1="184" y1="174" x2="222" y2="159" stroke="#6EA1D4" strokeWidth="3" />
        <line x1="184" y1="192" x2="222" y2="177" stroke="#25568A" strokeWidth="3" />
        {/* Fiber line & Access Point */}
        <path d="M145 190 C112 190 110 156 130 144" stroke="#25568A" strokeWidth="2" strokeDasharray="4 3" />
        <ellipse cx="122" cy="140" rx="18" ry="8" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <path d="M112 124 C118 118 126 118 132 124" stroke="#25568A" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M106 118 C116 108 128 108 138 118" stroke="#6EA1D4" strokeWidth="1.5" strokeLinecap="round" />
      </GlassCubePedestal>
    </svg>
  );
}

/**
 * 3. CCTV & Security: Dome camera, NVR box, shield
 */
export function CctvIllustration({ className = '', style }: IllustrationProps) {
  return (
    <svg viewBox="0 0 360 310" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <GlassCubePedestal>
        {/* NVR Box */}
        <polygon points="122,190 184,166 238,188 176,212" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="122,190 176,212 176,234 122,212" fill="#E2E8F0" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="176,212 238,188 238,210 176,234" fill="#17365C" stroke="#17365C" strokeWidth="1.5" />
        <circle cx="188" cy="218" r="2.5" fill="#25D366" />
        <circle cx="198" cy="214" r="2.5" fill="#6EA1D4" />

        {/* Dome Camera */}
        <ellipse cx="164" cy="138" rx="34" ry="13" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <path d="M134 138 C134 106 194 106 194 138" fill="#F8FAFC" stroke="#17365C" strokeWidth="1.5" />
        <circle cx="164" cy="126" r="10" fill="#17365C" />
        <circle cx="167" cy="123" r="3.5" fill="#6EA1D4" />

        {/* Security Shield */}
        <path
          d="M214 122 L242 132 L242 156 C242 172 228 182 214 188 C200 182 186 172 186 156 L186 132 Z"
          fill="#25568A"
          stroke="#17365C"
          strokeWidth="1.5"
        />
        <path d="M204 154 L211 161 L226 146" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </GlassCubePedestal>
    </svg>
  );
}

/**
 * 4. Website Design: Layered browser windows with performance gauge
 */
export function WebsiteIllustration({ className = '', style }: IllustrationProps) {
  return (
    <svg viewBox="0 0 360 310" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <GlassCubePedestal>
        {/* Back browser window */}
        <polygon points="122,126 218,88 218,176 122,214" fill="#E4EDF7" stroke="#17365C" strokeWidth="1.5" />
        {/* Front browser window */}
        <polygon points="146,138 246,100 246,192 146,230" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="146,138 246,100 246,116 146,154" fill="#17365C" />
        <line x1="158" y1="168" x2="210" y2="148" stroke="#25568A" strokeWidth="3" />
        <line x1="158" y1="182" x2="232" y2="154" stroke="#94A3B8" strokeWidth="2" />
        <line x1="158" y1="194" x2="220" y2="170" stroke="#94A3B8" strokeWidth="2" />

        {/* Performance Gauge Badge */}
        <circle cx="222" cy="186" r="24" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <path d="M206 190 A 16 16 0 1 1 238 190" stroke="#25568A" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="222" y1="186" x2="231" y2="176" stroke="#17365C" strokeWidth="2" strokeLinecap="round" />
      </GlassCubePedestal>
    </svg>
  );
}

/**
 * 5. Mobile Apps: Phone with stacked UI cards and API nodes
 */
export function MobileAppIllustration({ className = '', style }: IllustrationProps) {
  return (
    <svg viewBox="0 0 360 310" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <GlassCubePedestal>
        {/* Isometric Smartphone */}
        <polygon points="146,106 206,82 222,90 162,114" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="146,106 162,114 162,226 146,218" fill="#E2E8F0" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="162,114 222,90 222,202 162,226" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        {/* Screen UI */}
        <polygon points="168,124 216,105 216,132 168,151" fill="#17365C" />
        <polygon points="168,158 216,139 216,162 168,181" fill="#E4EDF7" stroke="#25568A" strokeWidth="1" />
        <polygon points="168,188 216,169 216,192 168,211" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />

        {/* Floating API Node */}
        <circle cx="122" cy="148" r="10" fill="#25568A" stroke="#17365C" strokeWidth="1.5" />
        <circle cx="242" cy="158" r="10" fill="#6EA1D4" stroke="#17365C" strokeWidth="1.5" />
        <path d="M132 148 L156 148 M222 154 L232 156" stroke="#25568A" strokeWidth="1.5" strokeDasharray="3 3" />
      </GlassCubePedestal>
    </svg>
  );
}

/**
 * 6. IT Support: Workstation with diagnostic panel & wrench
 */
export function ItSupportIllustration({ className = '', style }: IllustrationProps) {
  return (
    <svg viewBox="0 0 360 310" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <GlassCubePedestal>
        {/* Workstation Monitor */}
        <polygon points="136,120 224,86 224,162 136,196" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="144,128 216,100 216,154 144,182" fill="#17365C" />
        {/* Diagnostic wave */}
        <polyline
          points="152,158 166,152 174,136 184,158 194,132 208,126"
          stroke="#6EA1D4"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Desk Base */}
        <polygon points="122,202 192,174 242,194 172,222" fill="#F1F5F9" stroke="#17365C" strokeWidth="1.5" />
        {/* Wrench icon badge */}
        <circle cx="222" cy="170" r="18" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <path
          d="M216 176 L228 164 M225 161 L231 167"
          stroke="#25568A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </GlassCubePedestal>
    </svg>
  );
}

/**
 * 7. Solar Energy: Roof-mounted panels with inverter
 */
export function SolarIllustration({ className = '', style }: IllustrationProps) {
  return (
    <svg viewBox="0 0 360 310" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <GlassCubePedestal>
        {/* Roof Base */}
        <polygon points="118,176 180,138 244,164 182,202" fill="#F1F5F9" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="118,176 182,202 182,226 118,200" fill="#E2E8F0" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="182,202 244,164 244,188 182,226" fill="#CBD5E1" stroke="#17365C" strokeWidth="1.5" />

        {/* Solar Panel Array */}
        <polygon points="132,158 188,124 232,142 176,176" fill="#17365C" stroke="#17365C" strokeWidth="1.5" />
        <line x1="154" y1="145" x2="198" y2="163" stroke="#6EA1D4" strokeWidth="1" />
        <line x1="172" y1="134" x2="216" y2="152" stroke="#6EA1D4" strokeWidth="1" />
        <line x1="154" y1="167" x2="210" y2="133" stroke="#6EA1D4" strokeWidth="1" />

        {/* Inverter Box */}
        <polygon points="196,192 222,182 222,216 196,226" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <circle cx="209" cy="204" r="3" fill="#25D366" />
      </GlassCubePedestal>
    </svg>
  );
}

/**
 * 8. Model Team Hub Illustration: Single local team integrating all pillars
 */
export function ModelTeamIllustration({ className = '', style }: IllustrationProps) {
  return (
    <svg viewBox="0 0 360 310" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <GlassCubePedestal>
        {/* Central Core Cube */}
        <polygon points="180,116 226,136 180,156 134,136" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="134,136 180,156 180,206 134,186" fill="#E4EDF7" stroke="#17365C" strokeWidth="1.5" />
        <polygon points="180,156 226,136 226,186 180,206" fill="#17365C" stroke="#17365C" strokeWidth="1.5" />

        {/* 4 Orbiting Corner Nodes */}
        <circle cx="116" cy="118" r="12" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <circle cx="244" cy="118" r="12" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <circle cx="116" cy="202" r="12" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />
        <circle cx="244" cy="202" r="12" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.5" />

        <path
          d="M126 124 L152 138 M234 124 L208 138 M126 196 L152 182 M234 196 L208 182"
          stroke="#25568A"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
      </GlassCubePedestal>
    </svg>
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
      <polygon points="24,6 42,15 24,24 6,15" fill="#FFFFFF" stroke="#17365C" strokeWidth="1.4" />
      <polygon points="6,15 24,24 24,41 6,32" fill="#E4EDF7" stroke="#17365C" strokeWidth="1.4" />
      <polygon points="24,24 42,15 42,32 24,41" fill="#17365C" stroke="#17365C" strokeWidth="1.4" />
      {/* Top symbol */}
      {kind === 'network-infrastructure' && (
        <path d="M18 15 H30 M24 11 V19" stroke="#25568A" strokeWidth="2" strokeLinecap="round" />
      )}
      {kind === 'cctv-security' && (
        <circle cx="24" cy="15" r="4" fill="#25568A" stroke="#17365C" strokeWidth="1.2" />
      )}
      {kind === 'website-design' && (
        <rect x="19" y="12" width="10" height="6" rx="1" stroke="#25568A" strokeWidth="1.6" />
      )}
      {kind === 'mobile-app-development' && (
        <rect x="21" y="11" width="6" height="8" rx="1" stroke="#25568A" strokeWidth="1.6" />
      )}
      {kind === 'it-support' && (
        <path d="M20 18 L28 12" stroke="#25568A" strokeWidth="2.2" strokeLinecap="round" />
      )}
      {kind === 'solar-energy' && (
        <polygon points="24,11 30,15 24,19 18,15" fill="#25568A" />
      )}
      {(kind === 'local' || kind === 'pin') && (
        <circle cx="24" cy="14" r="3.5" fill="#25568A" />
      )}
      {(kind === 'sla' || kind === 'shield') && (
        <path d="M20 15 L23 18 L29 12" stroke="#25568A" strokeWidth="2" strokeLinecap="round" />
      )}
      {kind === 'clock' && (
        <path d="M24 12 V15 H27" stroke="#25568A" strokeWidth="1.8" strokeLinecap="round" />
      )}
    </svg>
  );
}
