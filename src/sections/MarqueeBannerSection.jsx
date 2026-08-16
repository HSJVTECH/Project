import React from 'react';
import { motion } from 'framer-motion';
import ParallaxText from '../components/ui/ParallaxText';

const TICKER_ITEMS = [
  'Industrial Chemicals',
  '✦',
  'Pharmaceutical APIs',
  '✦',
  'Cosmetic Ingredients',
  '✦',
  'Agro Chemicals',
  '✦',
  'Specialty Solvents',
  '✦',
  'Food Ingredients',
  '✦',
  'Laboratory Reagents',
  '✦',
  'Performance Chemicals',
  '✦',
];

const TICKER_ITEMS_2 = [
  'GMP Certified',
  '◈',
  'ISO 9001',
  '◈',
  'REACH Compliant',
  '◈',
  'FDA Approved',
  '◈',
  'FSSAI Standards',
  '◈',
  'UN Certified Packaging',
  '◈',
  'CoA & MSDS Supplied',
  '◈',
  'Halal & Kosher Available',
  '◈',
];

export default function MarqueeBannerSection() {
  const ticker = TICKER_ITEMS.join('  ');
  const ticker2 = TICKER_ITEMS_2.join('  ');

  return (
    <section className="py-10 relative overflow-hidden border-y border-white/5">
      {/* Primary marquee — Products */}
      <div className="mb-4 opacity-40 hover:opacity-60 transition-opacity">
        <ParallaxText baseVelocity={22} className="text-white/80 text-4xl md:text-5xl">
          {ticker}
        </ParallaxText>
      </div>

      {/* Secondary marquee — Certifications (reversed direction) */}
      <div className="opacity-25 hover:opacity-50 transition-opacity">
        <ParallaxText baseVelocity={-18} className="text-primary text-3xl md:text-4xl">
          {ticker2}
        </ParallaxText>
      </div>
    </section>
  );
}
