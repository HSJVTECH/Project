import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/common/PageTransition';
import FloatingElement from '../components/ui/FloatingElement';
import Button from '../components/ui/Button';
import MagneticButton from '../components/ui/MagneticButton';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center relative overflow-hidden py-20">
        
        {/* Glow orbs background decoration */}
        <div className="glow-orb glow-orb-primary w-96 h-96 opacity-25" />
        <div className="glow-orb glow-orb-accent w-64 h-64 opacity-15 top-20 right-20" />
        
        <div className="section-container relative z-10 flex flex-col items-center gap-6">
          
          {/* Animated 404 floating text */}
          <FloatingElement yRange={20} duration={4}>
            <span className="font-display font-black text-9xl tracking-tighter gradient-text opacity-95">
              404
            </span>
          </FloatingElement>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="chip mb-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
            Route Not Found
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl md:text-4xl font-display font-black text-white"
          >
            Lost in Chemical Space
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-white/60 text-sm max-w-sm leading-relaxed mb-4"
          >
            The route or chemical specification document you requested cannot be located. It might have been moved or archived.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <Button variant="primary" size="lg" href="/">
                Return to Control Panel
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button variant="outline" size="md" href="/contact">
                Contact Support
              </Button>
            </MagneticButton>
          </motion.div>

        </div>
      </section>
    </PageTransition>
  );
}
