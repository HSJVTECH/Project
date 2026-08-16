import React from 'react';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { COMPANY } from '../utils/constants';
import Button from '../components/ui/Button';
import MagneticButton from '../components/ui/MagneticButton';
import MoleculeScene from '../three/MoleculeScene';
import {
  heroTitleVariant,
  heroSubtitleVariant,
  heroButtonsVariant,
  fadeInUp,
} from '../animations/variants';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[90vh] md:min-h-screen flex items-center overflow-hidden py-12 md:py-20">
      {/* Background gradients specific to hero */}
      <div className="absolute inset-0 hero-bg z-0 pointer-events-none" />

      {/* Floating abstract decorative glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* LEFT COLUMN: Premium Copywriting */}
        <div className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1">
          {/* Tagline Badge */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="chip mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Global Chemical Trading Leader
          </motion.div>

          {/* Heading with reveal motion */}
          <motion.h1
            variants={heroTitleVariant}
            initial="hidden"
            animate="visible"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-white leading-tight-hero tracking-tight text-balance mb-6"
          >
            Engineering the <br />
            <span className="gradient-text">Future</span> of Chemical <br />
            Distribution.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={heroSubtitleVariant}
            initial="hidden"
            animate="visible"
            className="text-lg md:text-xl text-white/70 font-normal leading-relaxed max-w-xl text-balance mb-8"
          >
            Delivering quality chemicals across Pharmaceutical, Cosmetic, Industrial, Agro, and Specialty Industries Worldwide.
          </motion.p>

          {/* Trust Indicators */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center gap-6 mb-8"
          >
            {[
              { label: 'GMP Certified', dot: 'bg-emerald-400' },
              { label: 'ISO 9001', dot: 'bg-primary' },
              { label: 'REACH Compliant', dot: 'bg-accent' },
            ].map((badge) => (
              <div key={badge.label} className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${badge.dot} animate-pulse`} />
                <span className="text-xs font-semibold text-white/60 uppercase tracking-widest">{badge.label}</span>
              </div>
            ))}
          </motion.div>

          {/* Buttons with Magnetic alignment */}
          <motion.div
            variants={heroButtonsVariant}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <MagneticButton>
              <Button
                variant="primary"
                size="lg"
                href="/products"
                iconRight={<HiArrowRight className="group-hover:translate-x-1 transition-transform" />}
                className="group"
              >
                Explore Products
              </Button>
            </MagneticButton>

            <MagneticButton>
              <Button variant="outline" size="lg" href="/contact">
                Contact Us
              </Button>
            </MagneticButton>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: 3D Molecule Experience */}
        <div className="lg:col-span-5 relative w-full h-[350px] sm:h-[450px] lg:h-[600px] order-1 lg:order-2 flex items-center justify-center">
          {/* Three.js Molecule Scene */}
          <div className="absolute inset-0 z-10">
            <MoleculeScene />
          </div>

          {/* Floating statistics overlays in hero */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, type: 'spring', damping: 20 }}
            className="absolute top-4 right-4 z-20 glass-card px-4 py-3 rounded-xl backdrop-blur-md hidden sm:block border-primary/20 pointer-events-none hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-2xs text-white/50 uppercase tracking-widest font-semibold">Supply chain</span>
            </div>
            <p className="text-sm font-bold text-white mt-1">99% Delivery Rate</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: 'spring', damping: 20 }}
            className="absolute bottom-12 left-4 z-20 glass-card px-4 py-3 rounded-xl backdrop-blur-md hidden sm:block border-accent/20 pointer-events-none hover:border-accent/40 transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-2xs text-white/50 uppercase tracking-widest font-semibold">Regulatory</span>
            </div>
            <p className="text-sm font-bold text-white mt-1">GMP & ISO Compliant</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, type: 'spring', damping: 20 }}
            className="absolute top-1/2 -right-2 z-20 glass-card px-4 py-3 rounded-xl backdrop-blur-md hidden lg:block border-white/10 pointer-events-none"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-2xs text-white/50 uppercase tracking-widest font-semibold">Global Reach</span>
            </div>
            <p className="text-sm font-bold text-white mt-1">20+ Countries</p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
