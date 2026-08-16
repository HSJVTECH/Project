import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';
import useCountUp from '../../hooks/useCountUp';

/**
 * AnimatedCounter - Counts up smoothly when in viewport
 */
export default function AnimatedCounter({
  end,
  start = 0,
  duration = 2000,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
  labelClass = '',
}) {
  const { count, ref } = useCountUp({
    end,
    start,
    duration,
    once: true,
  });

  // Format with decimals if needed
  const formattedCount = count.toFixed(decimals);

  return (
    <span ref={ref} className={cn('inline-flex items-baseline', className)}>
      {prefix && <span className="opacity-90 select-none mr-0.5">{prefix}</span>}
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', damping: 15 }}
        className="font-display font-black"
      >
        {formattedCount}
      </motion.span>
      {suffix && <span className="opacity-90 select-none ml-0.5">{suffix}</span>}
    </span>
  );
}
