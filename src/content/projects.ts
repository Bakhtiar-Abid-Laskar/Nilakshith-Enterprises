export type ProjectCategory =
  | 'network-infrastructure'
  | 'cctv-security'
  | 'website-design'
  | 'mobile-app-development'
  | 'it-support'
  | 'solar-energy';

export interface ProjectPhoto {
  /** Path under public/, e.g. "/assets/img/projects/rangirkhari-clinic-cctv/front.webp" */
  src: string;
  /** Descriptive alt text required for accessibility & SEO */
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  location: string;
  category: ProjectCategory;
  problem: string;
  solution: string;
  /** Real project photographs only. At least one verified photo with alt text recommended. */
  photos: readonly ProjectPhoto[];
  featured?: boolean;
}

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  'network-infrastructure': 'Network Infrastructure',
  'cctv-security': 'CCTV & Security',
  'website-design': 'Website Design',
  'mobile-app-development': 'Mobile Apps',
  'it-support': 'IT Support & AMC',
  'solar-energy': 'Solar Energy',
};

/**
 * HOW TO ADD A REAL PROJECT (takes ~1 minute):
 * 1. Create a folder for project images under `public/assets/img/projects/<slug>/`
 *    and drop your verified `.webp` or `.jpg` photos there (landscape 16:10 / 4:3 recommended).
 * 2. Copy one object matching `ProjectItem` into the `PROJECTS` array below:
 *    {
 *      slug: 'silchar-showroom-cctv-network',
 *      name: '16-Channel IP CCTV & Showroom Wi-Fi',
 *      location: 'Rangirkhari, Silchar',
 *      category: 'cctv-security',
 *      problem: 'Blind spots across two showroom floors and unstable billing desk Wi-Fi.',
 *      solution: 'Installed 16 PoE IP cameras with 30-day NVR retention and Cat6 ceiling APs.',
 *      photos: [
 *        {
 *          src: '/assets/img/projects/silchar-showroom-cctv-network/rack-view.webp',
 *          alt: 'Structured PoE switch and NVR rack installed at Silchar showroom',
 *        },
 *      ],
 *      featured: true,
 *    }
 * 3. Saving a non-empty array automatically enables the "Selected Projects & Installations"
 *    section on the homepage, the /projects category grid, header/footer nav links, and sitemap.xml.
 */
export const PROJECTS: readonly ProjectItem[] = [];

export function hasProjects(): boolean {
  return PROJECTS.length > 0;
}

export function getFeaturedProjects(limit = 3): readonly ProjectItem[] {
  const featured = PROJECTS.filter((p) => p.featured);
  return (featured.length > 0 ? featured : PROJECTS).slice(0, limit);
}

export function getProjectsByCategory(
  category: ProjectCategory | 'all' = 'all'
): readonly ProjectItem[] {
  if (category === 'all') return PROJECTS;
  return PROJECTS.filter((project) => project.category === category);
}
