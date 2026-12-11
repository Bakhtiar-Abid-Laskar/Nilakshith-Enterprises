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
    name: 'Rooftop Solar PV Array & K Solare Grid-Tie Inverter Setup',
    problem:
      'Need for a clean rooftop solar generation system with protected AC/DC isolation, net metering, and fire safety compliance.',
    solution:
      'Mounted elevated mono-PERC solar PV arrays with weather-sealed conduit routing, a K Solare grid-tie inverter, slotted trunking across ACDB/DCDB protection boxes, digital net meter, and fire extinguisher.',
    featured: true,
  },
  'proj-campus-network-wifi': {
    name: 'Commercial Wireless Access Points & Surface Conduit Cabling',
    problem:
      'Dead Wi-Fi zones along building corridors requiring concealed, damage-resistant Cat6 runs and tidy RJ45 wall terminations.',
    solution:
      'Deployed ceiling and wall-mounted commercial access points routed inside heavy-duty PVC conduit and dual-channel casing with clean RJ45 keystones.',
    featured: true,
  },
  'proj-enterprise-server-room': {
    name: 'Enterprise Server Room & Dressed 42U Rack Infrastructure',
    problem:
      'High-density server, storage, and fiber distribution equipment needing organized airflow, labeled patch management, and fire-safe rack layout.',
    solution:
      'Integrated dual 42U cabinets housing EMC storage arrays, D-Link Cat6 patch panels, horizontal cable organizers, single-mode fiber patch cords, overhead suppression, and dual console monitors.',
    featured: true,
  },
  'proj-structured-rack-cctv': {
    name: 'Structured Network Rack & Live Multi-Camera CCTV Monitoring',
    problem:
      'Centralizing workstation network drops alongside multi-channel security surveillance monitoring inside one locked equipment rack.',
    solution:
      'Dressed bundled grey Cat6 patch looms neatly inside a floor-standing rack paired with a dedicated live multi-camera CCTV monitoring station.',
    featured: true,
  },
  'proj-warehouse-rack-cabinet': {
    name: 'Dual Wall-Mount Network Rack Enclosures (Valrack & President)',
    problem:
      'Expanding multi-zone Ethernet switching and ceiling conduits while keeping network patch panels locked and protected from dust.',
    solution:
      'Installed adjacent lockable glass-door wall-mount racks fitted with numbered patch panels, managed Gigabit switches, and overhead PVC risers.',
    featured: true,
  },
  'proj-enterprise-rack-setup': {
    name: 'Wall-Mount Redundant Router, Aruba Switch & Fiber Rack',
    problem:
      'Combining dual WAN routers, Aruba PoE/L2 switches, fiber media conversion, and PDU power neatly inside a compact wall enclosure.',
    solution:
      'Configured dual redundant routers with Aruba managed switches, Proscend fiber media converter, structured patch jumpers, and rackmount PDU.',
    featured: false,
  },
  'proj-enterprise-wifi-lab': {
    name: 'Multi-AP Wireless & Managed Gigabit Switch Commissioning',
    problem:
      'Pre-staging firmware, SSID policies, and VLAN tagging on multiple ceiling access points and a D-Link switch prior to site mounting.',
    solution:
      'Provisioned and bench-tested three commercial wireless access points across a D-Link Gigabit rackmount switch for zero-downtime site cutover.',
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

export const PROJECTS: readonly ProjectItem[] = GENERATED_PROJECT_GROUPS.map(mapGroupToProjectItem);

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
