import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';
import Badge from './Badge';
import { headingContainerVariants, headingLineVariant, staggerItem } from '../../animations/variants';

/**
 * SectionHeading - Reusable section title component matching Tesla/Apple premium aesthetics
 */
export default function SectionHeading({
  title,
  subtitle,
  badgeText,
  badgeVariant = 'primary',
  align = 'center', // 'left' | 'center' | 'right'
  className = '',
  glowLine = true,
}) {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  const lineAlignmentClasses = {
    left: 'left-0 origin-left',
    center: 'left-1/2 -translate-x-1/2 origin-center',
    right: 'right-0 origin-right',
  };

  return (
    <motion.div
      variants={headingContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={cn(
        'flex flex-col mb-12 md:mb-16 max-w-3xl mx-auto w-full relative z-10',
        alignmentClasses[align] || alignmentClasses.center,
        align === 'left' ? 'mx-0' : align === 'right' ? 'mr-0' : 'mx-auto',
        className
      )}
    >
      {/* Badge Tag */}
      {badgeText && (
        <motion.div variants={staggerItem} className="mb-4">
          <Badge variant={badgeVariant} dot pulse>
            {badgeText}
          </Badge>
        </motion.div>
      )}

      {/* Main Large Title */}
      <motion.h2
        variants={staggerItem}
        className="text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-tight mb-4 text-balance"
      >
        {title}
      </motion.h2>

      {/* Dynamic Animated Line */}
      {glowLine && (
        <motion.div
          variants={staggerItem}
          className="relative w-24 h-1 my-2 rounded-full bg-gradient-to-r from-primary to-accent overflow-hidden"
        >
          {/* Animated Highlight Shimmer */}
          <motion.div
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 w-1/2 h-full bg-white/40 blur-sm"
          />
        </motion.div>
      )}

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          variants={staggerItem}
          className="text-lg md:text-xl text-white/60 font-normal leading-relaxed text-balance mt-3"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
