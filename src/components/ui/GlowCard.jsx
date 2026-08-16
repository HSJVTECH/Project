import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { cn } from '../../utils/helpers';

/**
 * GlowCard - Premium card component with dynamic mouse-following glow highlight.
 */
export default function GlowCard({
  children,
  className = '',
  glowColor = 'rgba(0, 212, 255, 0.15)',
  glowSize = 350,
  borderColor = 'rgba(0, 212, 255, 0.25)',
  ...rest
}) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove({ clientX, clientY }) {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  // Create radial gradient string template
  const background = useMotionTemplate`
    radial-gradient(
      ${glowSize}px circle at ${mouseX}px ${mouseY}px,
      ${glowColor},
      transparent 80%
    )
  `;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'group relative rounded-2xl bg-secondary/80 border border-white/5 overflow-hidden transition-all duration-300 shadow-card hover:shadow-card-hover',
        className
      )}
      {...rest}
    >
      {/* Background radial glow following cursor */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background }}
      />

      {/* Border glow following cursor */}
      <motion.div
        className="absolute -inset-px rounded-2xl pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              ${glowSize * 0.5}px circle at ${mouseX}px ${mouseY}px,
              ${borderColor},
              transparent 70%
            )
          `,
          border: '1px solid transparent',
          WebkitMaskImage: 'linear-gradient(#fff, #fff) content-box, linear-gradient(#fff, #fff)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Internal Content */}
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
}
