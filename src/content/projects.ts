import { GENERATED_PROJECT_GROUPS, type ProcessedProjectGroup } from '@/data/projects';

export type ProjectCategory =
  | 'network-infrastructure'
  | 'cctv-security'
  | 'website-design'
  | 'mobile-app-development'
  | 'it-support'
  | 'solar-energy';

export interface ProjectPhoto {
  readonly src: string;
  readonly cardSrc?: string;
  readonly alt: string;
  readonly width?: number;
  readonly height?: number;
  readonly blurDataURL?: string;
  readonly caption?: string;
}

export interface ProjectItem {
  readonly slug: string;
  readonly name: string;
  readonly location?: string;
  readonly category: ProjectCategory;
  readonly problem: string;
  readonly solution: string;
  readonly photos: readonly ProjectPhoto[];
  readonly externalUrl?: string;
  readonly featured?: boolean;
}

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  'network-infrastructure': 'Network Infrastructure',
  'cctv-security': 'CCTV & Security',
  'website-design': 'Website Design',
  'mobile-app-development': 'Mobile Apps',
  'it-support': 'IT Support & AMC',
  'solar-energy': 'Solar Energy',
};

interface ProjectCopyMeta {
  readonly name: string;
  readonly problem: string;
  readonly solution: string;
  readonly featured?: boolean;
}

const PROJECT_COPY_BY_GROUP: Record<string, ProjectCopyMeta> = {
  'proj-rooftop-solar-bos': {
    name: 'Rooftop solar array and grid-tied inverter',
    problem:
      'The site needed a rooftop solar system with electrical protection, net metering, and fire-safety equipment.',
    solution:
      'Installed elevated mono-PERC panels, a K Solare grid-tied inverter, weather-sealed conduit, ACDB/DCDB protection, a digital net meter, and a fire extinguisher.',
    featured: true,
  },
  'proj-campus-network-wifi': {
    name: 'Commercial Wi-Fi access points and cabling',
    problem:
      'Wi-Fi coverage was needed along building corridors, with cabling protected and wall connections finished neatly.',
    solution:
      'Installed ceiling- and wall-mounted access points, with Cat6 routed through PVC conduit and finished at RJ45 outlets.',
    featured: true,
  },
  'proj-enterprise-server-room': {
    name: 'Server room and 42U equipment racks',
    problem:
      'Server, storage, and fiber equipment needed organized cabling, airflow, and a planned rack layout.',
    solution:
      'Set up two 42U cabinets with EMC storage, D-Link Cat6 patch panels, cable organizers, single-mode fiber patch cords, overhead fire suppression, and two console monitors.',
    featured: true,
  },
  'proj-structured-rack-cctv': {
    name: 'Network rack and CCTV monitoring setup',
    problem:
      'Network connections and CCTV recording equipment needed to be organized in a secure central location.',
    solution:
      'Organized Cat6 patch cables in a floor-standing rack and installed a dedicated multi-camera monitoring station.',
    featured: true,
  },
  'proj-warehouse-rack-cabinet': {
    name: 'Dual wall-mounted network rack enclosures',
    problem:
      'The network needed additional switching and ceiling cabling, with patch panels kept enclosed and protected.',
    solution:
      'Installed two lockable, glass-door wall racks with numbered patch panels, managed Gigabit switches, and overhead PVC cable risers.',
    featured: true,
  },
  'proj-enterprise-rack-setup': {
    name: 'Wall-mounted router, switch, and fiber rack',
    problem:
      'Routers, Aruba PoE switches, fiber conversion equipment, and power distribution needed to fit in a compact enclosure.',
    solution:
      'Installed two routers, Aruba managed switches, a Proscend fiber media converter, patch cables, and a rack-mounted PDU.',
    featured: false,
  },
  'proj-enterprise-wifi-lab': {
    name: 'Wireless access points and managed switch setup',
    problem:
      'Multiple access points and a managed switch needed configuration and testing before installation.',
    solution:
      'Configured and tested three wireless access points with a D-Link Gigabit rack-mounted switch before deployment.',
    featured: true,
  },
};

