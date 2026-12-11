import { Magnetic } from '@/components/motion/Magnetic';
import { Stagger } from '@/components/motion/Stagger';
import { Button } from '@/components/ui/Button';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getFeaturedProjects, hasProjects } from '@/content/projects';

export function SelectedProjectsSection() {
  if (!hasProjects()) {
    return null;
  }

  const featuredProjects = getFeaturedProjects(6);

  return (
    <section
      id="projects"
      className="ds-section ds-surface-white"
      data-strip-accent="2"
      aria-labelledby="projects-heading"
    >
      <div className="ds-container">
        <div className="ne-projects-head">
          <SectionHeading
            eyebrow="OUR WORK · FIELD PORTFOLIO"
            title="Selected Projects & Installations"
            subtitle="Verified installations spanning structured networking, server racks, CCTV monitoring, and rooftop solar energy."
            align="left"
            id="projects-heading"
          />
          <Magnetic>
            <Button href="/projects" variant="secondary" compact>
              Explore Full Gallery →
            </Button>
          </Magnetic>
        </div>

        <Stagger alternating className="ne-projects-grid">
          {featuredProjects.map((project) => (
            <div key={project.slug} data-stagger-item="" className="ne-projects-grid__item">
              <ProjectCard project={project} />
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
