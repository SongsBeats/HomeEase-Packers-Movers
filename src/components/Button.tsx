import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant =
  | 'primary'
  | 'accent'
  | 'outline'
  | 'outlineLight'
  | 'ghost'
  | 'whatsapp'
  | 'callGradient';

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  to: string;
  href?: undefined;
  onClick?: () => void;
};

type ButtonAsAnchor = CommonProps & {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-navy text-cream hover:bg-navy-deep focus-visible:ring-navy',
  accent:
    'bg-amber text-white hover:bg-amber-deep focus-visible:ring-amber',
  outline:
    'border border-navy/30 bg-transparent text-navy hover:border-navy hover:bg-navy/5 focus-visible:ring-navy',
  outlineLight:
    'border border-cream/40 bg-transparent text-cream hover:border-cream hover:bg-cream/10 focus-visible:ring-cream',
  ghost:
    'bg-transparent text-charcoal hover:text-navy focus-visible:ring-navy',
  whatsapp:
    'bg-whatsapp text-white hover:bg-whatsapp-deep focus-visible:ring-whatsapp',
  callGradient: 'btn-call-gradient focus-visible:ring-amber',
};

const sizeClasses = {
  sm: 'px-3.5 py-2 text-xs tracking-[0.11em]',
  md: 'px-5 py-3 text-xs tracking-[0.12em]',
  lg: 'px-7 py-3.5 text-sm tracking-[0.13em]',
};

export function Button(props: ButtonProps) {
  const variant = props.variant ?? 'primary';
  const className = props.className ?? '';
  const size = props.size ?? 'md';
  const { children } = props;

  const classes = [
    'inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap uppercase transition-colors duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream',
    'disabled:pointer-events-none disabled:opacity-50',
    'rounded-md',
    variantClasses[variant],
    sizeClasses[size],
    className,
  ].join(' ');

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes} onClick={props.onClick}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    return (
      <a
        href={props.href}
        className={classes}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
      >
        {children}
      </a>
    );
  }

  const buttonProps = props as ButtonAsButton;
  const {
    type = 'button',
    variant: _v,
    className: _c,
    size: _s,
    children: _ch,
    ...rest
  } = buttonProps;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
