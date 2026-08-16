import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import BackgroundStars from '../three/BackgroundStars';
import ParticleField from '../three/ParticleField';

/**
 * MainLayout - Combines Navbar, Footer, 3D Backgrounds, and page slot wrappers
 */
export default function MainLayout({ children }) {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden selection:bg-primary/20 select-none">
      {/* Fixed 3D background components */}
      <BackgroundStars />
      <ParticleField count={100} density="normal" className="fixed z-0" />

      {/* Grid line layer */}
      <div className="fixed inset-0 grid-lines-bg opacity-10 pointer-events-none z-0" />

      {/* Global scan line visual filter */}
      <div className="fixed inset-0 scan-line-overlay pointer-events-none z-50 opacity-[0.02]" />

      {/* Main Navigation */}
      <Navbar />

      {/* Core Page Content */}
      <main className="relative w-full z-10 pt-20 md:pt-24 min-h-[calc(100vh-100px)]">
        {children}
      </main>

      {/* Footer Directory */}
      <Footer />
    </div>
  );
}
