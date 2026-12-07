interface StripeBandProps {
  variant?: 'straight' | 'horizon';
  className?: string;
}

export function StripeBand({ variant = 'straight', className = '' }: StripeBandProps) {
  if (variant === 'horizon') {
    return (
      <div className={`ds-stripe-horizon${className ? ` ${className}` : ''}`} aria-hidden="true">
        <span className="ds-stripe-horizon__bar ds-stripe-horizon__bar--1" />
        <span className="ds-stripe-horizon__bar ds-stripe-horizon__bar--2" />
        <span className="ds-stripe-horizon__bar ds-stripe-horizon__bar--3" />
        <span className="ds-stripe-horizon__bar ds-stripe-horizon__bar--4" />
        <span className="ds-stripe-horizon__bar ds-stripe-horizon__bar--5" />
      </div>
    );
  }

  return (
    <div className={`navy-stripe-band${className ? ` ${className}` : ''}`} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
