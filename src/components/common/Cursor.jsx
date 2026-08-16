import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { isTouchDevice } from '../../utils/helpers';

/**
 * Cursor - Customizable fluid custom cursor mapping pointer coordinates with physics.
 */
export default function Cursor() {
  const [cursorType, setCursorType] = useState('default');
  const [visible, setVisible] = useState(false);

  // Motion positions
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Springs for soft fluid follow (outer ring)
  const springConfig = { damping: 30, stiffness: 350, mass: 0.6 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (isTouchDevice()) return;

    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    // Hover triggers
    const addHoverListeners = () => {
      const links = document.querySelectorAll(
        'a, button, [role="button"], input[type="submit"], select, input, textarea'
      );
      links.forEach((link) => {
        link.addEventListener('mouseenter', () => setCursorType('hover'));
        link.addEventListener('mouseleave', () => setCursorType('default'));
      });
    };

    // Listeners
    window.addEventListener('mousemove', moveMouse, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    
    // Add hover listeners immediately and observe mutations to handle dynamic DOM elements
    addHoverListeners();
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', moveMouse);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      observer.disconnect();
    };
  }, [mouseX, mouseY, visible]);

  if (isTouchDevice()) return null;

  return (
    <>
      {/* 1. INSTANT INNER DOT */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-100 mix-blend-screen shadow-glow-sm"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        animate={{
          scale: cursorType === 'hover' ? 1.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      />

      {/* 2. SMOOTH LAGGING OUTER RING */}
      <motion.div
        className="fixed top-0 left-0 border border-primary/45 rounded-full pointer-events-none z-100 mix-blend-screen"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        animate={{
          width: cursorType === 'hover' ? 56 : 28,
          height: cursorType === 'hover' ? 56 : 28,
          borderColor: cursorType === 'hover' ? '#38BDF8' : '#00D4FF',
          backgroundColor: cursorType === 'hover' ? 'rgba(0, 212, 255, 0.08)' : 'rgba(0, 0, 0, 0)',
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      />
    </>
  );
}
