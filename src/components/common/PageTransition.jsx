import React from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '../../animations/variants';

/**
 * PageTransition - Page wrapper for fluid route transition animations
 */
export default function PageTransition({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full min-h-screen relative overflow-hidden"
    >
      {/* Dynamic top line reveal overlay on load */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        exit={{ scaleX: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent z-100 origin-left"
      />
      {children}
    </motion.div>
  );
}
