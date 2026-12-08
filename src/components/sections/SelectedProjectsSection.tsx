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

  const featuredProjects = getFeaturedProjects(3);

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
            eyebrow="PORTFOLIO"
            title="Selected Projects & Installations"
            subtitle="Verified deployments across IT networking, CCTV security, web development, and solar installations."
            align="left"
            id="projects-heading"
          />
          <Magnetic>
            <Button href="/projects" variant="secondary" compact>
              View All Projects →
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
