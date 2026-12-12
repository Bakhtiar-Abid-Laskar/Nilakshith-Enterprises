'use client';

import { m } from 'motion/react';
import { useCallback, useMemo, useState, useSyncExternalStore } from 'react';
import {
  PROJECT_CATEGORY_LABELS,
  type ProjectCategory,
  type ProjectItem,
} from '@/content/projects';
import { StaggerGroup } from '@/components/motion/Stagger';
import { Button } from '@/components/ui/Button';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { LightboxModal, type LightboxSlide } from '@/components/ui/LightboxModal';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION } from '@/lib/motion';
import { SITE } from '@/content/site';

const FILTER_OPTIONS: ReadonlyArray<{ id: ProjectCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'network-infrastructure', label: PROJECT_CATEGORY_LABELS['network-infrastructure'] },
  { id: 'cctv-security', label: PROJECT_CATEGORY_LABELS['cctv-security'] },
  { id: 'website-design', label: PROJECT_CATEGORY_LABELS['website-design'] },
  { id: 'mobile-app-development', label: PROJECT_CATEGORY_LABELS['mobile-app-development'] },
  { id: 'it-support', label: PROJECT_CATEGORY_LABELS['it-support'] },
  { id: 'solar-energy', label: PROJECT_CATEGORY_LABELS['solar-energy'] },
];

const PAGE_SIZE = 6;
const CATEGORY_EVENT = 'ne:projects-category-change';

function isValidCategory(val: string | null): val is ProjectCategory {
  return Boolean(val && val in PROJECT_CATEGORY_LABELS);
}

function subscribeUrlCategory(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('popstate', callback);
  window.addEventListener(CATEGORY_EVENT, callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener(CATEGORY_EVENT, callback);
  };
}

function getUrlCategorySnapshot(): string {
  if (typeof window === 'undefined') return '';
  return new URLSearchParams(window.location.search).get('category') || '';
}

function getServerCategorySnapshot(): string {
  return '';
}

interface ProjectsShowcaseProps {
  projects: readonly ProjectItem[];
  syncWithUrl?: boolean;
}

export function ProjectsShowcase({
  projects,
  syncWithUrl = false,
}: ProjectsShowcaseProps) {
  const reducedMotion = useReducedMotion();
  const [localCategory, setLocalCategory] = useState<ProjectCategory | 'all'>('all');
  const [visiblePage, setVisiblePage] = useState(1);
  const [lightboxSlides, setLightboxSlides] = useState<readonly LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const urlParam = useSyncExternalStore(
    subscribeUrlCategory,
    getUrlCategorySnapshot,
    getServerCategorySnapshot
  );

  const selectedCategory: ProjectCategory | 'all' =
    syncWithUrl && isValidCategory(urlParam) ? urlParam : syncWithUrl ? 'all' : localCategory;

  const handleSelectCategory = useCallback(
    (category: ProjectCategory | 'all') => {
      setVisiblePage(1);
      if (syncWithUrl && typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        if (category === 'all') {
          url.searchParams.delete('category');
        } else {
          url.searchParams.set('category', category);
        }
        window.history.replaceState({}, '', url.toString());
        window.dispatchEvent(new Event(CATEGORY_EVENT));
      } else {
        setLocalCategory(category);
      }
    },
    [syncWithUrl]
  );

  const openProjectLightbox = useCallback((project: ProjectItem) => {
    const slides: LightboxSlide[] = project.photos.map((photo) => ({
      src: photo.src,
      alt: photo.alt,
      width: photo.width,
      height: photo.height,
      blurDataURL: photo.blurDataURL,
      title: project.name,
      subtitle: PROJECT_CATEGORY_LABELS[project.category],
      caption: photo.caption || photo.alt,
    }));
    setLightboxSlides(slides);
    setLightboxIndex(0);
  }, []);

  const filtered = useMemo(
    () =>
      selectedCategory === 'all'
        ? projects
        : projects.filter((project) => project.category === selectedCategory),
    [projects, selectedCategory]
  );

  const availableCategories = useMemo(
    () => new Set(projects.map((p) => p.category)),
    [projects]
  );

  if (projects.length === 0) {
    return (
      <DashedFrame className="ne-projects-empty">
        <p className="ds-spec-caption">PORTFOLIO · SILCHAR &amp; BARAK VALLEY</p>
        <h2 className="ds-h2" style={{ marginTop: '8px' }}>
          Project showcase coming soon
        </h2>
        <p className="ds-body" style={{ marginTop: '12px', maxWidth: '58ch' }}>
          We are compiling verified case studies and installation photographs across IT networks,
          CCTV surveillance, software delivery, and solar projects. Contact us for local references
          matching your project type.
        </p>
        <div className="ne-projects-empty__actions">
          <Button href="/contact" variant="primary">
            Contact Us for References →
          </Button>
          <Button href={SITE.whatsappDefaultUrl} variant="secondary" external>
            WhatsApp Our Team
          </Button>
        </div>
      </DashedFrame>
    );
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(visiblePage, totalPages);
  const paginated = filtered.slice(0, safePage * PAGE_SIZE);

  return (
    <div>
      <div
        className="ne-projects-filters"
        role="group"
        aria-label="Filter projects by service category"
      >
        {FILTER_OPTIONS.filter((opt) => opt.id === 'all' || availableCategories.has(opt.id)).map(
          (opt) => {
            const active = selectedCategory === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                className={`ne-projects-filter-btn${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => handleSelectCategory(opt.id)}
              >
                {active && (
                  <m.span
                    layoutId="project-filter-pill"
                    className="ne-projects-filter-pill"
                    aria-hidden="true"
                    transition={{ duration: MOTION.durations.fast, ease: MOTION.ease.out }}
                  />
                )}
                <span className="ne-projects-filter-label">{opt.label}</span>
              </button>
            );
          }
        )}
      </div>

      <p className="ne-projects-count" aria-live="polite">
        Showing {paginated.length} of {filtered.length}{' '}
        {filtered.length === 1 ? 'project' : 'projects'}
      </p>

      {filtered.length === 0 ? (
        <DashedFrame className="ne-projects-empty" style={{ marginTop: '20px' }}>
          <h2 className="ds-h3">No matching projects in this category yet</h2>
          <p className="ds-body" style={{ marginTop: '8px' }}>
            Try viewing all installations or contact our Silchar team for specific local project
            references.
          </p>
          <div className="ne-projects-empty__actions">
            <Button
              type="button"
              variant="primary"
              onClick={() => handleSelectCategory('all')}
            >
              Show All Projects
            </Button>
            <Button href="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </DashedFrame>
      ) : (
        <>
          <StaggerGroup className="ne-projects-grid">
            {paginated.map((project, idx) => (
              <m.div
                key={project.slug}
                layout={reducedMotion ? false : 'position'}
                initial={reducedMotion ? false : { opacity: 0.96, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: MOTION.durations.fast, ease: MOTION.ease.out }}
                className="ne-projects-grid__item"
              >
                <ProjectCard
                  project={project}
                  priority={idx === 0}
                  onInspectPhoto={openProjectLightbox}
                />
              </m.div>
            ))}
          </StaggerGroup>

          {paginated.length < filtered.length && (
            <div className="ne-section-cta">
              <Button
                type="button"
                variant="secondary"
                className="ds-btn--pill"
                onClick={() => setVisiblePage((p) => p + 1)}
              >
                Load More Projects ({filtered.length - paginated.length} remaining)
              </Button>
            </div>
          )}
        </>
      )}

      <LightboxModal
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        ariaLabel="Project installation photos"
      />
    </div>
  );
}
