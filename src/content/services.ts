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
      'CCTV installation for homes and businesses, with recording setup, remote viewing, and maintenance options.',
    metaTitle: 'CCTV Camera Installation & AMC in Silchar | Nilakshith',
    metaDescription:
      'CCTV installation, NVR/DVR setup, remote viewing, and maintenance for homes and businesses in Silchar, Cachar, and Barak Valley.',
    heroIntro:
      'CCTV systems for homes, shops, and commercial sites, including camera installation, recording, remote viewing, access control, and optional maintenance.',
    answerSummary:
      'We install and maintain IP and HD CCTV systems, including cameras, NVR/DVR recording, mobile viewing, and access control. Our work covers homes, shops, offices, schools, and other commercial sites in Silchar and Cachar. Projects can include a site assessment, camera placement plan, cabling, setup, and optional scheduled maintenance.',
    audienceNote:
      'For homes, shops, offices, schools, and clinics that need to monitor entrances, shared areas, or site boundaries. An assessment helps determine camera positions, recording capacity, and cabling requirements.',
    overviewText:
      'Camera installation, recording configuration, remote viewing, and optional preventive maintenance.',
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
          'PoE IP cameras connected over Cat6 cabling for indoor and outdoor coverage.',
      },
      {
        title: 'HD CCTV Camera Installation',
        description:
          'HD dome and bullet camera systems for homes, shops, and commercial spaces.',
      },
      {
        title: 'NVR/DVR Installation & Configuration',
        description:
          'Recorder and hard-drive installation, motion alerts, and recording schedule configuration.',
      },
      {
        title: 'Remote Mobile Surveillance Setup',
        description:
          'Mobile app setup for live viewing and playback, subject to your system and network connection.',
      },
      {
        title: 'Video Monitoring Solutions',
        description:
          'Multi-screen monitoring for reception desks, security stations, and warehouse offices.',
      },
      {
        title: 'CCTV Maintenance & Troubleshooting',
        description:
          'Troubleshooting for offline cameras, power supplies, connectors, and recorder storage.',
      },
      {
        title: 'Commercial & Residential Surveillance',
        description:
          'Camera placement planning for homes, apartments, shops, offices, and institutions.',
      },
      {
        title: 'Access Control & Security Integration',
        description:
          'Biometric or card-based access control integrated with your surveillance setup.',
      },
    ],
    faqs: [
      {
        question: 'Can I view my CCTV cameras from my mobile phone?',
        answer:
          'Yes. We can set up remote viewing on your phone when the recorder and network support it.',
      },
      {
        question: 'Do you install both IP cameras and HD CCTV cameras in Silchar?',
        answer:
          'Yes. We install both PoE IP camera systems with NVRs and HD analog camera systems with DVRs. The right option depends on your site and requirements.',
      },
      {
        question: 'What is covered under your CCTV Annual Maintenance Contract (AMC)?',
        answer:
          'Coverage is set out in the AMC. It can include scheduled inspections, lens cleaning, cable and connector checks, recorder checks, and on-site troubleshooting.',
      },
      {
        question: 'Do you provide a site survey before CCTV installation in Silchar?',
        answer:
          'Yes. Contact our Rangirkhari office to discuss a site assessment. We can review camera placement, recorder capacity, and cabling requirements.',
      },
      {
        question: 'How is CCTV installation priced in Silchar?',
        answer:
          'The estimate depends on camera count and type, recording capacity, cable routes, and any backup power requirements. We confirm the scope and provide an itemized quotation before work begins.',
      },
      {
        question: 'What warranty and post-installation support apply to CCTV systems?',
        answer:
          'Equipment is covered by the applicable manufacturer warranty. Any maintenance or support beyond that is governed by the selected service plan or AMC.',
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
      'Office network planning, structured cabling, fiber links, router and switch setup, and Wi-Fi.',
    metaTitle: 'IT Networking & LAN Infrastructure in Silchar | Nilakshith',
    metaDescription:
      'LAN/WAN design, Cat6 cabling, fiber installation, router and switch configuration, and network troubleshooting in Silchar.',
    heroIntro:
      'Network planning and installation for offices, schools, and commercial sites, including structured cabling, fiber links, switching, routing, and Wi-Fi.',
    answerSummary:
      'We plan, install, and maintain business networks, including Cat6 cabling, fiber links, managed switches, routers, firewall policies, and wireless access points. Projects are scoped around the building, equipment, and number of users, with installation and support available in Silchar and surrounding areas.',
    audienceNote:
      'For offices, schools, clinics, shops, and multi-floor buildings planning a new network or addressing coverage, cabling, or connectivity issues.',
    overviewText:
      'Network design, structured cabling, switching, wireless coverage, and ongoing maintenance.',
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
          'Network plans based on your building layout, users, devices, and connection requirements.',
      },
      {
        title: 'Structured Network Cabling',
        description:
          'Cat6/Cat6A cabling with labeled patch panels and wall outlets for workstations and network devices.',
      },
      {
        title: 'Fiber Optic Installation & Splicing',
        description:
          'Fiber installation, splicing, termination, and link testing for building and campus connections.',
      },
      {
        title: 'Enterprise Network Setup',
        description:
          'Network installation for multi-floor offices and sites with separate departments or user groups.',
      },
      {
        title: 'Router, Switch & Firewall Configuration',
        description:
          'Configuration of managed switches, VLANs, routers, and firewall policies.',
      },
      {
        title: 'Enterprise Wi-Fi & Access Point Networking',
        description:
          'Wireless access point placement and configuration for indoor and campus network coverage.',
      },
      {
        title: 'Network Troubleshooting & Maintenance',
        description:
          'Cable and port testing, fault diagnosis, and scheduled network maintenance.',
      },
      {
        title: 'Server Room & Rack Setup',
        description:
          'Wall-mount and floor-standing racks with organized patching, equipment spacing, and power routing.',
      },
      {
        title: 'Network Expansion & Upgradation',
        description:
          'Expansion of existing networks with additional switches, fiber links, or access points.',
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
          'A small office may need labeled Cat6 connections, a managed switch, a router, and one or more access points. The final design depends on the floor plan and number of users and devices.',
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
    cardSummary: 'Computer setup, hardware troubleshooting, network checks, and office maintenance plans.',
    metaTitle: 'IT Support & Office AMC Services in Silchar | Nilakshith',
    metaDescription:
      'On-site computer setup, hardware troubleshooting, network support, and IT maintenance plans for offices and institutions in Silchar and Barak Valley.',
    heroIntro:
      'On-site computer setup, hardware troubleshooting, network support, and maintenance for offices, schools, clinics, and other institutions.',
    answerSummary:
      'We provide computer and workstation setup, hardware troubleshooting, network diagnostics, and IT maintenance plans for offices, clinics, shops, and institutions in Silchar and Cachar. Contact us to discuss a one-time service visit or ongoing support.',
    audienceNote:
      'For offices, schools, clinics, and shops that need help maintaining computers, peripherals, or local networks.',
    overviewText:
      'On-site support for workstations, office equipment, and local networks.',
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
          'Installation and setup of computers, printers, UPS units, and shared office equipment.',
      },
      {
        title: 'Office IT Setup & Maintenance',
        description:
          'Workstation preparation, software configuration, and scheduled equipment checks.',
      },
      {
        title: 'Hardware Installation & Troubleshooting',
        description:
          'Diagnosis of issues with storage, memory, power supplies, network cards, and peripherals.',
      },
      {
        title: 'Network Monitoring & Support',
        description:
          'Network health checks, switch port testing, and troubleshooting for office LAN issues.',
      },
      {
        title: 'IT AMC (Annual Maintenance Contracts)',
        description:
          'Scheduled maintenance and on-site support, with coverage defined in the AMC.',
      },
      {
        title: 'Technical Consultation',
        description:
          'Advice on equipment and infrastructure before a purchase or office expansion.',
      },
      {
        title: 'Institutional IT Infrastructure Support',
        description:
          'Technical support for computer labs, administrative offices, schools, colleges, and clinics.',
      },
    ],
    faqs: [
      {
        question: 'What does an IT AMC include for offices and institutions?',
        answer:
          'The scope depends on the plan. It can include scheduled maintenance, workstation and peripheral troubleshooting, network checks, and on-site support.',
      },
      {
        question: 'Can you set up an entire new office or computer lab from scratch?',
        answer:
          'Yes. We can help with computer and peripheral installation, UPS planning, cabling, and local network setup.',
      },
      {
        question: 'Do you offer one-time hardware troubleshooting as well as AMC?',
        answer:
          'Yes. Contact us to arrange a service visit or discuss an Annual Maintenance Contract.',
      },
      {
        question: 'Which areas do you cover for on-site IT support?',
        answer:
          'We are based in Rangirkhari, Silchar. Contact us to confirm on-site availability in your area.',
      },
      {
        question: 'What are your response hours and emergency support options?',
        answer:
          'Our office is open Monday to Saturday, 9 AM–7 PM IST, and closed on Sunday. Call +91 97068 17032 for urgent support.',
      },
      {
        question: 'How are hardware warranties and spare parts handled during IT support?',
        answer:
          'Replacement parts are subject to the manufacturer’s warranty. We will discuss any chargeable parts with you before proceeding.',
      },
    ],
  },
  {
    slug: 'website-design',
    querySlug: 'website-design',
    name: 'Website Design & Development',
    h1: 'Website Design & Development in Silchar',
    shortName: 'Website Design',
    cardSummary: 'Business websites, WordPress sites, online stores, and domain and hosting setup.',
    metaTitle: 'Website Design & Development in Silchar | Nilakshith',
    metaDescription:
      'Website design and development for businesses, schools, and organizations in Silchar, including WordPress, e-commerce, domain setup, and maintenance.',
    heroIntro:
      'Website design and development for businesses and organizations, from company websites and WordPress builds to e-commerce stores.',
    answerSummary:
      'We design and build business websites, institutional portals, WordPress sites, and e-commerce stores for organizations in Silchar and nearby areas. Projects can include responsive layouts, domain and hosting setup, performance improvements, and ongoing maintenance.',
    audienceNote:
      'For businesses, clinics, schools, retailers, and service providers planning a new website or improving an existing one.',
    overviewText:
      'Website design, development, hosting setup, and ongoing maintenance.',
    imageSrc: '/assets/img/services/website-design.webp',
    imageAlt:
      'Responsive business website design on desktop and mobile with performance optimization gauge',
    offers: [
      {
        title: 'Business Website Design',
        description:
          'Business websites structured around your services, customers, and enquiry process.',
      },
      {
        title: 'Corporate Website Development',
        description:
          'Multi-page websites for company information, services, and customer enquiries.',
      },
      {
        title: 'E-commerce Website Development',
        description:
          'Online stores with product listings, shopping carts, and ordering features.',
      },
      {
        title: 'Responsive Website Design',
        description:
          'Layouts adapted for phones, tablets, and desktop screens.',
      },
      {
        title: 'WordPress Website Development',
        description:
          'WordPress sites configured so your team can update pages and publish content.',
      },
      {
        title: 'Domain Registration & Web Hosting Assistance',
        description:
          'Help with domain registration, DNS configuration, and web hosting setup.',
      },
      {
        title: 'Website Redesign & Maintenance',
        description:
          'Updates to existing websites, including layout improvements, content changes, security updates, and backups.',
      },
      {
        title: 'Website Speed & Performance Optimization',
        description:
          'Image and asset optimization, code improvements, and caching configuration.',
      },
    ],
    faqs: [
      {
        question: 'Will my website work properly on mobile phones and tablets?',
        answer:
          'Yes. We build responsive layouts so pages and forms adapt to phones, tablets, and desktop screens.',
      },
      {
        question: 'Can you help if we do not have a domain name or hosting yet?',
        answer:
          'Yes. We can help with domain registration, hosting, DNS, and SSL setup.',
      },
      {
        question: 'Can you redesign an existing outdated website without losing our pages?',
        answer:
          'Yes. We can plan a redesign to retain important pages and add redirects when URLs change.',
      },
      {
        question: 'Do you build WordPress and e-commerce websites?',
        answer:
          'Yes. We build business and corporate websites, WordPress sites, and e-commerce stores.',
      },
      {
        question: 'What factors determine website cost and launch timeline?',
        answer:
          'The estimate and schedule depend on the number of pages, required features, platform, and readiness of your content and images. We confirm the scope and milestones before work begins.',
      },
      {
        question: 'Do you provide local website maintenance and SEO readiness in Silchar?',
        answer:
          'We can include page structure and metadata during development, with optional support for content updates, SSL checks, and performance improvements.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    querySlug: 'mobile-app-development',
    name: 'Mobile App Development',
    h1: 'Mobile App Development in Silchar',
    shortName: 'Mobile Apps',
    cardSummary: 'Android, iOS, and cross-platform apps with interface design and API integration.',
    metaTitle: 'Mobile App Development in Silchar | Nilakshith Enterprise',
    metaDescription:
      'Mobile app design and development for Android and iOS, including cross-platform builds, API integration, and maintenance in Silchar and Barak Valley.',
    heroIntro:
      'Mobile apps for Android and iOS, from interface design and development to API integration and ongoing maintenance.',
    answerSummary:
      'We design and develop Android, iOS, and cross-platform apps for bookings, retail, e-commerce, and internal business workflows. Project scope can include interface design, API integration, release preparation, and maintenance.',
    audienceNote:
      'For businesses and institutions planning customer-facing apps, booking tools, or internal workflow applications.',
    overviewText:
      'Mobile application design and development for customer services and business workflows.',
    imageSrc: '/assets/img/services/mobile-app-development.webp',
    imageAlt:
      'Smartphone displaying mobile app interface cards with UI/UX components and API nodes illustration',
    offers: [
      {
        title: 'Android App Development',
        description:
          'Android applications designed for phones and tablets.',
      },
      {
        title: 'iOS App Development',
        description:
          'iOS applications designed for Apple devices and interface conventions.',
      },
      {
        title: 'Cross-Platform App Development',
        description:
          'A shared codebase for Android and iOS where it suits the project requirements.',
      },
      {
        title: 'Business & Service Booking Apps',
        description:
          'Apps for appointments, service requests, enquiries, and notifications.',
      },
      {
        title: 'E-commerce Mobile App Development',
        description:
          'Mobile shopping experiences with product listings, carts, and order tracking.',
      },
      {
        title: 'UI/UX Design for Mobile Apps',
        description:
          'Screen layouts and navigation planned around the needs of mobile users.',
      },
      {
        title: 'API & Backend Integration',
        description:
          'Integration with websites, databases, payment services, and other APIs as required.',
      },
      {
        title: 'App Maintenance & Performance Optimization',
        description:
          'Compatibility updates, bug fixes, and performance improvements after release.',
      },
    ],
    faqs: [
      {
        question: 'Do you develop mobile apps for both Android and iOS?',
        answer:
          'Yes. We can build for Android, iOS, or both, depending on your audience and project scope.',
      },
      {
        question: 'Can you connect a mobile app to our existing website or backend?',
        answer:
          'Yes. We can connect an app to an existing website or backend through APIs.',
      },
      {
        question: 'Do you assist with UI/UX design before development starts?',
        answer:
          'Yes. Interface design and screen flows can be planned before development begins.',
      },
      {
        question: 'Do you provide ongoing updates and maintenance after launch?',
        answer:
          'Yes. We can provide maintenance and compatibility updates after launch.',
      },
      {
        question: 'What factors affect mobile app development cost and timeline?',
        answer:
          'Cost and schedule depend on the platforms, features, user roles, and backend integrations involved. We agree on the scope and milestones before development starts.',
      },
      {
        question: 'Can we collaborate with your team in person in Silchar?',
        answer:
          'Yes. Our team is based in Rangirkhari, Silchar. Meetings can also be arranged remotely by video or WhatsApp.',
      },
    ],
  },
  {
    slug: 'solar-energy',
    querySlug: 'solar-energy',
    name: 'Solar Energy Solutions',
    h1: 'Solar Energy & Rooftop Solar Installation in Silchar',
    shortName: 'Solar Energy',
    cardSummary: 'On-grid, off-grid, and hybrid solar systems, plus pumps and street lighting.',
    metaTitle: 'Solar Energy & Rooftop Solar in Silchar | Nilakshith',
    metaDescription:
      'Rooftop solar installation for homes and businesses in Silchar, including on-grid, off-grid, and hybrid systems, solar pumps, and street lighting.',
    heroIntro:
      'Rooftop solar systems for homes and businesses, along with solar water pumps and street lighting.',
    answerSummary:
      'We install on-grid, off-grid, and hybrid rooftop solar systems, as well as solar water pumps and street lighting. A site assessment helps determine system capacity, roof conditions, and electrical requirements before a quotation is prepared.',
    audienceNote:
      'For homes, shops, schools, and commercial sites considering rooftop generation, battery backup, solar pumping, or outdoor lighting.',
    overviewText:
      'Site assessment, system sizing, and solar installation for residential and commercial properties.',
    imageSrc: '/assets/img/services/solar-energy.webp',
    imageAlt: 'Rooftop solar panels, inverter system, and clean solar energy illustration',
    photoSrc: getGeneratedPhoto('photo-solar-inverter-bos-wall')?.src,
    photoAlt: getGeneratedPhoto('photo-solar-inverter-bos-wall')?.altText,
    photoBlurDataUrl: getGeneratedPhoto('photo-solar-inverter-bos-wall')?.blurDataURL,
    offers: [
      {
        title: 'On-grid Solar Power Systems',
        description:
          'Grid-connected solar systems sized for a property’s electricity use and roof conditions.',
      },
      {
        title: 'Off-grid Solar Power Systems',
        description:
          'Solar and battery systems for sites that need power independent of the grid.',
      },
      {
        title: 'Hybrid Solar Solutions',
        description:
          'Systems that combine grid connection with battery storage.',
      },
      {
        title: 'Residential & Commercial Solar Installation',
        description:
          'Rooftop mounting, inverter wiring, earthing, and safety equipment for homes, offices, and shops.',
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