function mapGroupToProjectItem(group: ProcessedProjectGroup): ProjectItem {
  const copy = PROJECT_COPY_BY_GROUP[group.groupId] ?? {
    name: group.title,
    problem: `Field installation for ${PROJECT_CATEGORY_LABELS[group.category as ProjectCategory] || 'infrastructure'} deployment.`,
    solution: group.cover.description,
    featured: true,
  };

  const rawLoc = group.locationHint?.trim();
  const safeLocation =
    rawLoc && !rawLoc.toUpperCase().startsWith('UNKNOWN') ? rawLoc : undefined;

  return {
    slug: group.slug,
    name: copy.name,
    location: safeLocation,
    category: group.category as ProjectCategory,
    problem: copy.problem,
    solution: copy.solution,
    featured: Boolean(copy.featured),
    photos: group.photos.map((photo) => ({
      src: photo.src,
      cardSrc: photo.cardSrc,
      alt: photo.altText,
      width: photo.width,
      height: photo.height,
      blurDataURL: photo.blurDataURL,
      caption: photo.caption,
    })),
  };
}

const WEBSITE_PROJECTS: readonly ProjectItem[] = [
  {
    slug: 'south-city-hospital-website',
    name: 'South City Hospital Website',
    category: 'website-design',
    problem: 'Help patients find hospital information, care services, and emergency contacts online.',
    solution:
      'A patient-focused homepage introduces the hospital’s multi-specialty care and provides clear routes to essential information and emergency assistance.',
    externalUrl: 'https://southcityhospital.in/',
    photos: [
      {
        src: '/images/projects/south-city-hospital-website-hero.webp',
        alt: 'Homepage hero screenshot of the South City Hospital website',
        width: 1440,
        height: 924,
        caption: 'South City Hospital website homepage hero.',
      },
    ],
  },
  {
    slug: 'avalin-laboratories-website',
    name: 'Avalin Laboratories Website',
    category: 'website-design',
    problem: 'Create a clear online presence for Avalin Laboratories and its pharmaceutical work.',
    solution:
      'The site presents the company’s pharmaceutical focus and corporate information in a polished, brand-led homepage.',
    externalUrl: 'https://www.avalinlaboratories.com/',
    photos: [
      {
        src: '/images/projects/avalin-laboratories-website-hero.webp',
        alt: 'Homepage hero screenshot of the Avalin Laboratories website',
        width: 1440,
        height: 650,
        caption: 'Avalin Laboratories website homepage hero.',
      },
    ],
  },
  {
    slug: 'digital-solution-website',
    name: 'Digital Solution Website',
    category: 'website-design',
    problem: 'Help a local IT provider explain its services and make it easy to request assistance.',
    solution:
      'The homepage highlights computer and laptop support, CCTV, networking, IT products, and clear quote and contact actions.',
    externalUrl: 'https://digitalsolution.cc/',
    photos: [
      {
        src: '/images/projects/digital-solution-website-hero.webp',
        alt: 'Homepage hero screenshot of the Digital Solution website',
        width: 1440,
        height: 474,
        caption: 'Digital Solution website homepage hero.',
      },
    ],
  },
];

export const PROJECTS: readonly ProjectItem[] = [
  ...GENERATED_PROJECT_GROUPS.map(mapGroupToProjectItem),
  ...WEBSITE_PROJECTS,
];

export function hasProjects(): boolean {
  return PROJECTS.length > 0;
}

export function getFeaturedProjects(limit = 6): readonly ProjectItem[] {
  const featured = PROJECTS.filter((p) => p.featured);
  return (featured.length > 0 ? featured : PROJECTS).slice(0, limit);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getProjectsByCategory(
  category: ProjectCategory | 'all' = 'all'
): readonly ProjectItem[] {
  if (category === 'all') return PROJECTS;
  return PROJECTS.filter((project) => project.category === category);
}
