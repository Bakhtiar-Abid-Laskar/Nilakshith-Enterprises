'use client';

import { useState } from 'react';
import {
  PROJECT_CATEGORY_LABELS,
  type ProjectCategory,
  type ProjectItem,
} from '@/content/projects';
import { Button } from '@/components/ui/Button';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { DashedFrame } from '@/components/ui/DashedFrame';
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

interface ProjectsShowcaseProps {
  projects: readonly ProjectItem[];
}

export function ProjectsShowcase({ projects }: ProjectsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'all'>('all');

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
          <Button
            href={SITE.whatsappDefaultUrl}
            variant="secondary"
            external
          >
            WhatsApp Our Team
          </Button>
        </div>
      </DashedFrame>
    );
  }

  const filtered =
    selectedCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);
  const availableCategories = new Set(projects.map((p) => p.category));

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
                onClick={() => setSelectedCategory(opt.id)}
              >
                {opt.label}
              </button>
            );
          }
        )}
      </div>

      <p className="ne-projects-count" aria-live="polite">
        Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
      </p>

      <div className="ne-projects-grid">
        {filtered.map((project) => (
          <div key={project.slug} className="ne-projects-grid__item">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
