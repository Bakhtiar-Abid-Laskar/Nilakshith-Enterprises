import type { ReactNode } from 'react';
import Link from 'next/link';
import { IndexLabel } from '@/components/ui/IndexLabel';

export interface ServiceCardProps {
  index: number | string;
  total?: number;
  title: string;
  description: string;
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
  icon,
  href,
  actionLabel = 'Explore service',
  action,
  className = '',
}: ServiceCardProps) {
  return (
    <article
      className={`ne-service-card${href ? ' ne-service-card--interactive' : ''}${
        className ? ` ${className}` : ''
      }`}
    >
      <div className="ne-service-card__head">
        <IndexLabel index={index} total={total} />
        {icon && <span className="ne-service-card__icon">{icon}</span>}
      </div>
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
