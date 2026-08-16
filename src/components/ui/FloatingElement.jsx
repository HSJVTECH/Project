import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

/**
 * FloatingElement - Encapsulates float/bobbing loops for aesthetic layers.
 */
export default function FloatingElement({
  children,
  className = '',
  duration = 5,
  yRange = 15,
  xRange = 0,
  rotateRange = 0,
  delay = 0,
}) {
  return (
    <motion.div
      animate={{
        y: [0, -yRange, 0],
        x: xRange ? [0, xRange, 0] : undefined,
        rotate: rotateRange ? [0, rotateRange, -rotateRange, 0] : undefined,
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  );
}
