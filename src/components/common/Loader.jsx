import React from 'react';
import { motion } from 'framer-motion';

/**
 * Loader - Immersive futuristic preloading screen
 */
export default function Loader() {
  return (
    <div className="fixed inset-0 z-100 bg-background flex flex-col items-center justify-center overflow-hidden">
      {/* Glow highlight */}
      <div className="glow-orb glow-orb-primary w-96 h-96 opacity-35" />

      {/* Orbit structures */}
      <div className="relative w-28 h-28 flex items-center justify-center">
        {/* Core Atom */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-6 h-6 rounded-full bg-primary shadow-glow-md z-10"
        />

        {/* Orbit Ring 1 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 border border-primary/20 rounded-full"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary shadow-glow-sm" />
        </motion.div>

        {/* Orbit Ring 2 */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 border border-accent/20 rounded-full"
        >
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent shadow-glow-sm" />
        </motion.div>

        {/* Orbit Ring 3 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-4 border border-white/10 rounded-full"
        >
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-glow-sm" />
        </motion.div>
      </div>

      {/* Branding Reveal */}
      <div className="mt-8 flex flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display font-black text-2xl tracking-widest text-white uppercase"
        >
          Acticos
        </motion.h2>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.4 }}
          className="text-[8px] text-white tracking-superwide uppercase mt-1.5"
        >
          Chemical Distribution & Trading
        </motion.span>
      </div>
    </div>
  );
}
