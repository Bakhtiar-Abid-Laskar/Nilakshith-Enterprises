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
      'A practical guide to camera placement, recorder capacity, and storage planning for homes and shops in Silchar.',
    ogTitle: 'How Many CCTV Cameras Does a Home or Shop Need in Silchar?',
    ogDesc:
      'Plan camera placement and recording storage for a home or shop in Silchar.',
    headline: 'How Many CCTV Cameras Does a Home or Shop Need?',
    breadcrumbName: 'CCTV Camera Count Guide',
    cardTag: 'CCTV · DEC 2026',
    cardTitle: 'How Many CCTV Cameras Does a Home or Shop Need?',
    cardDesc: 'Plan camera positions, recorder capacity, and storage for your property.',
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
        <span class="eyebrow">CCTV planning · Silchar</span>
        <h1 style="margin-bottom:var(--space-2);">How Many CCTV Cameras Does a Home or Shop Need?</h1>
        <p style="font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5);">
          Published: December 6, 2026 · Updated: December 12, 2026 · Nilakshith Enterprise
        </p>

        <p style="margin-bottom:var(--space-4); font-weight:500;">
          <strong>Starting point:</strong> A 2–3 BHK home may need around <strong>four cameras</strong> to cover key entrances and shared areas. A shop may need <strong>four to eight</strong>, depending on its layout. These are examples only; a site assessment is needed to plan coverage.
        </p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Plan for entrances and shared areas</h2>
        <p style="margin-bottom:var(--space-4);">Start with the areas you need to monitor: entrances, parking, corridors, counters, or stock rooms. Camera type and placement depend on lighting, distance, mounting points, and the level of detail required.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Allow room to expand</h2>
        <p style="margin-bottom:var(--space-4);">Choose a recorder with enough channels for the cameras you need now and any likely additions. Storage depends on camera resolution, frame rate, compression, and recording settings, so confirm the expected retention period when specifying the hard drive.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">3. Select a recorder and camera system</h2>
        <p style="margin-bottom:var(--space-4);">DVR and NVR systems use different camera and cabling setups. Compare the options in our <a href="/blog/dvr-vs-nvr-cctv-system-guide-silchar">DVR vs NVR guide</a>, then consider weather protection and low-light performance in our <a href="/blog/hikvision-vs-dahua-vs-cp-plus-assam">camera brand comparison</a>.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>ITU-T H.265 / HEVC Video Compression Standards for Surveillance Storage</li>
          <li>Nilakshith Enterprise <a href="/cctv-security">CCTV Camera Installation &amp; AMC Services in Silchar</a></li>
        </ul>

        <div style="background:var(--color-bg-surface); border:1px solid var(--color-border); border-radius:var(--radius-lg); padding:var(--space-5);">
          <h3 style="margin-bottom:var(--space-2);">Plan a CCTV system for your property</h3>
          <p style="margin-bottom:var(--space-3);">Learn about our <a href="/cctv-security">CCTV installation and maintenance services</a>, or contact us to discuss a site assessment.</p>
          <a href="/contact?service=cctv-security" class="btn btn--primary">Discuss your requirements</a>
        </div>
      </div>
    </article>`,
  },
  {
    slug: 'hikvision-vs-dahua-vs-cp-plus-assam',
    title: 'Hikvision vs. Dahua vs. CP Plus in Assam | Nilakshith',
    description:
      'Compare CCTV cameras from Hikvision, Dahua, and CP Plus by weather rating, low-light performance, app features, and power protection.',
    ogTitle: 'Hikvision vs. Dahua vs. CP Plus in Assam',
    ogDesc:
      'Factors to compare when choosing a CCTV camera system for local weather and power conditions.',
    headline: 'Choosing Between Hikvision, Dahua, and CP Plus CCTV Systems',
    breadcrumbName: 'Hikvision vs. Dahua vs. CP Plus',
    cardTag: 'CCTV HARDWARE · DEC 2026',
    cardTitle: 'Hikvision vs. Dahua vs. CP Plus in Assam',
    cardDesc: 'Compare weather ratings, low-light performance, and power requirements.',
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
        <span class="eyebrow">CCTV systems · Silchar</span>
        <h1 style="margin-bottom:var(--space-2);">Choosing Between Hikvision, Dahua, and CP Plus</h1>
        <p style="font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5);">
          Published: December 6, 2026 · Updated: December 12, 2026 · Nilakshith Enterprise
        </p>

        <p style="margin-bottom:var(--space-4); font-weight:500;">
          <strong>There is no single best choice for every site.</strong> Compare the specific camera models, weather rating, low-light performance, recording equipment, app features, warranty, and available support. For outdoor cameras in rainy conditions, check the manufacturer’s ingress-protection rating and installation requirements.
        </p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Check the weather rating</h2>
        <p style="margin-bottom:var(--space-4);">For cameras installed outdoors, review the model’s ingress-protection rating and follow the manufacturer’s mounting instructions. Properly sealed junction boxes and cable entries also help protect connections from moisture.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Compare low-light performance</h2>
        <p style="margin-bottom:var(--space-4);">Check sample footage and the camera’s night-vision specifications for the lighting conditions at your site. Infrared models and colour-at-night models work differently; the best fit depends on available light and the level of detail you need.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">3. Plan power and maintenance</h2>
        <p style="margin-bottom:var(--space-4);">Ask whether a UPS or surge protection is appropriate for your recorder and power supply. Also clarify warranty coverage and maintenance terms before purchase. Our <a href="/blog/what-to-check-before-signing-amc-barak-valley">AMC checklist</a> outlines questions to ask about ongoing service.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>IEC 60529 Ingress Protection (IP66 / IP67) Weatherproofing Standards</li>
          <li>Nilakshith Enterprise <a href="/cctv-security">CCTV Installation &amp; AMC in Silchar</a></li>
        </ul>

        <div style="background:var(--color-bg-surface); border:1px solid var(--color-border); border-radius:var(--radius-lg); padding:var(--space-5);">
          <h3 style="margin-bottom:var(--space-2);">Discuss your CCTV requirements</h3>
          <p style="margin-bottom:var(--space-3);">Review our <a href="/cctv-security">CCTV services</a> or contact our team to discuss suitable options for your site.</p>
          <a href="/contact?service=cctv-security" class="btn btn--primary">Contact our team</a>
        </div>
      </div>
    </article>`,
  },
  {
    slug: 'dvr-vs-nvr-cctv-system-guide-silchar',
    title: 'DVR vs NVR: Which CCTV System Fits Your Property? | Nilakshith',
    description:
      'Learn how DVR and NVR systems differ in camera type, cabling, recording, and expansion for homes and businesses.',
    ogTitle: 'DVR vs NVR: Choosing a CCTV System in Silchar',
    ogDesc:
      'Compare DVR and NVR systems by cabling, camera compatibility, and project requirements.',
    headline: 'DVR vs NVR: Which CCTV System Should You Choose in Silchar?',
    breadcrumbName: 'DVR vs NVR Guide',
    cardTag: 'CCTV ARCHITECTURE · DEC 2026',
    cardTitle: 'DVR vs NVR: Which CCTV System Should You Choose?',
    cardDesc: 'Compare camera compatibility, cabling, power, and expansion options.',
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
        <span class="eyebrow">CCTV planning</span>
        <h1 style="margin-bottom:var(--space-2);">DVR vs NVR: How to Choose a CCTV Recorder</h1>
        <p style="font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5);">
          Published: December 12, 2026 · Updated: December 12, 2026 · Nilakshith Enterprise
        </p>

        <p style="margin-bottom:var(--space-4); font-weight:500;">
          A <strong>DVR (Digital Video Recorder)</strong> is commonly used with HD analogue cameras and coaxial cabling. An <strong>NVR (Network Video Recorder)</strong> records video from IP cameras over a network. The right option depends on your existing wiring, site layout, and expansion plans.
        </p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Cabling and power</h2>
        <p style="margin-bottom:var(--space-4);">DVR installations commonly use coaxial cable for video, with power supplied separately. IP cameras can use Ethernet cabling; Power over Ethernet (PoE) can carry data and power on one cable when supported by the camera and switch or recorder.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Image quality and expansion</h2>
        <p style="margin-bottom:var(--space-4);">Image quality depends on the camera and recorder specifications, not only the recorder type. Larger sites may benefit from network cabling and managed switching. Existing analogue cabling may make a compatible DVR a practical option for an upgrade.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">3. Remote viewing and storage</h2>
        <p style="margin-bottom:var(--space-4);">Both recorder types may support remote viewing when configured and connected to the internet. Storage needs depend on the number of cameras, resolution, recording settings, and how long footage must be retained.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>IEEE 802.3af / 802.3at Power over Ethernet (PoE) Standards &amp; ONVIF Interoperability</li>
          <li>Nilakshith Enterprise <a href="/cctv-security">CCTV Camera Installation &amp; AMC</a></li>
        </ul>

        <div style="background:var(--color-bg-surface); border:1px solid var(--color-border); border-radius:var(--radius-lg); padding:var(--space-5);">
          <h3 style="margin-bottom:var(--space-2);">Choose a system for your site</h3>
          <p style="margin-bottom:var(--space-3);">Contact us to discuss your current wiring, camera requirements, and recording needs.</p>
          <a href="/contact?service=cctv-security" class="btn btn--primary">Discuss CCTV options</a>
        </div>
      </div>
    </article>`,
  },
  {
    slug: 'why-office-wifi-drops-vlan-access-points',
    title: 'Why Office Wi-Fi Drops and How to Improve It | Nilakshith',
    description:
      'Common causes of unreliable office Wi-Fi, from access point placement and interference to network capacity and configuration.',
    ogTitle: 'Common Causes of Office Wi-Fi Problems',
    ogDesc:
      'Review access point placement, interference, capacity, and network configuration when troubleshooting office Wi-Fi.',
    headline: 'Why Office Wi-Fi Drops and What to Check',
    breadcrumbName: 'Office Wireless & VLANs',
    cardTag: 'IT NETWORKING · DEC 2026',
    cardTitle: 'Why Office Wi-Fi Drops and What to Check',
    cardDesc: 'Check access point placement, interference, capacity, and configuration.',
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
        <span class="eyebrow">Office networking</span>
        <h1 style="margin-bottom:var(--space-3);">Why Office Wi-Fi Drops and What to Check</h1>
        <div class="blog-meta" style="display:flex; flex-wrap:wrap; gap:var(--space-3); font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5); padding-bottom:var(--space-4); border-bottom:1px solid var(--color-border);">
          <span>Nilakshith Enterprise</span>
          <span>·</span>
          <span>Updated: Dec 12, 2026</span>
        </div>
        <p style="font-size:var(--text-lg); line-height:1.75; margin-bottom:var(--space-5);">Office Wi-Fi problems can come from weak coverage, interference, too many devices for the equipment, or incorrect network settings. Check the wireless environment and wired network before replacing hardware.</p>
        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Check coverage and interference</h2>
        <p style="margin-bottom:var(--space-4);">Walls, floors, equipment, and nearby wireless networks can affect signal strength. Map where the connection drops and check whether access points are positioned to cover those areas.</p>
        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Review access points and cabling</h2>
        <p style="margin-bottom:var(--space-4);">For larger offices, multiple wired access points may provide more consistent coverage than a single router or wireless repeaters. Site layout and the number of connected devices should guide their placement.</p>
        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">3. Check network configuration</h2>
        <p style="margin-bottom:var(--space-4);">Review access point settings, switch capacity, and network traffic. VLANs can separate staff, guest, and camera devices when the equipment and network design support them. See our <a href="/blog/office-lan-wan-vlan-network-setup-guide">office networking guide</a>.</p>
        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>IEEE 802.1Q Virtual LAN (VLAN) &amp; IEEE 802.11 Wireless Roaming Standards</li>
          <li>Nilakshith Enterprise <a href="/network-infrastructure">IT Networking &amp; LAN/WAN Infrastructure</a></li>
        </ul>
        <p style="margin-top:var(--space-6);"><a href="/network-infrastructure" class="btn btn--primary">View networking services</a> <a href="/contact?service=network-infrastructure" class="btn btn--outline">Discuss your network</a></p>
      </div>
    </article>`,
  },
  {
    slug: 'office-lan-wan-vlan-network-setup-guide',
    title: 'Office Networking Setup Guide: LAN, WAN & Cabling | Nilakshith',
    description:
      'A guide to office network planning, including LAN and WAN connections, structured cabling, switches, routers, and equipment racks.',
    ogTitle: 'Office Networking Setup Guide: LAN, WAN & Structured Cabling',
    ogDesc:
      'Understand the main components of an office network and what to consider during planning.',
    headline: 'Planning an Office Network: LAN, WAN, Cabling, and Equipment',
    breadcrumbName: 'Office Networking Guide',
    cardTag: 'LAN / WAN · DEC 2026',
    cardTitle: 'Office Networking Setup Guide: LAN, WAN & Cabling',
    cardDesc: 'A practical overview of LAN, WAN, cabling, switches, and racks.',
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
        <span class="eyebrow">Office networking</span>
        <h1 style="margin-bottom:var(--space-2);">Planning an Office Network</h1>
        <p style="font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5);">
          Published: December 12, 2026 · Updated: December 12, 2026 · Nilakshith Enterprise
        </p>

        <p style="margin-bottom:var(--space-4); font-weight:500;">
          An office network connects users and equipment within a site and provides a route to external networks or other branches. Planning should account for the building, users, devices, security requirements, and future changes.
        </p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Separate local and external connections</h2>
        <p style="margin-bottom:var(--space-4);">A <strong>LAN (Local Area Network)</strong> connects devices within an office or campus. A <strong>WAN (Wide Area Network)</strong> connects separate sites or links the local network to external services through a router and, where needed, a firewall.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Choose equipment for the site</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-4);">
          <li><strong>Structured cabling:</strong> Cat6 or Cat6A runs, wall outlets, and patch panels planned around desks and equipment.</li>
          <li><strong>Switches:</strong> Port count, speed, PoE support, and management features should match connected devices.</li>
          <li><strong>Equipment rack:</strong> A suitable enclosure helps organize and protect network equipment.</li>
        </ul>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">3. Make troubleshooting easier</h2>
        <p style="margin-bottom:var(--space-4);">Label ports and cabling, keep a simple network diagram, and record key equipment settings. These records help identify whether a problem is with a device, cable, switch, router, or external connection.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>TIA/EIA-568 Commercial Building Structured Cabling Standards</li>
          <li>Nilakshith Enterprise <a href="/network-infrastructure">IT Networking &amp; LAN/WAN Solutions in Silchar</a></li>
        </ul>

        <div style="background:var(--color-bg-surface); border:1px solid var(--color-border); border-radius:var(--radius-lg); padding:var(--space-5);">
          <h3 style="margin-bottom:var(--space-2);">Discuss your office network</h3>
          <p style="margin-bottom:var(--space-3);">View examples in our <a href="/projects">project gallery</a> or contact us about a site assessment.</p>
          <a href="/contact?service=network-infrastructure" class="btn btn--primary">Contact our team</a>
        </div>
      </div>
    </article>`,
  },
  {
    slug: 'what-to-check-before-signing-amc-barak-valley',
    title: 'What to Check Before Signing an AMC Contract | Nilakshith',
    description:
      'Questions to ask about service response, scheduled maintenance, parts, and exclusions before agreeing to an IT or CCTV AMC.',
    ogTitle: 'What to Check Before Signing an IT or CCTV AMC',
    ogDesc:
      'Review service visits, response terms, parts, and exclusions in an IT or CCTV maintenance contract.',
    headline: 'What to Check Before Signing an IT or CCTV AMC',
    breadcrumbName: 'AMC Contract Checklist',
    cardTag: 'AMC & SUPPORT · DEC 2026',
    cardTitle: 'What to Check Before Signing an IT or CCTV AMC',
    cardDesc: 'Review visit schedules, response terms, parts, and coverage.',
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
        <span class="eyebrow">Maintenance agreements</span>
        <h1 style="margin-bottom:var(--space-2);">What to Check Before Signing an IT or CCTV AMC</h1>
        <p style="font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:var(--space-5);">
          Published: December 6, 2026 · Updated: December 12, 2026 · Nilakshith Enterprise
        </p>

        <p style="margin-bottom:var(--space-4); font-weight:500;">
          Before signing an Annual Maintenance Contract (AMC), check what equipment is covered, how often visits are scheduled, how support requests are handled, and whether parts are included or charged separately. Ask for these terms in writing.
        </p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">1. Confirm what the plan covers</h2>
        <p style="margin-bottom:var(--space-4);">Some plans cover labour and scheduled checks, while replacement equipment and consumables may be charged separately. If parts are included, confirm which items and limits are covered.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">2. Agree on maintenance visits</h2>
        <p style="margin-bottom:var(--space-4);">Ask how many preventive visits are included and what each visit covers. For CCTV, this may include checking recording, camera condition, connections, and equipment ventilation.</p>

        <h2 style="margin-top:var(--space-6); margin-bottom:var(--space-2);">Sources &amp; References</h2>
        <ul style="list-style:disc; padding-left:var(--space-5); margin-bottom:var(--space-5);">
          <li>Nilakshith Enterprise <a href="/cctv-security#amc">CCTV Annual Maintenance Contracts (AMC)</a></li>
          <li>Nilakshith Enterprise <a href="/it-support">IT Support &amp; Office AMC Services</a></li>
          <li>Nilakshith Enterprise <a href="/terms">Terms of Service</a></li>
        </ul>

        <div style="background:var(--color-bg-surface); border:1px solid var(--color-border); border-radius:var(--radius-lg); padding:var(--space-5);">
          <h3 style="margin-bottom:var(--space-2);">Need maintenance support?</h3>
          <p style="margin-bottom:var(--space-3);">Read about our <a href="/cctv-security#amc">CCTV maintenance</a> and <a href="/it-support">IT support</a>, or contact us to discuss your requirements.</p>
          <a href="/contact?service=cctv-security" class="btn btn--primary">Discuss an AMC</a>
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
              '@id': `${SITE.url}/#business`,
              name: SITE.name,
              url: `${SITE.url}/about`,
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
