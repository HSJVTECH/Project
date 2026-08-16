import React from 'react';
import { FaLeaf } from 'react-icons/fa';
import {
  FiUploadCloud,
  FiShield,
  FiRefreshCw,
} from 'react-icons/fi';
import { SUSTAINABILITY_INITIATIVES } from '../utils/constants';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import ScrollReveal from '../components/ui/ScrollReveal';

export default function SustainabilitySection() {
  const getIcon = (id) => {
    switch (id) {
      case 'green-sourcing':
        return <FaLeaf className="w-6 h-6 text-emerald-400" />;
      case 'carbon-footprint':
        return <FiUploadCloud className="w-6 h-6 text-sky-400" />;
      case 'safe-handling':
        return <FiShield className="w-6 h-6 text-primary" />;
      default:
        return <FiRefreshCw className="w-6 h-6 text-violet-400" />;
    }
  };

  return (
    <section className="section bg-secondary/30 relative overflow-hidden" id="sustainability">
      {/* Background decoration orbs */}
      <div className="glow-orb glow-orb-primary w-96 h-96 top-1/2 -right-48 opacity-15" />

      <div className="section-container">
        
        {/* HEADING */}
        <SectionHeading
          badgeText="Ecology"
          title="Eco-responsible Chemistry"
          subtitle="Acticos commits to global trade standards, prioritizes carbon reductions, and promotes green logistics."
        />

        {/* INITIATIVES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SUSTAINABILITY_INITIATIVES.map((item, index) => (
            <ScrollReveal
              key={item.id}
              variant="fade-up"
              delay={index * 0.1}
              className="h-full"
            >
              <Card variant="glow" padding className="h-full flex flex-col justify-between relative overflow-hidden">
                <div>
                  {/* Top Row with Metric & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 shadow-glow-sm">
                      {getIcon(item.id)}
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-display font-black text-white">
                        {item.metric}
                      </span>
                      <p className="text-[9px] text-white/50 uppercase tracking-widest mt-0.5">
                        {item.metricLabel}
                      </p>
                    </div>
                  </div>

                  {/* Title & Info */}
                  <h3 className="text-xl font-display font-bold text-white mb-3">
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
