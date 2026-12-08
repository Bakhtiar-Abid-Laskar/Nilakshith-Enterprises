interface IndexLabelProps {
  index: string | number;
  total?: number;
  className?: string;
}

export function IndexLabel({ index, total, className = '' }: IndexLabelProps) {
  const padded = typeof index === 'number' ? String(index).padStart(2, '0') : index;
  const formatted =
    total !== undefined ? `${padded} / ${String(total).padStart(2, '0')}` : `[${padded}]`;
  return <span className={`ds-index${className ? ` ${className}` : ''}`}>{formatted}</span>;
}
