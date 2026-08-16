import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

/**
 * Button — Acticos primary UI button component.
 * Variants: 'primary' | 'outline' | 'ghost' | 'danger'
 * Sizes: 'sm' | 'md' | 'lg' | 'xl'
 */
const Button = React.forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    icon,
    iconRight,
    loading = false,
    disabled = false,
    fullWidth = false,
    className = '',
    onClick,
    type = 'button',
    href,
    ...rest
  },
  ref
) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-semibold tracking-wide uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 select-none relative overflow-hidden';

  const variantClasses = {
    primary: `
      bg-gradient-to-r from-primary to-accent text-background
      shadow-[0_4px_20px_rgba(0,212,255,0.35)]
      hover:shadow-[0_8px_40px_rgba(0,212,255,0.6)]
      hover:-translate-y-0.5
      active:translate-y-0
      active:shadow-[0_4px_20px_rgba(0,212,255,0.35)]
    `,
    outline: `
      bg-transparent text-primary
      border border-primary/50
      hover:border-primary hover:text-white
      hover:bg-primary/8 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]
      hover:-translate-y-0.5
      backdrop-blur-sm
    `,
    ghost: `
      bg-transparent text-white/70
      hover:text-white hover:bg-white/5
      hover:-translate-y-0.5
    `,
    danger: `
      bg-gradient-to-r from-red-600 to-rose-500 text-white
      shadow-[0_4px_20px_rgba(220,38,38,0.35)]
      hover:shadow-[0_8px_40px_rgba(220,38,38,0.5)]
      hover:-translate-y-0.5
    `,
    glass: `
      bg-white/5 text-white
      border border-white/10
      hover:bg-white/10 hover:border-white/20
      backdrop-blur-md
      hover:-translate-y-0.5
    `,
  };

  const sizeClasses = {
    xs: 'px-3 py-1.5 text-xs rounded-md gap-1',
    sm: 'px-4 py-2 text-xs rounded-lg gap-1.5',
    md: 'px-6 py-3 text-sm rounded-xl',
    lg: 'px-8 py-4 text-sm rounded-xl gap-2.5',
    xl: 'px-10 py-5 text-base rounded-2xl gap-3',
  };

  const disabledClasses = 'opacity-40 cursor-not-allowed pointer-events-none';
  const fullWidthClass = fullWidth ? 'w-full' : '';

  const classes = cn(
    baseClasses,
    variantClasses[variant] || variantClasses.primary,
    sizeClasses[size] || sizeClasses.md,
    disabled || loading ? disabledClasses : '',
    fullWidthClass,
    className
  );

  const content = (
    <>
      {/* Shimmer effect on primary */}
      {variant === 'primary' && (
        <span
          className="absolute inset-0 -translate-x-full hover:translate-x-full transition-transform duration-700"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
          }}
        />
      )}

      {/* Icon left */}
      {icon && !loading && (
        <span className="relative z-10 flex-shrink-0">{icon}</span>
      )}

      {/* Loading spinner */}
      {loading && (
        <span className="relative z-10 flex-shrink-0">
          <svg
            className="animate-spin"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
              strokeOpacity="0.3"
            />
            <path
              d="M12 2a10 10 0 0 1 10 10"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </span>
      )}

      {/* Label */}
      <span className="relative z-10">{children}</span>

      {/* Icon right */}
      {iconRight && !loading && (
        <span className="relative z-10 flex-shrink-0">{iconRight}</span>
      )}
    </>
  );

  const motionProps = {
    whileHover: disabled || loading ? {} : { scale: 1.01 },
    whileTap: disabled || loading ? {} : { scale: 0.97 },
    transition: { type: 'spring', damping: 20, stiffness: 400 },
  };

  // Render as anchor if href provided
  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        className={classes}
        {...motionProps}
        {...rest}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      className={classes}
      onClick={disabled || loading ? undefined : onClick}
      disabled={disabled || loading}
      {...motionProps}
      {...rest}
    >
      {content}
    </motion.button>
  );
});

Button.displayName = 'Button';
export default Button;
