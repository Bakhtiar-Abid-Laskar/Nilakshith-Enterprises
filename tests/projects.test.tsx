import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectsShowcase } from '@/components/ProjectsShowcase';
import {
  PROJECTS,
  getProjectsByCategory,
  hasProjects,
  type ProjectItem,
} from '@/content/projects';

const SAMPLE_FIXTURE: readonly ProjectItem[] = [
  {
    slug: 'sample-cctv-test',
    name: 'Test Showroom CCTV',
    location: 'Silchar',
    category: 'cctv-security',
    problem: 'Blind spots at entrance.',
    solution: 'Installed 8 IP PoE cameras.',
    photos: [
      {
        src: '/assets/img/hero-solutions.webp',
        alt: 'Installed CCTV unit',
      },
    ],
  },
  {
    slug: 'sample-solar-test',
    name: 'Test Clinic Solar',
    location: 'Rangirkhari, Silchar',
    category: 'solar-energy',
    problem: 'High daytime grid outages.',
    solution: 'Deployed 5 kW hybrid solar inverter and array.',
    photos: [
      {
        src: '/assets/img/hero-solutions.webp',
        alt: 'Installed hybrid solar setup',
      },
    ],
  },
];

describe('Projects portfolio module', () => {
  it('exposes real published projects and excludes held/unredacted PII files', () => {
    expect(PROJECTS.length).toBeGreaterThanOrEqual(6);
    expect(hasProjects()).toBe(true);
    for (const proj of PROJECTS) {
      expect(proj.photos.length).toBeGreaterThan(0);
      for (const photo of proj.photos) {
        expect(photo.src).toMatch(/^\/images\/projects\/.+\.webp$/);
        expect(photo.alt.length).toBeGreaterThan(10);
      }
    }
  });

  it('renders coming-soon CTA state without fake cards when empty', () => {
    render(<ProjectsShowcase projects={[]} />);
    expect(screen.getByText(/Project showcase coming soon/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Contact Us for References/i })).toHaveAttribute(
      'href',
      '/contact'
    );
  });

  it('filters sample project fixtures by accessible category buttons', () => {
    render(<ProjectsShowcase projects={SAMPLE_FIXTURE} />);
    expect(screen.getByText('Test Showroom CCTV')).toBeInTheDocument();
    expect(screen.getByText('Test Clinic Solar')).toBeInTheDocument();

    const solarBtn = screen.getByRole('button', { name: 'Solar Energy' });
    fireEvent.click(solarBtn);

    expect(solarBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByText('Test Showroom CCTV')).not.toBeInTheDocument();
    expect(screen.getByText('Test Clinic Solar')).toBeInTheDocument();
  });

  it('lists the three website projects under the Website Design filter with live links', () => {
    const websiteProjects = getProjectsByCategory('website-design');

    expect(websiteProjects.map((project) => project.slug)).toEqual([
      'south-city-hospital-website',
      'avalin-laboratories-website',
      'digital-solution-website',
    ]);

    render(<ProjectsShowcase projects={websiteProjects} />);
    fireEvent.click(screen.getByRole('button', { name: 'Website Design' }));

    const liveLinks = screen.getAllByRole('link', { name: /Visit live website/i });
    expect(liveLinks).toHaveLength(3);
    expect(liveLinks[0]).toHaveAttribute('href', 'https://southcityhospital.in/');
    expect(liveLinks[0]).toHaveAttribute('target', '_blank');
    expect(screen.getByText(/patient-focused homepage/i)).toBeInTheDocument();
  });
});
