import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';
import { fadeInUp, fadeIn, scaleIn } from '../../animations/variants';

/**
 * ScrollReveal - Triggers animations once when scrolled into view.
 */
export default function ScrollReveal({
  children,
  className = '',
  variant = 'fade-up', // 'fade-up' | 'fade' | 'scale'
  delay = 0,
  duration = 0.6,
  threshold = 0.1,
  once = true,
}) {
  const animationVariants = {
    'fade-up': fadeInUp,
    fade: fadeIn,
    scale: scaleIn,
  };

  const selectedVariant = animationVariants[variant] || fadeInUp;

  return (
    <motion.div
      variants={selectedVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}
