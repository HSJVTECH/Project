import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from 'framer-motion';
import { cn } from '../../utils/helpers';

/**
 * Inline wrap utility (replaces @motionone/utils dependency)
 * Maps a value cyclically between min and max.
 */
function wrap(min, max, v) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

/**
 * ParallaxText - Interactive infinite marquee text responsive to scrolling speed and direction.
 */
export default function ParallaxText({
  children,
  baseVelocity = 100,
  className = '',
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 1.5], {
    clamp: true,
  });

  // Infinite wrapping between -20% and -45% for seamless loop
  const x = useTransform(baseX, (v) => `${wrap(-45, -20, v)}%`);

  const directionFactor = useRef(1);
  useAnimationFrame((time, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden flex flex-nowrap whitespace-nowrap w-full">
      <motion.div
        className={cn(
          'flex whitespace-nowrap font-display font-black tracking-tighter uppercase select-none',
          className
        )}
        style={{ x }}
      >
        <span className="inline-block mr-12">{children}</span>
        <span className="inline-block mr-12">{children}</span>
        <span className="inline-block mr-12">{children}</span>
        <span className="inline-block mr-12">{children}</span>
      </motion.div>
    </div>
  );
}
