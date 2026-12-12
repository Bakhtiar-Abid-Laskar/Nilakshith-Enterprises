import { SITE } from '@/content/site';
import { buildBreadcrumbNode, buildLocalBusinessNode, buildWebsiteNode } from '@/lib/jsonld';

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDesc: string;
  cardTag: string;
  cardTitle: string;
  cardDesc: string;
  readTime: string;
  publishedDate: string;
  modifiedDate: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  jsonLd: Record<string, unknown>[];
  mainHtml: string;
}

interface BlogPostSeed {
  slug: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDesc: string;
  headline: string;
  breadcrumbName: string;
  cardTag: string;
  cardTitle: string;
  cardDesc: string;
  readTime: string;
  publishedDate: string;
  modifiedDate: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  mainHtml: string;
}

const POST_SEEDS: readonly BlogPostSeed[] = [
  {
    slug: 'how-many-cctv-cameras-home-shop-silchar',
    title: 'How Many CCTV Cameras Does a Home or Shop Need? | Nilakshith',
    description:
      'Practical CCTV camera count, blind-spot checklist, and DVR/NVR hard-disk storage sizing for homes and retail shops in Silchar, Assam.',
    ogTitle: 'How Many CCTV Cameras Does a Home or Shop Need in Silchar?',
    ogDesc:
      'Practical CCTV camera count, blind-spot checklist, and storage sizing for Silchar homes and shops.',
    headline: 'How Many CCTV Cameras Does a Home or Shop in Silchar Actually Need?',
    breadcrumbName: 'CCTV Camera Count Guide',
    cardTag: 'CCTV · DEC 2026',
    cardTitle: 'How Many CCTV Cameras Does a Home or Shop Need?',
    cardDesc: 'Practical blind-spot checklist, camera placement, and recording storage sizing.',
    readTime: '4 min read',
    publishedDate: '2026-12-06',
    modifiedDate: '2026-12-12',
    relatedServiceSlug: 'cctv-security',
    relatedServiceLabel: 'CCTV Installation & AMC Services',
    mainHtml: `<article class="section" style="padding-top:var(--space-8);">
      <div class="container" style="max-width:780px;">
        <nav aria-label="Breadcrumb" class="breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/blog">Blog</a> <span aria-hidden="true">/</span> <span aria-current="page">CCTV Camera Count Guide</span>
        </nav>
        <span class="eyebrow">Surveillance Guide · Silchar, Assam</span>
        <h1 style="margin-bottom:var(--space-2);">How Many CCTV Cameras Does a Home or Shop in Silchar Actually Need?</h1>
        <p style="font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5);">
          Published: December 6, 2026 · Updated: December 12, 2026 · Author: Nilakshith Enterprise Engineering Team
        </p>

        <p style="margin-bottom:var(--space-4); font-weight:500;">
          <strong>Short answer:</strong> Most 2–3 BHK homes in Silchar are covered effectively with <strong>4 cameras</strong> (main gate, parking/verandah, rear entry, and living-room corridor), while a typical retail shop needs <strong>4–8 cameras</strong> covering the entrance, cash counter, aisles, and godown/back door.
        </p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Start With Entry &amp; Chokepoints, Not Room Count</h2>
        <p style="margin-bottom:var(--space-4);">Over-buying cameras creates unnecessary conduit wiring cost and hard-drive load. Place weatherproof bullet cameras at exterior gates and wide-angle dome cameras at indoor chokepoints like stairs, hallways, and billing counters.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Choosing DVR/NVR Channels &amp; Storage</h2>
        <p style="margin-bottom:var(--space-4);">If you need 4 cameras today but plan to add a terrace or side-gate camera later, choose an 8-channel DVR or NVR from day one. A 1 TB surveillance-grade hard drive typically stores roughly 15–20 days of 1080p H.265 footage across 4 cameras, depending on motion activity and frame rate.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">3. Compare Recorder &amp; Brand Options</h2>
        <p style="margin-bottom:var(--space-4);">Not sure whether analog HD or PoE IP fits your building layout? Read our <a href="/blog/dvr-vs-nvr-cctv-system-guide-silchar">DVR vs NVR CCTV System Guide</a> or compare weatherproofing in <a href="/blog/hikvision-vs-dahua-vs-cp-plus-assam">Hikvision vs. Dahua vs. CP Plus in Assam</a>.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>ITU-T H.265 / HEVC Video Compression Standards for Surveillance Storage</li>
          <li>Nilakshith Enterprise <a href="/cctv-security">CCTV Camera Installation &amp; AMC Services in Silchar</a></li>
        </ul>

        <div style="background:var(--color-bg-surface); border:1px solid var(--color-border); border-radius:var(--radius-lg); padding:var(--space-5);">
          <h3 style="margin-bottom:var(--space-2);">Book an On-Site CCTV Survey in Silchar</h3>
          <p style="margin-bottom:var(--space-3);">Explore our <a href="/cctv-security">CCTV &amp; security solutions</a> or schedule a site walk-through for an itemized quote.</p>
          <a href="/contact?service=cctv-security" class="btn btn--primary">Book Site Survey</a>
        </div>
      </div>
    </article>`,
  },
  {
    slug: 'hikvision-vs-dahua-vs-cp-plus-assam',
    title: 'Hikvision vs. Dahua vs. CP Plus in Assam | Nilakshith',
    description:
      'Compare Hikvision, Dahua, and CP Plus CCTV cameras for Assam monsoon humidity, night vision, mobile apps, and surge protection.',
    ogTitle: 'Hikvision vs. Dahua vs. CP Plus in Assam',
    ogDesc:
      'Compare Hikvision, Dahua, and CP Plus CCTV cameras for Assam monsoon and power conditions.',
    headline:
      'Hikvision vs. Dahua vs. CP Plus: Which CCTV System Suits Assam’s Monsoon & Power Conditions?',
    breadcrumbName: 'Hikvision vs. Dahua vs. CP Plus',
    cardTag: 'CCTV HARDWARE · DEC 2026',
    cardTitle: 'Hikvision vs. Dahua vs. CP Plus in Assam',
    cardDesc: 'How weatherproofing, night vision, and surge protection compare in Assam.',
    readTime: '5 min read',
    publishedDate: '2026-12-06',
    modifiedDate: '2026-12-12',
    relatedServiceSlug: 'cctv-security',
    relatedServiceLabel: 'CCTV Installation & AMC Services',
    mainHtml: `<article class="section" style="padding-top:var(--space-8);">
      <div class="container" style="max-width:780px;">
        <nav aria-label="Breadcrumb" class="breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/blog">Blog</a> <span aria-hidden="true">/</span> <span aria-current="page">Hikvision vs. Dahua vs. CP Plus</span>
        </nav>
        <span class="eyebrow">CCTV Comparison · Silchar &amp; Cachar</span>
        <h1 style="margin-bottom:var(--space-2);">Hikvision vs. Dahua vs. CP Plus: Which CCTV System Suits Assam&apos;s Climate?</h1>
        <p style="font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5);">
          Published: December 6, 2026 · Updated: December 12, 2026 · Author: Nilakshith Enterprise Engineering Team
        </p>

        <p style="margin-bottom:var(--space-4); font-weight:500;">
          <strong>Short answer:</strong> Hikvision, Dahua, and CP Plus all offer reliable 2MP–5MP systems, so the deciding factors in Silchar are <strong>IP67 weatherproof housings</strong> for heavy Barak Valley rain, sealed PVC junction boxes at cable joints, and a clean UPS-backed power supply to prevent voltage-surge failures.
        </p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Weatherproofing (IP66 vs. IP67)</h2>
        <p style="margin-bottom:var(--space-4);">For outdoor gates and boundary walls exposed to Barak Valley monsoons, insist on IP67-rated cameras and weatherproof PVC junction boxes so moisture cannot corrode BNC or RJ45 connectors.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Night Vision &amp; Low-Light Clarity</h2>
        <p style="margin-bottom:var(--space-4);">Full-colour low-light sensors capture clothing and vehicle colours under streetlamps, whereas standard infrared (IR) cameras switch to black-and-white in total darkness. Pair outdoor perimeter cameras with proper mounting height to avoid rain glare.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">3. Power Protection &amp; Ongoing Maintenance</h2>
        <p style="margin-bottom:var(--space-4);">Voltage fluctuations and monsoon surges commonly damage unprotected SMPS adapters before the camera itself fails. Connect the NVR/DVR and camera power supply to a dedicated UPS, and review our <a href="/blog/what-to-check-before-signing-amc-barak-valley">AMC checklist</a> for ongoing preventive care.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>IEC 60529 Ingress Protection (IP66 / IP67) Weatherproofing Standards</li>
          <li>Nilakshith Enterprise <a href="/cctv-security">CCTV Installation &amp; AMC in Silchar</a></li>
        </ul>

        <div style="background:var(--color-bg-surface); border:1px solid var(--color-border); border-radius:var(--radius-lg); padding:var(--space-5);">
          <h3 style="margin-bottom:var(--space-2);">Get a Brand-Neutral Recommendation</h3>
          <p style="margin-bottom:var(--space-3);">We install Hikvision, Dahua, and CP Plus across Silchar and Cachar. Compare options on our <a href="/cctv-security">CCTV &amp; Security page</a>.</p>
          <a href="/contact?service=cctv-security" class="btn btn--primary">Request a Quote</a>
        </div>
      </div>
    </article>`,
  },
  {
    slug: 'dvr-vs-nvr-cctv-system-guide-silchar',
    title: 'DVR vs NVR: Which CCTV System Fits Your Property? | Nilakshith',
    description:
      'Understand the difference between DVR (HD coaxial) and NVR (IP PoE) CCTV systems for homes, shops, and offices in Silchar and Barak Valley.',
    ogTitle: 'DVR vs NVR: Choosing a CCTV System in Silchar',
    ogDesc:
      'Compare HD DVR coaxial setups and PoE IP NVR systems for homes, shops, and commercial buildings in Silchar.',
    headline: 'DVR vs NVR: Which CCTV System Should You Choose in Silchar?',
    breadcrumbName: 'DVR vs NVR Guide',
    cardTag: 'CCTV ARCHITECTURE · DEC 2026',
    cardTitle: 'DVR vs NVR: Which CCTV System Should You Choose?',
    cardDesc: 'Key differences in cabling, image clarity, PoE power, and expandability.',
    readTime: '4 min read',
    publishedDate: '2026-12-12',
    modifiedDate: '2026-12-12',
    relatedServiceSlug: 'cctv-security',
    relatedServiceLabel: 'CCTV Installation & AMC Services',
    mainHtml: `<article class="section" style="padding-top:var(--space-8);">
      <div class="container" style="max-width:780px;">
        <nav aria-label="Breadcrumb" class="breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/blog">Blog</a> <span aria-hidden="true">/</span> <span aria-current="page">DVR vs NVR Guide</span>
        </nav>
        <span class="eyebrow">CCTV Planning · Silchar &amp; Barak Valley</span>
        <h1 style="margin-bottom:var(--space-2);">DVR vs NVR: Which CCTV System Should You Choose in Silchar?</h1>
        <p style="font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5);">
          Published: December 12, 2026 · Updated: December 12, 2026 · Author: Nilakshith Enterprise Engineering Team
        </p>

        <p style="margin-bottom:var(--space-4); font-weight:500;">
          <strong>Short answer:</strong> Choose a <strong>DVR (Digital Video Recorder)</strong> with coaxial cable if you are upgrading existing analog wiring on a tight budget, and choose an <strong>NVR (Network Video Recorder)</strong> with PoE IP cameras and Cat6 cabling for new commercial buildings, clearer digital zoom, and easier multi-floor expansion.
        </p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Cabling &amp; Power Differences</h2>
        <p style="margin-bottom:var(--space-4);">HD analog DVR cameras use 3+1 coaxial cable (carrying video plus DC power separately to each camera). IP NVR systems run over Cat6 Ethernet cable using Power over Ethernet (PoE), carrying both data and power over a single cable from a PoE switch or NVR port.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Image Detail &amp; Multi-Floor Expansion</h2>
        <p style="margin-bottom:var(--space-4);">Because IP cameras encode digital video inside the camera body, NVR setups scale cleanly across large campuses or multi-floor buildings via <a href="/network-infrastructure">structured Cat6/fiber uplinks and PoE switches</a>. For smaller 4-camera retail shops or single-storey homes, modern 2MP/5MP HD DVR systems remain practical and cost-effective.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">3. Remote Viewing &amp; Storage</h2>
        <p style="margin-bottom:var(--space-4);">Both DVR and NVR systems support smartphone live view and playback when connected to your site network. Always size surveillance-grade hard drives (e.g., 1 TB to 4 TB+) for your desired retention window.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>IEEE 802.3af / 802.3at Power over Ethernet (PoE) Standards &amp; ONVIF Interoperability</li>
          <li>Nilakshith Enterprise <a href="/cctv-security">CCTV Camera Installation &amp; AMC</a></li>
        </ul>

        <div style="background:var(--color-bg-surface); border:1px solid var(--color-border); border-radius:var(--radius-lg); padding:var(--space-5);">
          <h3 style="margin-bottom:var(--space-2);">Compare DVR &amp; NVR Quotes for Your Site</h3>
          <p style="margin-bottom:var(--space-3);">Schedule a site survey in Silchar or Cachar to compare HD DVR and PoE IP NVR options side by side.</p>
          <a href="/contact?service=cctv-security" class="btn btn--primary">Request a CCTV Quote</a>
        </div>
      </div>
    </article>`,
  },
  {
    slug: 'why-office-wifi-drops-vlan-access-points',
    title: 'Why Office Wireless Drops & How VLANs Fix It | Nilakshith',
    description:
      'Learn why commercial office wireless networks drop under load and how wired PoE access points, managed switches, and VLAN segmentation fix congestion.',
    ogTitle: 'Why Office Wireless Drops Under Load & How VLANs Fix It',
    ogDesc:
      'Learn why office wireless networks drop under load and how access points and VLAN segmentation fix congestion.',
    headline: 'Why Office Wireless Drops Under Load — And How VLANs & Access Points Fix It',
    breadcrumbName: 'Office Wireless & VLANs',
    cardTag: 'IT NETWORKING · DEC 2026',
    cardTitle: 'Why Office Wireless Drops Under Load — And How VLANs Fix It',
    cardDesc: 'Resolving dead zones and LAN congestion with PoE access points and VLANs.',
    readTime: '4 min read',
    publishedDate: '2026-12-06',
    modifiedDate: '2026-12-12',
    relatedServiceSlug: 'network-infrastructure',
    relatedServiceLabel: 'IT Networking & LAN/WAN Services',
    mainHtml: `<article class="section" style="padding-top:var(--space-8);">
      <div class="container" style="max-width:780px;">
        <nav aria-label="Breadcrumb" class="breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/blog">Blog</a> <span aria-hidden="true">/</span> <span aria-current="page">Office Wireless &amp; VLANs</span>
        </nav>
        <span class="eyebrow">IT Networking · Silchar &amp; Barak Valley</span>
        <h1 style="margin-bottom:var(--space-3);">Why Office Wireless Drops Under Load — And How VLANs &amp; Access Points Fix It</h1>
        <div class="blog-meta" style="display:flex; flex-wrap:wrap; gap:var(--space-3); font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5); padding-bottom:var(--space-4); border-bottom:1px solid var(--color-border);">
          <span>By Nilakshith Enterprise Engineering Team</span>
          <span>·</span>
          <span>Updated: Dec 12, 2026</span>
        </div>
        <p style="font-size:var(--text-lg); line-height:1.75; margin-bottom:var(--space-5);"><strong>Short answer:</strong> Most office disconnections happen inside the building rather than on the external line — a single consumer router cannot handle 25–40 devices across concrete partitions. Replacing repeaters with wired PoE access points and VLAN segmentation fixes roaming drops and traffic congestion.</p>
        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Why a Single Wireless Device Fails in Commercial Spaces</h2>
        <p style="margin-bottom:var(--space-4);">Reinforced concrete walls, glass partitions, and simultaneous staff phones, laptops, and POS terminals overwhelm basic single-unit setups. Devices cling to weak signals instead of roaming cleanly.</p>
        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Wired Access Points Over Structured Cabling</h2>
        <p style="margin-bottom:var(--space-4);">Deploying ceiling-mounted Power-over-Ethernet (PoE) access points connected via Cat6 structured cabling distributes client load evenly across rooms and floors without wireless repeater bottlenecks.</p>
        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">3. VLAN Segmentation for Security and Stability</h2>
        <p style="margin-bottom:var(--space-4);">Separating Staff, Guest, and CCTV/IoT traffic onto dedicated IEEE 802.1Q VLANs on a managed L2/L3 switch prevents broadcast storms and keeps internal servers and cameras isolated from visitor devices. See also our <a href="/blog/office-lan-wan-vlan-network-setup-guide">Office Networking Setup Guide</a>.</p>
        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>IEEE 802.1Q Virtual LAN (VLAN) &amp; IEEE 802.11 Wireless Roaming Standards</li>
          <li>Nilakshith Enterprise <a href="/network-infrastructure">IT Networking &amp; LAN/WAN Infrastructure</a></li>
        </ul>
        <p style="margin-top:var(--space-6);"><a href="/network-infrastructure" class="btn btn--primary">Explore IT Networking Services</a> <a href="/contact?service=network-infrastructure" class="btn btn--outline">Request a Site Assessment</a></p>
      </div>
    </article>`,
  },
  {
    slug: 'office-lan-wan-vlan-network-setup-guide',
    title: 'Office Networking Setup Guide: LAN, WAN & Cabling | Nilakshith',
    description:
      'Complete office networking setup guide for Silchar businesses: LAN vs WAN, Cat6 structured cabling, managed switches, routers, and server racks.',
    ogTitle: 'Office Networking Setup Guide: LAN, WAN & Structured Cabling',
    ogDesc:
      'How to plan LAN/WAN cabling, PoE switches, routers, and wall-mount racks for offices and schools in Silchar.',
    headline: 'Office Networking Setup Guide: LAN, WAN, Switches & Structured Cabling in Silchar',
    breadcrumbName: 'Office Networking Guide',
    cardTag: 'LAN / WAN · DEC 2026',
    cardTitle: 'Office Networking Setup Guide: LAN, WAN & Cabling',
    cardDesc: 'Understanding LAN vs WAN, Cat6 cabling, rack design, and troubleshooting.',
    readTime: '5 min read',
    publishedDate: '2026-12-12',
    modifiedDate: '2026-12-12',
    relatedServiceSlug: 'network-infrastructure',
    relatedServiceLabel: 'IT Networking & LAN/WAN Services',
    mainHtml: `<article class="section" style="padding-top:var(--space-8);">
      <div class="container" style="max-width:780px;">
        <nav aria-label="Breadcrumb" class="breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/blog">Blog</a> <span aria-hidden="true">/</span> <span aria-current="page">Office Networking Guide</span>
        </nav>
        <span class="eyebrow">IT Infrastructure · Silchar &amp; Cachar</span>
        <h1 style="margin-bottom:var(--space-2);">Office Networking Setup Guide: LAN, WAN, Switches &amp; Structured Cabling</h1>
        <p style="font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5);">
          Published: December 12, 2026 · Updated: December 12, 2026 · Author: Nilakshith Enterprise Engineering Team
        </p>

        <p style="margin-bottom:var(--space-4); font-weight:500;">
          <strong>Short answer:</strong> A dependable office network separates internal <strong>LAN</strong> cabling (Cat6 drops, patch panels, managed switches, and PoE access points) from <strong>WAN</strong> perimeter routing and firewall security — mounted inside a labeled, lockable rack so faults can be isolated in minutes.
        </p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Difference Between LAN and WAN Networking</h2>
        <p style="margin-bottom:var(--space-4);">Your <strong>LAN (Local Area Network)</strong> connects workstations, printers, billing terminals, IP cameras, and servers within your office or campus at Gigabit speeds. Your <strong>WAN (Wide Area Network)</strong> links your internal LAN to external telecom circuits or branch offices via an enterprise router and firewall.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Essential Components for a Small or Mid-Sized Office</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-4);">
          <li><strong>Structured Cat6/Cat6A Cabling:</strong> Terminated cleanly into keystone jacks and numbered patch panels inside PVC trunking.</li>
          <li><strong>Managed Gigabit / PoE Switch:</strong> Powers IP phones, ceiling wireless access points, and PoE CCTV cameras while supporting VLAN isolation.</li>
          <li><strong>Lockable Wall-Mount or 42U Rack:</strong> Protects switches, fiber media converters, and UPS backup from dust and accidental unplugging.</li>
        </ul>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">3. How Businesses Troubleshoot Network Connectivity Problems</h2>
        <p style="margin-bottom:var(--space-4);">When office connectivity drops, structured port labeling lets technicians test layer-by-layer: verify patch-cord and wall-jack continuity, check switch PoE/link LEDs, isolate VLAN broadcast loops, and separate internal LAN issues from WAN gateway faults.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>TIA/EIA-568 Commercial Building Structured Cabling Standards</li>
          <li>Nilakshith Enterprise <a href="/network-infrastructure">IT Networking &amp; LAN/WAN Solutions in Silchar</a></li>
        </ul>

        <div style="background:var(--color-bg-surface); border:1px solid var(--color-border); border-radius:var(--radius-lg); padding:var(--space-5);">
          <h3 style="margin-bottom:var(--space-2);">Plan Your Office Network With Local Engineers</h3>
          <p style="margin-bottom:var(--space-3);">See our <a href="/projects">dressed 42U &amp; wall-mount rack builds</a> or book an office network survey in Silchar.</p>
          <a href="/contact?service=network-infrastructure" class="btn btn--primary">Request Network Survey</a>
        </div>
      </div>
    </article>`,
  },
  {
    slug: 'what-to-check-before-signing-amc-barak-valley',
    title: 'What to Check Before Signing an AMC Contract | Nilakshith',
    description:
      'A practical checklist of response terms, preventive maintenance visits, and spare-part exclusions before signing an IT or CCTV AMC contract in Barak Valley.',
    ogTitle: 'What to Check Before Signing an IT or CCTV AMC',
    ogDesc:
      'Response terms, preventive visits, and exclusions to verify before signing an IT or CCTV AMC.',
    headline: 'What to Check Before Signing an IT or CCTV AMC Contract in Barak Valley',
    breadcrumbName: 'AMC Contract Checklist',
    cardTag: 'AMC & SUPPORT · DEC 2026',
    cardTitle: 'What to Check Before Signing an IT or CCTV AMC',
    cardDesc: 'Preventive visits, spare-part terms, and coverage checks before signing.',
    readTime: '4 min read',
    publishedDate: '2026-12-06',
    modifiedDate: '2026-12-12',
    relatedServiceSlug: 'it-support',
    relatedServiceLabel: 'IT Support & AMC Services',
    mainHtml: `<article class="section" style="padding-top:var(--space-8);">
      <div class="container" style="max-width:780px;">
        <nav aria-label="Breadcrumb" class="breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/blog">Blog</a> <span aria-hidden="true">/</span> <span aria-current="page">AMC Contract Checklist</span>
        </nav>
        <span class="eyebrow">AMC &amp; Maintenance · Silchar &amp; Barak Valley</span>
        <h1 style="margin-bottom:var(--space-2);">What to Check Before Signing an IT or CCTV AMC Contract</h1>
        <p style="font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5);">
          Published: December 6, 2026 · Updated: December 12, 2026 · Author: Nilakshith Enterprise Engineering Team
        </p>

        <p style="margin-bottom:var(--space-4); font-weight:500;">
          <strong>Short answer:</strong> Before signing any Annual Maintenance Contract (AMC) in Silchar or Barak Valley, confirm four specifics in writing: (1) on-site visit turnaround expectations, (2) scheduled preventive visits per year, (3) whether consumables and spares (BNCs, power adapters, hard drives) are included or billed separately, and (4) local technician availability.
        </p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Comprehensive vs. Non-Comprehensive AMC</h2>
        <p style="margin-bottom:var(--space-4);">A non-comprehensive AMC covers technician visits, lens cleaning, NVR health checks, and minor connector fixes, while spare hardware (hard drives, damaged cameras, PSUs) is billed on approval. A comprehensive AMC bundles specified spare replacements.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Preventive Checks Prevent Silent Recording Failures</h2>
        <p style="margin-bottom:var(--space-4);">Many shops discover a failed surveillance hard drive or loose power adapter only after an incident. Scheduled preventive visits verify recording retention, time sync, camera angles, and rack ventilation.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>Nilakshith Enterprise <a href="/cctv-security#amc">CCTV Annual Maintenance Contracts (AMC)</a></li>
          <li>Nilakshith Enterprise <a href="/it-support">IT Support &amp; Office AMC Services</a></li>
          <li>Nilakshith Enterprise <a href="/terms">Terms of Service</a></li>
        </ul>

        <div style="background:var(--color-bg-surface); border:1px solid var(--color-border); border-radius:var(--radius-lg); padding:var(--space-5);">
          <h3 style="margin-bottom:var(--space-2);">Need an AMC Quote for Your Premises?</h3>
          <p style="margin-bottom:var(--space-3);">Review our <a href="/cctv-security#amc">CCTV AMC</a> and <a href="/it-support">IT AMC</a> options or request a tailored quote.</p>
          <a href="/contact?service=cctv-security" class="btn btn--primary">Request AMC Quote</a>
        </div>
      </div>
    </article>`,
  },
];

