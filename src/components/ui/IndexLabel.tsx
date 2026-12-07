interface IndexLabelProps {
  index: string | number;
  className?: string;
}

export function IndexLabel({ index, className = '' }: IndexLabelProps) {
  const formatted =
    typeof index === 'number' ? `[${String(index).padStart(2, '0')}]` : `[${index}]`;
  return <span className={`ds-index${className ? ` ${className}` : ''}`}>{formatted}</span>;
}
