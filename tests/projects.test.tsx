import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectsShowcase } from '@/components/ProjectsShowcase';
import { PROJECTS, hasProjects, type ProjectItem } from '@/content/projects';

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
});
