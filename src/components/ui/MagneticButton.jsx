import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn, isTouchDevice } from '../../utils/helpers';

/**
 * MagneticButton - Captures mouse magnetism and pulls the element toward the cursor with spring physics.
 */
export default function MagneticButton({
  children,
  className = '',
  range = 45, // distance of attraction
  actionRange = 0.35, // displacement strength
  ...rest
}) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  // Motion values for magnetic displacement
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring physics configs
  const springConfig = { damping: 15, stiffness: 150, mass: 0.6 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (isTouchDevice() || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Distance from mouse to center
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const distance = Math.hypot(distanceX, distanceY);

    if (distance < range) {
      setHovered(true);
      // Pull button towards cursor
      x.set(distanceX * actionRange);
      y.set(distanceY * actionRange);
    } else {
      handleMouseLeave();
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: springX,
        y: springY,
      }}
      className={cn('inline-block', className)}
      {...rest}
    >
      {/* Visual Child wrapper with scale/rotation effects on hover */}
      <motion.div
        animate={{
          scale: hovered ? 1.05 : 1,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 10 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
