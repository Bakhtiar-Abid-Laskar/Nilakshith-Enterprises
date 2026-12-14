import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CurtainImage } from '@/components/motion/CurtainImage';
import { IndexLabel } from '@/components/ui/IndexLabel';

export interface ServiceCardProps {
  index: number | string;
  total?: number;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  icon?: ReactNode;
  href?: string;
  actionLabel?: string;
  action?: ReactNode;
  className?: string;
}

export function ServiceCard({
  index,
  total,
  title,
  description,
  imageSrc,
  imageAlt,
  icon,
  href,
  actionLabel = 'Explore service',
  action,
  className = '',
}: ServiceCardProps) {
  return (
    <article
      className={`ne-service-card${href ? ' ne-service-card--interactive' : ''}${
        imageSrc ? ' ne-service-card--with-media' : ''
      }${className ? ` ${className}` : ''}`}
    >
      {imageSrc ? (
        <div className="ne-service-card__media">
          <CurtainImage className="ne-curtain-fill">
            <Image
              src={imageSrc}
              alt={imageAlt || title}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="ne-service-card__img"
            />
          </CurtainImage>
        </div>
      ) : (
        <div className="ne-service-card__head">
          <IndexLabel index={index} total={total} />
          {icon && <span className="ne-service-card__icon">{icon}</span>}
        </div>
      )}

      {imageSrc && (
        <div className="ne-service-card__meta-row">
          <IndexLabel index={index} total={total} />
        </div>
      )}

      <h3 className="ne-service-card__title">{title}</h3>
      <p className="ne-service-card__desc">{description}</p>

      {href ? (
        <div className="ne-service-card__action">
          <Link
            href={href}
            className="ne-service-card__link"
            aria-label={`${actionLabel}: ${title}`}
          >
            <span>{actionLabel}</span>
            <span className="ne-service-card__arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      ) : (
        action && <div className="ne-service-card__action">{action}</div>
      )}
    </article>
  );
}
