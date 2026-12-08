import Image from 'next/image';
import {
  PROJECT_CATEGORY_LABELS,
  type ProjectItem,
} from '@/content/projects';

export interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectCard({ project, className = '' }: ProjectCardProps) {
  const coverPhoto = project.photos[0];

  return (
    <article className={`ne-project-card${className ? ` ${className}` : ''}`}>
      {coverPhoto && (
        <div className="ne-project-card__media">
          <Image
            src={coverPhoto.src}
            alt={coverPhoto.alt}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="ne-project-card__img"
          />
          {project.photos.length > 1 && (
            <span className="ne-project-card__photo-count" aria-label={`${project.photos.length} photos`}>
              {project.photos.length} photos
            </span>
          )}
        </div>
      )}

      <div className="ne-project-card__body">
        <div className="ne-project-card__meta">
          <span className="ne-project-card__category">
            {PROJECT_CATEGORY_LABELS[project.category]}
          </span>
          <span className="ne-project-card__location">{project.location}</span>
        </div>

        <h3 className="ne-project-card__title">{project.name}</h3>

        <dl className="ne-project-card__details">
          <div>
            <dt className="ne-project-card__dt">Problem</dt>
            <dd className="ne-project-card__dd">{project.problem}</dd>
          </div>
          <div>
            <dt className="ne-project-card__dt">Solution</dt>
            <dd className="ne-project-card__dd">{project.solution}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
