import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineLightBulb, HiOutlineShieldCheck, HiOutlineScale, HiOutlineGlobe } from 'react-icons/hi';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import ScrollReveal from '../components/ui/ScrollReveal';
import { staggerContainer, staggerItem } from '../animations/variants';

export default function AboutSection() {
  const values = [
    {
      icon: <HiOutlineShieldCheck className="text-primary w-6 h-6" />,
      title: 'Uncompromised Quality',
      description: 'Every chemical batch is systematically tested to meet stringent pharmaceutical and industrial certifications.',
    },
    {
      icon: <HiOutlineLightBulb className="text-accent w-6 h-6" />,
      title: 'Constant Innovation',
      description: 'Constantly sourcing eco-friendly alternatives and optimizing supply logistics using predictive frameworks.',
    },
    {
      icon: <HiOutlineScale className="text-indigo-400 w-6 h-6" />,
      title: 'Absolute Transparency',
      description: 'Building deep client confidence with transparent chemical trace documents, CoAs, and safety data sheet records.',
    },
    {
      icon: <HiOutlineGlobe className="text-emerald-400 w-6 h-6" />,
      title: 'Global supply net',
      description: 'Direct distribution corridors spanning 20+ countries ensuring seamless raw material availability.',
    },
  ];

  return (
    <section className="section bg-secondary/30 relative overflow-hidden" id="about">
      {/* Background radial glow */}
      <div className="glow-orb glow-orb-primary w-96 h-96 top-1/2 -left-48 opacity-25" />

      <div className="section-container">
        
        {/* HEADING */}
        <SectionHeading
          badgeText="Corporate Profile"
          title="Architecting Trusted Chemical Corridors"
          subtitle="Acticos Private Limited distributes high-purity chemical compounds, raw materials, and specialty ingredients globally."
        />

        {/* MISSION & VISION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <ScrollReveal variant="fade-up" delay={0.1}>
            <Card variant="glow" className="h-full">
              <span className="text-[10px] text-primary uppercase font-bold tracking-widest">Our Mission</span>
              <h3 className="text-2xl font-display font-bold text-white mt-2 mb-4">
                Reliable Chemical Supply Chains
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                To streamline global raw material procurement by providing certified, compliant chemical products coupled with optimized logistics setups, minimizing supply constraints for industries.
              </p>
            </Card>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={0.2}>
            <Card variant="glow" className="h-full">
              <span className="text-[10px] text-accent uppercase font-bold tracking-widest">Our Vision</span>
              <h3 className="text-2xl font-display font-bold text-white mt-2 mb-4">
                Sustainable Trade Distribution
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                To stand as the most trusted distribution agent globally, promoting sustainable chemical trade policies, expanding custom processing capabilities, and pioneering digital sourcing integrations.
              </p>
            </Card>
          </ScrollReveal>
        </div>

        {/* CORE VALUES */}
        <h4 className="font-display font-black text-xs text-white uppercase tracking-widest text-center mb-8">
          Core Operating Pillars
        </h4>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((val, idx) => (
            <motion.div key={idx} variants={staggerItem}>
              <Card variant="glass" tilt className="h-full flex flex-col items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 shadow-glow-sm">
                  {val.icon}
                </div>
                <h5 className="font-display font-bold text-lg text-white mt-2">
                  {val.title}
                </h5>
                <p className="text-white/50 text-xs leading-relaxed">
                  {val.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
