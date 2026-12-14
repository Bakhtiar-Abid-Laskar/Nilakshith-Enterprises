import Image from 'next/image';
import Link from 'next/link';
import { CurtainImage } from '@/components/motion/CurtainImage';
import {
  PROJECT_CATEGORY_LABELS,
  type ProjectItem,
} from '@/content/projects';

export interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
  priority?: boolean;
  onInspectPhoto?: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  className = '',
  priority = false,
  onInspectPhoto,
}: ProjectCardProps) {
  const coverPhoto = project.photos[0];
  const detailHref = `/projects/${project.slug}`;
  const imageClassName = project.externalUrl
    ? 'ne-project-card__img ne-project-card__img--contain'
    : 'ne-project-card__img';

  return (
    <article className={`ne-project-card${className ? ` ${className}` : ''}`}>
      {coverPhoto && (
        <div
          className={`ne-project-card__media${project.externalUrl ? ' ne-project-card__media--website' : ''}`}
        >
          {onInspectPhoto ? (
            <button
              type="button"
              className="ne-project-card__zoom-btn"
              onClick={() => onInspectPhoto(project)}
              aria-label={`Inspect photos for ${project.name}`}
            >
              <CurtainImage className="ne-curtain-fill" disabled={priority}>
                <Image
                  src={coverPhoto.cardSrc ?? coverPhoto.src}
                  alt={coverPhoto.alt}
                  fill
                  priority={priority}
                  placeholder={coverPhoto.blurDataURL ? 'blur' : 'empty'}
                  blurDataURL={coverPhoto.blurDataURL}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className={imageClassName}
                />
              </CurtainImage>
            </button>
          ) : (
            <Link href={detailHref} className="ne-project-card__zoom-btn" aria-label={project.name}>
              <CurtainImage className="ne-curtain-fill" disabled={priority}>
                <Image
                  src={coverPhoto.cardSrc ?? coverPhoto.src}
                  alt={coverPhoto.alt}
                  fill
                  priority={priority}
                  placeholder={coverPhoto.blurDataURL ? 'blur' : 'empty'}
                  blurDataURL={coverPhoto.blurDataURL}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className={imageClassName}
                />
              </CurtainImage>
            </Link>
          )}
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
          {project.location && (
            <span className="ne-project-card__location">{project.location}</span>
          )}
        </div>

        <h3 className="ne-project-card__title">
          <Link href={detailHref} className="ne-project-card__title-link">
            {project.name}
          </Link>
        </h3>

        <dl className="ne-project-card__details">
          <div>
            <dt className="ne-project-card__dt">{project.externalUrl ? 'Brief' : 'Scope'}</dt>
            <dd className="ne-project-card__dd">{project.problem}</dd>
          </div>
          <div>
            <dt className="ne-project-card__dt">{project.externalUrl ? 'Overview' : 'Execution'}</dt>
            <dd className="ne-project-card__dd">{project.solution}</dd>
          </div>
        </dl>

        <div className="ne-project-card__footer">
          {project.externalUrl ? (
            <a
              href={project.externalUrl}
              className="ne-project-card__cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Visit live website</span>
              <span className="ne-project-card__arrow" aria-hidden="true">
                →
              </span>
            </a>
          ) : (
            <Link href={detailHref} className="ne-project-card__cta">
              <span>View installation details</span>
              <span className="ne-project-card__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
