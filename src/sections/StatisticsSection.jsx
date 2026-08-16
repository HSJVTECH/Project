import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineLightBulb, HiOutlineGlobe, HiOutlineUserGroup, HiOutlineEmojiHappy } from 'react-icons/hi';
import { STATISTICS } from '../utils/constants';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import ScrollReveal from '../components/ui/ScrollReveal';

export default function StatisticsSection() {
  // Mapping icons dynamically matching constant keys
  const getIcon = (id) => {
    switch (id) {
      case 'products':
        return <HiOutlineLightBulb className="w-8 h-8 text-primary" />;
      case 'countries':
        return <HiOutlineGlobe className="w-8 h-8 text-accent" />;
      case 'clients':
        return <HiOutlineUserGroup className="w-8 h-8 text-indigo-400" />;
      default:
        return <HiOutlineEmojiHappy className="w-8 h-8 text-emerald-400" />;
    }
  };

  return (
    <section className="relative py-20 bg-secondary/40 border-y border-white/5 overflow-hidden">
      {/* Background orbs */}
      <div className="glow-orb glow-orb-primary w-96 h-96 top-1/2 -left-48 opacity-15" />

      <div className="section-container">
        
        {/* STATS GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {STATISTICS.map((stat, index) => (
            <ScrollReveal
              key={stat.id}
              variant="fade-up"
              delay={index * 0.1}
              className="flex flex-col items-center text-center"
            >
              {/* Stat Icon Wrapper */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 mb-6 shadow-glow-sm">
                {getIcon(stat.id)}
              </div>

              {/* Animated Number Count */}
              <div className="text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight mb-2 text-white">
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  duration={2500}
                />
              </div>

              {/* Stat Label & Info */}
              <h4 className="font-display font-semibold text-sm text-white/90 uppercase tracking-widest mb-1">
                {stat.label}
              </h4>
              <p className="text-xs text-white/50 leading-relaxed">
                {stat.description}
              </p>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
