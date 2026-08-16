import React from 'react';
import { SERVICES } from '../utils/constants';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import ScrollReveal from '../components/ui/ScrollReveal';

export default function ServicesSection() {
  return (
    <section className="section relative overflow-hidden" id="services">
      {/* Background orbs */}
      <div className="glow-orb glow-orb-primary w-96 h-96 -bottom-48 -right-24 opacity-20" />

      <div className="section-container">
        
        {/* HEADING */}
        <SectionHeading
          badgeText="Capabilities"
          title="End-to-End Solutions"
          subtitle="Delivering chemical logistics, global trading corridors, and processing services."
        />

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <ScrollReveal
              key={service.id}
              variant="fade-up"
              delay={index * 0.1}
              className="h-full"
            >
              <Card variant="glow" tilt className="h-full flex flex-col justify-between">
                <div>
                  {/* Service Index Marker */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-display font-black text-white/10 uppercase">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-display font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Features List */}
                <ul className="flex flex-col gap-2 mt-auto">
                  {service.features?.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-white/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
