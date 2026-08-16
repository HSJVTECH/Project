import React from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlineShieldCheck,
  HiOutlineGlobe,
  HiOutlineTruck,
  HiOutlineSupport,
  HiOutlineCurrencyDollar,
  HiOutlineLink,
} from 'react-icons/hi';
import { WHY_CHOOSE_US } from '../utils/constants';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import ScrollReveal from '../components/ui/ScrollReveal';

export default function WhyChooseUsSection() {
  const getIcon = (id) => {
    switch (id) {
      case '01':
        return <HiOutlineLink className="w-6 h-6 text-primary" />;
      case '02':
        return <HiOutlineGlobe className="w-6 h-6 text-accent" />;
      case '03':
        return <HiOutlineShieldCheck className="w-6 h-6 text-indigo-400" />;
      case '04':
        return <HiOutlineSupport className="w-6 h-6 text-emerald-400" />;
      case '05':
        return <HiOutlineTruck className="w-6 h-6 text-amber-400" />;
      default:
        return <HiOutlineCurrencyDollar className="w-6 h-6 text-pink-400" />;
    }
  };

  return (
    <section className="section relative overflow-hidden" id="why-choose-us">
      {/* Background decoration orbs */}
      <div className="glow-orb glow-orb-accent w-96 h-96 -bottom-48 -left-24 opacity-15" />

      <div className="section-container">
        
        {/* HEADING */}
        <SectionHeading
          badgeText="Advantages"
          title="Reliability in Sourcing & Operations"
          subtitle="How Acticos secures distribution channels, optimizes procurement costs, and supports client regulations."
        />

        {/* METRICS TIMELINE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, index) => (
            <ScrollReveal
              key={item.id}
              variant="fade-up"
              delay={index * 0.08}
              className="h-full"
            >
              <Card variant="glass" tilt className="h-full flex flex-col justify-between">
                <div>
                  {/* Top Header Row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 shadow-glow-sm">
                      {getIcon(item.id)}
                    </div>
                    <span className="text-xl font-display font-black text-white/20 select-none">
                      {item.id}
                    </span>
                  </div>

                  {/* Title & Detail */}
                  <h3 className="text-lg font-display font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
