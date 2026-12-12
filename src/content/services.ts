import { GENERATED_PROJECT_PHOTOS } from '@/data/projects';

function getGeneratedPhoto(id: string) {
  return GENERATED_PROJECT_PHOTOS.find((p) => p.id === id);
}

export interface ServiceOfferItem {
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceGuideLink {
  href: string;
  label: string;
}

export interface ServiceDefinition {
  slug: string;
  querySlug: string;
  name: string;
  h1?: string;
  shortName: string;
  cardSummary: string;
  metaTitle: string;
  metaDescription: string;
  heroIntro: string;
  answerSummary: string;
  audienceNote?: string;
  overviewText: string;
  imageSrc: string;
  imageAlt: string;
  /**
   * Optional real field photograph for this service's hero slot.
   */
  photoSrc?: string;
  photoAlt?: string;
  photoBlurDataUrl?: string;
  offers: readonly ServiceOfferItem[];
  faqs: readonly ServiceFaqItem[];
  relatedGuides?: readonly ServiceGuideLink[];
  hasAmcAnchor?: boolean;
}

export const SERVICES_LIST: readonly ServiceDefinition[] = [
  {
    slug: 'cctv-security',
    querySlug: 'cctv-security',
    name: 'CCTV & Security Surveillance Solutions',
    h1: 'CCTV Camera Installation & AMC Services in Silchar',
    shortName: 'CCTV & Security',
    cardSummary:
      'Home & commercial IP/HD camera installation, NVR/DVR setup, mobile live view, and AMC.',
    metaTitle: 'CCTV Camera Installation & AMC in Silchar | Nilakshith',
    metaDescription:
      'Professional CCTV camera installation, IP/HD surveillance, NVR/DVR setup, mobile remote viewing & CCTV AMC maintenance in Silchar, Cachar & Barak Valley.',
    heroIntro:
      'Home, retail, and commercial IP/HD CCTV camera installation, NVR/DVR recording, smartphone live view, access control, and Annual Maintenance Contracts across Silchar and Barak Valley.',
    answerSummary:
      'Nilakshith Enterprise supplies, installs, and maintains IP PoE and HD CCTV surveillance systems (Hikvision, Dahua, and CP Plus), NVR/DVR storage, smartphone viewing, and door access control for homes, apartments, shops, warehouses, schools, and clinics in Silchar, Rangirkhari, Cachar, and across Barak Valley. Every project begins with a local site survey and blind-spot mapping, followed by concealed PVC conduit wiring, remote app configuration, and optional scheduled AMC servicing.',
    audienceNote:
      'Ideal for homeowners, retail showrooms, pharmacies, godowns, offices, schools, and clinics solving entrance blind spots, night-time perimeter monitoring, and monsoon/surge reliability. Request an on-site survey for an itemized quotation tailored to camera count and recording retention days.',
    overviewText:
      'End-to-end CCTV camera installation, NVR/DVR storage configuration, mobile monitoring, and preventive AMC servicing.',
    imageSrc: '/assets/img/services/cctv-security.webp',
    imageAlt:
      'IP and HD CCTV security cameras, NVR recording unit, and access control shield illustration',
    photoSrc: getGeneratedPhoto('photo-engineer-structured-rack-cctv')?.src,
    photoAlt: getGeneratedPhoto('photo-engineer-structured-rack-cctv')?.altText,
    photoBlurDataUrl: getGeneratedPhoto('photo-engineer-structured-rack-cctv')?.blurDataURL,
    hasAmcAnchor: true,
    relatedGuides: [
      {
        href: '/blog/how-many-cctv-cameras-home-shop-silchar',
        label: 'How Many CCTV Cameras Does a Home or Shop Need?',
      },
      {
        href: '/blog/dvr-vs-nvr-cctv-system-guide-silchar',
        label: 'DVR vs NVR: Choosing the Right CCTV System',
      },
      {
        href: '/blog/hikvision-vs-dahua-vs-cp-plus-assam',
        label: 'Hikvision vs. Dahua vs. CP Plus in Assam',
      },
      {
        href: '/blog/what-to-check-before-signing-amc-barak-valley',
        label: 'What to Check Before Signing a CCTV AMC',
      },
    ],
    offers: [
      {
        title: 'IP Camera Installation',
        description:
          'High-clarity PoE IP camera deployments with structured Cat6 cabling for crisp indoor and perimeter surveillance.',
      },
      {
        title: 'HD CCTV Camera Installation',
        description:
          'Reliable analog HD dome and bullet camera setups suited for shops, residences, and commercial corridors.',
      },
      {
        title: 'NVR/DVR Installation & Configuration',
        description:
          'Complete recorder setup, surveillance-grade hard drive installation, motion alerts, and retention schedule configuration.',
      },
      {
        title: 'Remote Mobile Surveillance Setup',
        description:
          'Secure smartphone app configuration so you can view live feeds and playback recordings anytime.',
      },
      {
        title: 'Video Monitoring Solutions',
        description:
          'Multi-screen local monitoring setups for security desks, reception counters, and warehouse control rooms.',
      },
      {
        title: 'CCTV Maintenance & Troubleshooting',
        description:
          'Prompt repair of offline camera feeds, SMPS power supplies, BNC/RJ45 connectors, and recorder storage issues.',
      },
      {
        title: 'Commercial & Residential Surveillance',
        description:
          'Tailored blind-spot coverage plans for homes, apartments, retail showrooms, offices, and institutions.',
      },
      {
        title: 'Access Control & Security Integration',
        description:
          'Integration of biometric/card access control and entry security hardware alongside your surveillance system.',
      },
    ],
    faqs: [
      {
        question: 'Can I view my CCTV cameras from my mobile phone?',
        answer:
          'Yes. During installation we configure the NVR/DVR mobile app on your smartphone so you can view live feeds and recorded footage remotely.',
      },
      {
        question: 'Do you install both IP cameras and HD CCTV cameras in Silchar?',
        answer:
          'Yes. We install both PoE IP camera systems (NVR) and HD analog camera setups (DVR) from Hikvision, Dahua, and CP Plus depending on your site layout and coverage requirements.',
      },
      {
        question: 'What is covered under your CCTV Annual Maintenance Contract (AMC)?',
        answer:
          'Our CCTV AMC covers scheduled preventive checkups, lens cleaning, connector and cable inspection, NVR/DVR health and recording verification, and priority on-site fault resolution.',
      },
      {
        question: 'Do you provide a site survey before CCTV installation in Silchar?',
        answer:
          'Yes. Contact our Rangirkhari, Silchar team to schedule a local site assessment across Silchar, Cachar, or Barak Valley so we can recommend camera angles, recorder capacity, and cabling routes.',
      },
      {
        question: 'How is CCTV installation priced in Silchar?',
        answer:
          'Quotation depends on camera count, IP vs HD resolution, recording days (hard-drive TB size), conduit run length, and UPS backup. We inspect your premises first and share a transparent itemized estimate before work begins.',
      },
      {
        question: 'What warranty and post-installation support apply to CCTV systems?',
        answer:
          'Genuine cameras, NVR/DVR units, and surveillance drives carry their original manufacturer warranty, backed by our Silchar service team during office hours (Mon–Sat, 9 AM – 7 PM IST), optional AMC visits, and our 24/7 emergency line.',
      },
    ],
  },
  {
    slug: 'network-infrastructure',
    querySlug: 'network-infrastructure',
    name: 'Network Infrastructure & IT Solutions',
    h1: 'IT Networking & LAN/WAN Infrastructure in Silchar',
    shortName: 'IT Networking',
    cardSummary:
      'LAN/WAN design, structured Cat6 cabling, fiber splicing, router/switch setup, and office wireless.',
    metaTitle: 'IT Networking & LAN Infrastructure in Silchar | Nilakshith',
    metaDescription:
      'Professional IT networking, LAN/WAN setup, structured Cat6 cabling, fiber optic splicing, router & switch configuration, and network troubleshooting in Silchar.',
    heroIntro:
      'End-to-end LAN/WAN networking, structured Cat6 cabling, fiber splicing, router and switch configuration, and enterprise wireless built for offices, schools, and campuses across Silchar.',
    answerSummary:
      'Nilakshith Enterprise designs, installs, and maintains commercial LAN/WAN networks, Cat6/Cat6A structured cabling, optical fiber uplinks, managed L2/L3 VLAN switches, enterprise routers, firewall policies, and premises-owned wireless access points for offices, schools, clinics, banks, and shops in Silchar, Cachar, and expanding across Barak Valley. Every project follows a three-step local process — on-site rack and floor-plan survey, neat documented installation, and ongoing support from our Rangirkhari engineering team.',
    audienceNote:
      'Built for offices, educational institutions, clinics, showrooms, and multi-floor commercial buildings experiencing dead zones, tangled racks, or unstable LAN drops. We engineer internal commercial LAN/WAN cabling, routing, switching, and premises-owned wireless access points.',
    overviewText:
      'Complete local and wide-area network design, structured cabling, switching, and preventive maintenance.',
    imageSrc: '/assets/img/services/network-infrastructure.webp',
    imageAlt:
      'Enterprise network rack, structured cabling, fiber optic splicing, and wireless access point illustration',
    photoSrc: getGeneratedPhoto('photo-ceiling-wifi-ap-conduit')?.src,
    photoAlt: getGeneratedPhoto('photo-ceiling-wifi-ap-conduit')?.altText,
    photoBlurDataUrl: getGeneratedPhoto('photo-ceiling-wifi-ap-conduit')?.blurDataURL,
    relatedGuides: [
      {
        href: '/blog/office-lan-wan-vlan-network-setup-guide',
        label: 'Office Networking Setup Guide: LAN, WAN & Switches',
      },
      {
        href: '/blog/why-office-wifi-drops-vlan-access-points',
        label: 'Why Office Wireless Drops Under Load — And How VLANs Fix It',
      },
      {
        href: '/blog/what-to-check-before-signing-amc-barak-valley',
        label: 'What to Check Before Signing an IT AMC',
      },
    ],
    offers: [
      {
        title: 'LAN/WAN Network Design & Implementation',
        description:
          'Custom local and wide-area network planning and deployment tailored to your building layout and user capacity.',
      },
      {
        title: 'Structured Network Cabling',
        description:
          'Neat, labeled Cat6/Cat6A cabling pathways with patch panels and wall jacks for reliable workstation and device connectivity.',
      },
      {
        title: 'Fiber Optic Installation & Splicing',
        description:
          'Indoor and campus fiber optic cable laying, fusion splicing, termination, and link testing for high-capacity backbones.',
      },
      {
        title: 'Enterprise Network Setup',
        description:
          'Complete multi-floor and multi-department office network deployments built for stability and clean segmentation.',
      },
      {
        title: 'Router, Switch & Firewall Configuration',
        description:
          'Configuration of managed L2/L3 switches, VLAN segmentation, enterprise routers, and firewall security policies.',
      },
      {
        title: 'Enterprise Wi-Fi & Access Point Networking',
        description:
          'Deployment and tuning of commercial wireless access points for seamless indoor and campus LAN coverage across your own network.',
      },
      {
        title: 'Network Troubleshooting & Maintenance',
        description:
          'Fast fault isolation, cable and port testing, bottleneck diagnostics, and ongoing preventive network maintenance.',
      },
      {
        title: 'Server Room & Rack Setup',
        description:
          'Organized wall-mount and floor-standing server racks with clean patch management, airflow, and UPS power routing.',
      },
      {
        title: 'Network Expansion & Upgradation',
        description:
          'Scaling existing office networks with additional switches, fiber uplinks, and access points without disrupting operations.',
      },
    ],
    faqs: [
      {
        question: 'Do you handle structured cabling for multi-floor offices and schools in Silchar?',
        answer:
          'Yes. We plan, lay, terminate, and label Cat6/Cat6A structured cabling and fiber optic uplinks for multi-floor offices, schools, clinics, and commercial buildings across Silchar and Barak Valley.',
      },
      {
        question: 'What is the difference between LAN and WAN networking for a business?',
        answer:
          'A LAN (Local Area Network) connects computers, printers, servers, and CCTV NVRs inside your office or campus via Cat6 cabling, switches, and access points, while a WAN (Wide Area Network) links separate office branches or external uplinks through enterprise routers and firewalls.',
      },
      {
        question: 'Can you configure VLANs and separate guest wireless networks on our existing hardware?',
        answer:
          'Yes. We configure VLAN segmentation, managed switches, firewall rules, and ceiling access points so staff, CCTV, and guest devices remain isolated and secure.',
      },
      {
        question: 'What networking setup does a small office in Silchar typically need?',
        answer:
          'A reliable small-office setup typically combines labeled Cat6 drops to desks and billing counters, a PoE Gigabit switch inside a lockable wall-mount rack, a properly configured router/firewall, and 1–3 ceiling wireless access points for dead-zone-free coverage.',
      },
      {
        question: 'What determines the cost of an office network setup?',
        answer:
          'Pricing depends on total Cat6/Cat6A cable run length, rack and patch-panel size, managed L2/L3 switch port count, optical fiber links, and wireless access point coverage. We inspect your premises first and share an itemized estimate before work starts.',
      },
      {
        question: 'What partner or engineering credentials back your networking work?',
        answer:
          'Nilakshith Enterprise holds Authorised Partner recognition from Bharti Airtel alongside completed engineering credentials from Cisco Networking Academy (CCNA) and Palo Alto Networks Academy.',
      },
    ],
  },
  {
    slug: 'it-support',
    querySlug: 'it-support',
    name: 'IT Support & Technical Services',
    h1: 'IT Support & Office AMC Services in Silchar',
    shortName: 'IT Support',
    cardSummary: 'Workstation setup, hardware repair, network diagnostics, and office IT AMC.',
    metaTitle: 'IT Support & Office AMC Services in Silchar | Nilakshith',
    metaDescription:
      'On-site office IT setup, computer hardware troubleshooting, LAN monitoring, IT AMC contracts & institutional IT support in Silchar, Cachar & Barak Valley.',
    heroIntro:
      'On-site computer setup, hardware repair, office IT maintenance, and institutional AMC coverage across Silchar and Barak Valley.',
    answerSummary:
      'Nilakshith Enterprise provides practical IT support, desktop and workstation commissioning, hardware repair, internal network diagnostics, and Annual Maintenance Contracts (AMC) for offices, clinics, shops, and institutions in Silchar, Cachar, and expanding across Barak Valley. Regular visits run Mon–Sat (9 AM – 7 PM IST) with a 24/7 emergency support line for critical downtime.',
    audienceNote:
      'Designed for offices, schools, coaching institutes, medical clinics, and retail counters needing reliable workstation upkeep, peripheral troubleshooting, and predictable AMC support in Silchar.',
    overviewText:
      'Responsive local engineering support keeping workstations, peripherals, and office networks running.',
    imageSrc: '/assets/img/services/it-support.webp',
    imageAlt:
      'Computer workstation setup, hardware diagnostics, and IT support maintenance illustration',
    relatedGuides: [
      {
        href: '/blog/what-to-check-before-signing-amc-barak-valley',
        label: 'What to Check Before Signing an IT or CCTV AMC',
      },
      {
        href: '/blog/office-lan-wan-vlan-network-setup-guide',
        label: 'Office Networking Setup Guide',
      },
    ],
    offers: [
      {
        title: 'Computer & IT Infrastructure Setup',
        description:
          'End-to-end deployment of desktops, laptops, printers, UPS backups, and shared office peripherals.',
      },
      {
        title: 'Office IT Setup & Maintenance',
        description:
          'Complete workstation readiness, software configuration, and routine preventive checkups for growing offices.',
      },
      {
        title: 'Hardware Installation & Troubleshooting',
        description:
          'Diagnosis and replacement of faulty drives, memory, power supplies, network cards, and office peripherals.',
      },
      {
        title: 'Network Monitoring & Support',
        description:
          'Proactive internal network health checks, switch port diagnostics, and fast resolution of office LAN issues.',
      },
      {
        title: 'IT AMC (Annual Maintenance Contracts)',
        description:
          'Predictable year-round preventive maintenance and priority on-site support for your computers and IT assets.',
      },
      {
        title: 'Technical Consultation',
        description:
          'Practical hardware and infrastructure guidance before you purchase equipment or expand your workspace.',
      },
      {
        title: 'Institutional IT Infrastructure Support',
        description:
          'Dedicated technical support for computer labs, administrative blocks, schools, colleges, and clinics.',
      },
    ],
    faqs: [
      {
        question: 'What does an IT AMC include for offices and institutions?',
        answer:
          'Our IT AMC includes scheduled preventive maintenance visits, workstation and peripheral troubleshooting, internal network checks, and priority response from our Silchar team.',
      },
      {
        question: 'Can you set up an entire new office or computer lab from scratch?',
        answer:
          'Yes. We handle desktop and peripheral installation, UPS power planning, cabling, and local network readiness for offices and educational institutions.',
      },
      {
        question: 'Do you offer one-time hardware troubleshooting as well as AMC?',
        answer:
          'Yes. You can book a one-time on-site service visit or choose an Annual Maintenance Contract for ongoing coverage.',
      },
      {
        question: 'Which areas do you cover for on-site IT support?',
        answer:
          'Our technicians serve Silchar (including Rangirkhari) and surrounding areas across Cachar and Barak Valley.',
      },
      {
        question: 'What are your response hours and emergency support options?',
        answer:
          'Regular office and support hours run Mon–Sat, 9:00 AM to 7:00 PM IST (Sunday closed) with same-day local dispatch in Silchar. A 24/7 emergency support line is available at +91 97068 17032 for urgent downtime.',
      },
      {
        question: 'How are hardware warranties and spare parts handled during IT support?',
        answer:
          'Replacement drives, RAM, PSUs, and peripherals carry standard manufacturer warranty, and any billable spare swap is discussed and approved with you before fitting.',
      },
    ],
  },
  {
    slug: 'website-design',
    querySlug: 'website-design',
    name: 'Website Design & Development',
    h1: 'Website Design & Development in Silchar',
    shortName: 'Website Design',
    cardSummary: 'Fast mobile-first business websites, WordPress, e-commerce stores, and hosting setup.',
    metaTitle: 'Website Design & Development in Silchar | Nilakshith',
    metaDescription:
      'Responsive business, corporate, WordPress & e-commerce website design, domain & hosting assistance, and speed optimization in Silchar & Barak Valley.',
    heroIntro:
      'Responsive, fast-loading business websites, corporate portals, e-commerce stores, and WordPress builds tailored for Silchar organizations.',
    answerSummary:
      'Nilakshith Enterprise builds responsive business websites, institutional portals, WordPress sites, and e-commerce storefronts for companies, schools, clinics, and local brands in Silchar and across Assam. We handle mobile-first layout design, domain and hosting DNS setup, speed tuning, search-ready structure, and ongoing technical maintenance.',
    audienceNote:
      'Built for local businesses, clinics, schools, retail brands, and service firms in Silchar seeking a fast, mobile-friendly website with clean enquiry capture and local SEO readiness.',
    overviewText:
      'Modern mobile-friendly websites with domain and hosting setup, speed tuning, and ongoing care.',
    imageSrc: '/assets/img/services/website-design.webp',
    imageAlt:
      'Responsive business website design on desktop and mobile with performance optimization gauge',
    offers: [
      {
        title: 'Business Website Design',
        description:
          'Clean, conversion-focused websites tailored for local businesses, clinics, service providers, and shops.',
      },
      {
        title: 'Corporate Website Development',
        description:
          'Structured multi-page corporate websites presenting your company profile, services, and enquiry workflows clearly.',
      },
      {
        title: 'E-commerce Website Development',
        description:
          'Product catalogs, shopping carts, and organized storefront layouts built for smooth customer browsing and ordering.',
      },
      {
        title: 'Responsive Website Design',
        description:
          'Layouts tested across mobile phones, tablets, and desktop screens so visitors get a consistent experience everywhere.',
      },
      {
        title: 'WordPress Website Development',
        description:
          'Custom WordPress setups that let your team update pages, announcements, and blog articles easily.',
      },
      {
        title: 'Domain Registration & Web Hosting Assistance',
        description:
          'Guidance and setup support for registering your domain name, configuring DNS records, and provisioning web hosting.',
      },
      {
        title: 'Website Redesign & Maintenance',
        description:
          'Modernizing outdated websites with improved layouts, updated content, security updates, and routine backups.',
      },
      {
        title: 'Website Speed & Performance Optimization',
        description:
          'Asset compression, clean code structure, and caching improvements to help your website pages load faster.',
      },
    ],
    faqs: [
      {
        question: 'Will my website work properly on mobile phones and tablets?',
        answer:
          'Yes. Every website we build uses responsive design so text, navigation, and enquiry forms adapt cleanly to mobile, tablet, and desktop screens.',
      },
      {
        question: 'Can you help if we do not have a domain name or hosting yet?',
        answer:
          'Yes. We provide domain registration and web hosting assistance, including DNS setup and SSL configuration.',
      },
      {
        question: 'Can you redesign an existing outdated website without losing our pages?',
        answer:
          'Yes. We handle website redesigns carefully, preserving important pages and setting up clean redirects where URLs change.',
      },
      {
        question: 'Do you build WordPress and e-commerce websites?',
        answer:
          'Yes. We develop business websites, corporate sites, WordPress websites, and e-commerce storefronts tailored to your requirements.',
      },
      {
        question: 'What factors determine website cost and launch timeline?',
        answer:
          'Cost and delivery schedule depend on total page count, custom UI vs CMS setup, e-commerce or booking flows, and readiness of your text and photos. We confirm clear milestones and transparent scope during your initial consultation.',
      },
      {
        question: 'Do you provide local website maintenance and SEO readiness in Silchar?',
        answer:
          'Yes. Every website is built with clean headings, mobile responsiveness, fast asset loading, and structured metadata, plus optional ongoing support for content edits, SSL checks, and performance updates.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    querySlug: 'mobile-app-development',
    name: 'Mobile App Development',
    h1: 'Mobile App Development in Silchar',
    shortName: 'Mobile Apps',
    cardSummary: 'Android, iOS, and cross-platform business apps with clean UI/UX and APIs.',
    metaTitle: 'Mobile App Development in Silchar | Nilakshith Enterprise',
    metaDescription:
      'Custom Android, iOS & cross-platform mobile app development, UI/UX design, API integration & app maintenance in Silchar, Cachar & Barak Valley.',
    heroIntro:
      'Custom Android, iOS, and cross-platform apps with intuitive UI/UX, backend API integration, and post-launch support in Silchar.',
    answerSummary:
      'Nilakshith Enterprise designs and develops custom Android, iOS, and cross-platform mobile applications for service bookings, retail workflows, e-commerce, and enterprise operations. Serving clients in Silchar and expanding across Barak Valley, we cover screen prototyping, backend API integration, deployment preparation, and post-launch maintenance.',
    audienceNote:
      'Ideal for businesses, healthcare providers, educational institutes, and retailers needing booking workflows, customer portals, or internal operations apps.',
    overviewText:
      'Reliable mobile applications built for bookings, e-commerce, workflows, and customer engagement.',
    imageSrc: '/assets/img/services/mobile-app-development.webp',
    imageAlt:
      'Smartphone displaying mobile app interface cards with UI/UX components and API nodes illustration',
    offers: [
      {
        title: 'Android App Development',
        description:
          'Native and modern Android applications built for smooth performance across phones and tablets.',
      },
      {
        title: 'iOS App Development',
        description:
          'Clean, responsive iOS applications designed to follow Apple interface guidelines and workflows.',
      },
      {
        title: 'Cross-Platform App Development',
        description:
          'Unified mobile codebases targeting both Android and iOS efficiently for faster delivery and maintenance.',
      },
      {
        title: 'Business & Service Booking Apps',
        description:
          'Customer-facing apps for appointments, service requests, enquiries, and notifications.',
      },
      {
        title: 'E-commerce Mobile App Development',
        description:
          'Mobile storefronts with product browsing, cart management, and order tracking workflows.',
      },
      {
        title: 'UI/UX Design for Mobile Apps',
        description:
          'Clear navigation, accessible touch targets, and consistent visual layouts tailored for mobile users.',
      },
      {
        title: 'API & Backend Integration',
        description:
          'Secure integration with your website, database, payment gateways, and third-party APIs.',
      },
      {
        title: 'App Maintenance & Performance Optimization',
        description:
          'Ongoing OS compatibility updates, bug fixes, crash monitoring, and speed improvements.',
      },
    ],
    faqs: [
      {
        question: 'Do you develop mobile apps for both Android and iOS?',
        answer:
          'Yes. We build Android, iOS, and cross-platform mobile applications depending on your target users and project scope.',
      },
      {
        question: 'Can you connect a mobile app to our existing website or backend?',
        answer:
          'Yes. We handle API and backend integration so your mobile app and website share data cleanly.',
      },
      {
        question: 'Do you assist with UI/UX design before development starts?',
        answer:
          'Yes. We design clean screen flows and mobile-friendly interfaces before moving into development and testing.',
      },
      {
        question: 'Do you provide ongoing updates and maintenance after launch?',
        answer:
          'Yes. We offer app maintenance and performance optimization to keep your application reliable as mobile OS versions update.',
      },
      {
        question: 'What factors affect mobile app development cost and timeline?',
        answer:
          'Budget and delivery time depend on target platforms (Android, iOS, or cross-platform), user roles, booking or payment workflows, and backend API complexity. We break projects into clear build milestones before engineering begins.',
      },
      {
        question: 'Can we collaborate with your team in person in Silchar?',
        answer:
          'Yes. Our local Rangirkhari team meets business owners and institutions in Silchar in person for discovery, design reviews, and handover, alongside remote video/WhatsApp updates.',
      },
    ],
  },
  {
    slug: 'solar-energy',
    querySlug: 'solar-energy',
    name: 'Solar Energy Solutions',
    h1: 'Solar Energy & Rooftop Solar Installation in Silchar',
    shortName: 'Solar Energy',
    cardSummary: 'On-grid, off-grid, and hybrid solar systems, water pumps, and street lights.',
    metaTitle: 'Solar Energy & Rooftop Solar in Silchar | Nilakshith',
    metaDescription:
      'On-grid, off-grid & hybrid rooftop solar systems, residential & commercial solar installation, water pumps & street lighting in Silchar & Barak Valley.',
    heroIntro:
      'On-grid, off-grid, and hybrid solar systems, water pumps, and street lighting sized and installed cleanly across Silchar and Barak Valley.',
    answerSummary:
      'Nilakshith Enterprise plans and installs rooftop on-grid, off-grid, and hybrid solar PV systems, ACDB/DCDB protection switchgear, solar water pumps, and street lighting for homes and commercial properties in Silchar, Cachar, and expanding across Barak Valley. Backed by an official APN Solar distributor partner appointment, we handle shadow analysis, load evaluation, clean installation, and commissioning.',
    audienceNote:
      'Suited for homeowners, shops, clinics, schools, and commercial buildings in Silchar looking to offset daytime electricity bills or add clean battery-backed outage protection.',
    overviewText:
      'Site shadow analysis, load sizing, and dependable rooftop or ground-mount solar installations.',
    imageSrc: '/assets/img/services/solar-energy.webp',
    imageAlt: 'Rooftop solar panels, inverter system, and clean solar energy illustration',
    photoSrc: getGeneratedPhoto('photo-solar-inverter-bos-wall')?.src,
    photoAlt: getGeneratedPhoto('photo-solar-inverter-bos-wall')?.altText,
    photoBlurDataUrl: getGeneratedPhoto('photo-solar-inverter-bos-wall')?.blurDataURL,
    offers: [
      {
        title: 'On-grid Solar Power Systems',
        description:
          'Grid-tied solar installations designed to offset daytime electricity consumption for homes and commercial buildings.',
      },
      {
        title: 'Off-grid Solar Power Systems',
        description:
          'Independent solar and battery backup systems for reliable power in areas with frequent outages or no grid access.',
      },
      {
        title: 'Hybrid Solar Solutions',
        description:
          'Combined grid and battery storage systems providing both daytime savings and seamless backup during power cuts.',
      },
      {
        title: 'Residential & Commercial Solar Installation',
        description:
          'End-to-end rooftop mounting, inverter wiring, earthing, and safety protection for houses, offices, and shops.',
      },
      {
        title: 'Solar Water Pumps',
        description:
          'Solar-powered pumping setups suited for agricultural, residential, and institutional water supply requirements.',
      },
      {
        title: 'Solar Street Lighting',
        description:
          'Standalone solar street and campus lighting fixtures for residential lanes, commercial yards, and institutions.',
      },
      {
        title: 'Solar Consultation & Project Assistance',
        description:
          'Site assessment, shadow analysis, load evaluation, and system planning before installation begins.',
      },
    ],
    faqs: [
      {
        question: 'Which solar system is better for Silchar: on-grid, off-grid, or hybrid?',
        answer:
          'On-grid suits premises with stable grid power looking to reduce electricity bills, off-grid fits locations needing full battery backup, and hybrid combines both. We assess your usage during a consultation.',
      },
      {
        question: 'Do you handle both residential and commercial solar installations?',
        answer:
          'Yes. We design and install solar systems for individual homes, shops, offices, schools, and commercial facilities across Silchar and Barak Valley.',
      },
      {
        question: 'Do you install solar water pumps and solar street lights?',
        answer:
          'Yes. Alongside rooftop solar power systems, we supply and install solar water pumps and standalone solar street lighting.',
      },
      {
        question: 'How do I get started with a solar site survey?',
        answer:
          'Submit an enquiry with your property type and optional monthly electricity bill, or call +91 97068 17032 to schedule a consultation.',
      },
      {
        question: 'What determines the cost and timeline of a rooftop solar installation?',
        answer:
          'System cost depends on required kW capacity, on-grid vs battery-backed hybrid topology, mounting structure height, and AC/DC cable runs. Most residential and small commercial installations complete mounting and electrical commissioning smoothly following roof survey.',
      },
      {
        question: 'What manufacturer partner credentials back your solar installations?',
        answer:
          'Nilakshith Enterprise holds an official APN Solar Partner Appointment Certificate for solar energy solutions, using matched solar inverters, ACDB/DCDB protection boxes, and proper earthing.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES_LIST.find((s) => s.slug === slug);
}
