import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import WorldMap3D from '../three/WorldMap3D';
import ScrollReveal from '../components/ui/ScrollReveal';

export default function GlobalPresenceSection() {
  return (
    <section className="section bg-secondary/20 relative overflow-hidden" id="global-presence">
      <div className="section-container">
        
        {/* HEADING */}
        <SectionHeading
          badgeText="Supply Network"
          title="Worldwide Logistics Hubs"
          subtitle="Connecting certified manufacturers across key continents with seamless maritime and ground channels."
        />

        {/* MAP CONTAINER */}
        <ScrollReveal variant="scale" delay={0.1} className="w-full">
          <div className="rounded-3xl border border-white/5 bg-secondary/80 backdrop-blur-md p-6 md:p-8 shadow-card relative overflow-hidden">
            
            {/* World Map Component */}
            <WorldMap3D />
            
          </div>
        </ScrollReveal>

        {/* METRICS UNDER MAP */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-center">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
            <span className="text-2xs text-primary uppercase font-bold tracking-widest">Sourcing Hubs</span>
            <p className="text-xl font-bold text-white mt-1">Germany, India, China</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
            <span className="text-2xs text-primary uppercase font-bold tracking-widest">Major Terminals</span>
            <p className="text-xl font-bold text-white mt-1">Rotterdam, Mumbai, Singapore</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
            <span className="text-2xs text-primary uppercase font-bold tracking-widest">Freight Operations</span>
            <p className="text-xl font-bold text-white mt-1">LCL, FCL & Bulk tankers</p>
          </div>
        </div>

      </div>
    </section>
  );
}
