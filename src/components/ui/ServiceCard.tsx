import type { ReactNode } from 'react';
import { IndexLabel } from '@/components/ui/IndexLabel';

export interface ServiceCardProps {
  index: number | string;
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function ServiceCard({
  index,
  title,
  description,
  icon,
  action,
  className = '',
}: ServiceCardProps) {
  return (
    <article className={`ne-service-card${className ? ` ${className}` : ''}`}>
      <div className="ne-service-card__head">
        <IndexLabel index={index} />
        {icon}
      </div>
      <h3 className="ne-service-card__title">{title}</h3>
      <p className="ne-service-card__desc">{description}</p>
      {action && <div className="ne-service-card__action">{action}</div>}
    </article>
  );
}
