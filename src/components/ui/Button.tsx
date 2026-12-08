import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'whatsapp' | 'text' | 'inverse';

interface BaseProps {
  variant?: ButtonVariant;
  compact?: boolean;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    loading?: boolean;
  };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = 'primary', compact = true, children, className = '' } = props;
  const classes = [
    'ds-btn',
    `ds-btn--${variant}`,
    compact ? 'ds-btn--compact' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('href' in props && props.href !== undefined) {
    const rest = { ...props };
    delete rest.variant;
    delete rest.compact;
    delete rest.className;
    delete rest.children;
    const { href, external, ...anchorProps } = rest;
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...anchorProps}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const rest = { ...props };
  delete rest.variant;
  delete rest.compact;
  delete rest.className;
  delete rest.children;
  const { loading, disabled, ...buttonProps } = rest;
  return (
    <button
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...buttonProps}
    >
      {loading ? 'Submitting…' : children}
    </button>
  );
}
