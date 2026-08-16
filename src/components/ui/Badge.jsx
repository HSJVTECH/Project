import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

/**
 * Badge / Chip component for tags, labels, and category indicators.
 * Variants: 'default' | 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'outline'
 */
export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  dotColor,
  icon,
  pulse = false,
  className = '',
  onClick,
  ...rest
}) {
  const variantClasses = {
    default: 'bg-white/8 text-white/80 border-white/10',
    primary: 'bg-primary/15 text-primary border-primary/30',
    accent: 'bg-accent/15 text-accent border-accent/30',
    success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    error: 'bg-red-500/15 text-red-400 border-red-500/30',
    outline: 'bg-transparent text-white/70 border-white/20',
    purple: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
    pink: 'bg-pink-500/15 text-pink-400 border-pink-500/30',
    green: 'bg-green-500/15 text-green-400 border-green-500/30',
  };

  const sizeClasses = {
    xs: 'px-2 py-0.5 text-2xs rounded-md',
    sm: 'px-2.5 py-1 text-xs rounded-lg',
    md: 'px-3.5 py-1.5 text-xs rounded-full',
    lg: 'px-4 py-2 text-sm rounded-full',
  };

  const dotColors = {
    default: 'bg-white/60',
    primary: 'bg-primary',
    accent: 'bg-accent',
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    error: 'bg-red-400',
  };

  return (
    <motion.span
      className={cn(
        'inline-flex items-center gap-1.5 border font-semibold letter-spacing-wide',
        variantClasses[variant] || variantClasses.default,
        sizeClasses[size] || sizeClasses.md,
        onClick ? 'cursor-pointer hover:opacity-80 transition-opacity' : '',
        className
      )}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={onClick ? { scale: 1.05 } : {}}
      whileTap={onClick ? { scale: 0.95 } : {}}
      onClick={onClick}
      {...rest}
    >
      {/* Dot indicator */}
      {dot && (
        <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
          {pulse && (
            <span
              className={cn(
                'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
                dotColor || dotColors[variant] || dotColors.primary
              )}
            />
          )}
          <span
            className={cn(
              'relative inline-flex rounded-full h-1.5 w-1.5',
              dotColor || dotColors[variant] || dotColors.primary
            )}
          />
        </span>
      )}

      {/* Icon */}
      {icon && <span className="flex-shrink-0">{icon}</span>}

      {/* Label */}
      <span className="uppercase tracking-wider">{children}</span>
    </motion.span>
  );
}
