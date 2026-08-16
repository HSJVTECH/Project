import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '../../utils/helpers';

/**
 * Card — Glassmorphism card with optional 3D tilt and hover glow.
 */
export default function Card({
  children,
  className = '',
  variant = 'glass', // 'glass' | 'glow' | 'solid' | 'border'
  hoverable = true,
  tilt = false,
  glowColor = '#00D4FF',
  padding = true,
  onClick,
  ...rest
}) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3D tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    damping: 20,
    stiffness: 300,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    damping: 20,
    stiffness: 300,
  });

  const handleMouseMove = (e) => {
    if (!tilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    if (!tilt) return;
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const variantClasses = {
    glass: `
      bg-white/[0.04] backdrop-blur-xl
      border border-white/[0.08]
      shadow-[0_4px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.06)]
    `,
    glow: `
      bg-secondary/80 backdrop-blur-2xl
      border border-primary/15
      shadow-[0_0_0_1px_rgba(0,212,255,0.05),0_4px_24px_rgba(0,0,0,0.4)]
    `,
    solid: `
      bg-secondary
      border border-white/[0.05]
      shadow-[0_4px_24px_rgba(0,0,0,0.4)]
    `,
    border: `
      bg-transparent
      border border-white/10
    `,
    dark: `
      bg-[rgba(5,8,22,0.9)] backdrop-blur-xl
      border border-white/[0.06]
      shadow-[0_8px_32px_rgba(0,0,0,0.5)]
    `,
  };

  const hoverClasses = hoverable
    ? `
      hover:border-primary/30
      hover:shadow-[0_8px_48px_rgba(0,212,255,0.15),0_4px_24px_rgba(0,0,0,0.4)]
      transition-all duration-400
      cursor-pointer
    `
    : 'transition-all duration-300';

  const paddingClass = padding ? 'p-6 md:p-8' : '';

  return (
    <motion.div
      ref={cardRef}
      className={cn(
        'rounded-2xl relative overflow-hidden',
        variantClasses[variant] || variantClasses.glass,
        hoverClasses,
        paddingClass,
        className
      )}
      style={
        tilt
          ? {
              rotateX: rotateX,
              rotateY: rotateY,
              transformStyle: 'preserve-3d',
              perspective: 1000,
            }
          : {}
      }
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileHover={
        hoverable
          ? {
              y: -4,
              transition: { type: 'spring', damping: 20, stiffness: 300 },
            }
          : {}
      }
      whileTap={onClick ? { scale: 0.99 } : {}}
      {...rest}
    >
      {/* Gradient shine overlay on hover */}
      {hoverable && (
        <motion.div
          className="absolute inset-0 pointer-events-none rounded-2xl"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${glowColor}14, transparent 70%)`,
          }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Top edge highlight */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent, ${glowColor}30, transparent)`,
          opacity: isHovered ? 1 : 0.5,
          transition: 'opacity 0.3s',
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
