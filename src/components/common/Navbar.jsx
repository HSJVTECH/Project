import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { NAV_LINKS, COMPANY } from '../../utils/constants';
import { cn } from '../../utils/helpers';
import Button from '../ui/Button';
import MagneticButton from '../ui/MagneticButton';
import useScrollProgress from '../../hooks/useScrollProgress';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isScrolled } = useScrollProgress(30);

  // Close mobile menu on path changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
        isScrolled
          ? 'bg-background/80 backdrop-blur-md border-white/5 py-4 shadow-navbar'
          : 'bg-transparent py-6'
      )}
    >
      <div className="section-container flex items-center justify-between">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 relative z-50">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 group cursor-none"
          >
            {/* 3D-like Futuristic Atom/Chemical Logo Icon */}
            <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-accent overflow-hidden shadow-glow-sm">
              <span className="font-display font-black text-background text-lg">A</span>
              {/* Outer logo orbital rings */}
              <div className="absolute inset-0 border border-white/20 rounded-lg animate-spin-slow group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-tight text-white group-hover:text-primary transition-colors">
                ACTICOS
              </span>
              <span className="text-[7px] text-white/50 tracking-superwide uppercase">
                PRIVATE LIMITED
              </span>
            </div>
          </motion.div>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <li key={link.path} className="relative py-2">
                  <Link
                    to={link.path}
                    className={cn(
                      'text-sm font-medium tracking-wide uppercase transition-colors hover:text-primary cursor-none',
                      isActive ? 'text-primary font-semibold' : 'text-white/70'
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent shadow-glow-sm"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <span className="h-5 w-px bg-white/10" />

          {/* Sourcing/Contact Action */}
          <MagneticButton>
            <Button variant="primary" size="sm" href="/contact">
              Get Quotes
            </Button>
          </MagneticButton>
        </div>

        {/* HAMBURGER TOGGLE */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden relative z-50 p-2 text-white hover:text-primary transition-colors focus:outline-none cursor-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
        </button>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-secondary flex flex-col pt-24 px-6 pb-8 md:hidden"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 dot-grid opacity-10 pointer-events-none" />

            <ul className="flex flex-col gap-6 mb-8 relative z-10">
              {NAV_LINKS.map((link, i) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className={cn(
                        'text-2xl font-display font-bold tracking-wide uppercase flex items-center justify-between py-2 border-b border-white/5',
                        isActive ? 'text-primary' : 'text-white/80'
                      )}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs text-white/30">0{i + 1}</span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-auto flex flex-col gap-4 relative z-10">
              <Button variant="primary" size="lg" href="/contact" fullWidth>
                Contact Us
              </Button>
              <div className="flex flex-col items-center gap-1 mt-4 text-center">
                <span className="text-xs text-white/40">Email Support</span>
                <a href={`mailto:${COMPANY.email}`} className="text-sm font-semibold text-white hover:text-primary">
                  {COMPANY.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