export const BLOG_POSTS: readonly BlogPost[] = POST_SEEDS.map((seed) => {
  const canonical = `${SITE.url}/blog/${seed.slug}`;
  return {
    slug: seed.slug,
    title: seed.title,
    description: seed.description,
    canonical,
    ogTitle: seed.ogTitle,
    ogDesc: seed.ogDesc,
    cardTag: seed.cardTag,
    cardTitle: seed.cardTitle,
    cardDesc: seed.cardDesc,
    readTime: seed.readTime,
    publishedDate: seed.publishedDate,
    modifiedDate: seed.modifiedDate,
    relatedServiceSlug: seed.relatedServiceSlug,
    relatedServiceLabel: seed.relatedServiceLabel,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@graph': [
          buildLocalBusinessNode(),
          buildWebsiteNode(),
          {
            '@type': 'BlogPosting',
            '@id': `${canonical}#article`,
            headline: seed.headline,
            description: seed.description,
            image: `${SITE.url}/images/og-nilakshith.webp`,
            datePublished: seed.publishedDate,
            dateModified: seed.modifiedDate,
            inLanguage: 'en-IN',
            author: {
              '@type': 'Organization',
              name: `${SITE.name} Engineering Team`,
            },
            publisher: { '@id': `${SITE.url}/#business` },
            mainEntityOfPage: canonical,
          },
          buildBreadcrumbNode([
            { name: 'Home', url: `${SITE.url}/` },
            { name: 'Blog', url: `${SITE.url}/blog` },
            { name: seed.breadcrumbName, url: canonical },
          ]),
        ],
      },
    ],
    mainHtml: seed.mainHtml,
  };
});

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
