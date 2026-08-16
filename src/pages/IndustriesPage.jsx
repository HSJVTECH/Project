import React from 'react';
import PageTransition from '../components/common/PageTransition';
import IndustriesSection from '../sections/IndustriesSection';
import SectionHeading from '../components/ui/SectionHeading';
import ScrollReveal from '../components/ui/ScrollReveal';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { INDUSTRIES } from '../utils/constants';

export default function IndustriesPage() {
  return (
    <PageTransition>
      {/* Intro Header */}
      <section className="pt-16 pb-8 relative overflow-hidden">
        <div className="section-container text-center">
          <SectionHeading
            badgeText="Sectors"
            title="Sectors We Support"
            subtitle="Explore how Acticos aligns chemical processing grades, traceability, and documents with sector compliance guidelines."
            glowLine={false}
          />
        </div>
      </section>

      {/* Main Tabbed Interactive Sectors Catalog */}
      <IndustriesSection />

      {/* Detailed Sourcing Guidelines */}
      <section className="section bg-secondary/10 relative overflow-hidden border-t border-white/5">
        <div className="section-container">
          
          <SectionHeading
            badgeText="Traceability"
            title="Sector Compliance & Regulatory Standards"
            subtitle="How we manage document tracing, GMP guidelines, safety logs, and global distribution certificates."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal variant="fade-up" delay={0.1}>
              <Card variant="glass">
                <Badge variant="primary" size="xs" className="mb-4">Pharmaceuticals & Foods</Badge>
                <h4 className="text-xl font-display font-bold text-white mb-3">
                  Purity Traceability & Audited Sites
                </h4>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  For pharmaceutical raw materials and food-grade additives, Acticos enforces strict batch traceability logs, maintains GMP certifications, and delivers full Certificates of Analysis (CoAs) from audited production facilities.
                </p>
                <ul className="flex flex-col gap-2 text-xs text-white/50">
                  <li className="flex items-center gap-2">✓ FSSAI and FDA compliant sourcing</li>
                  <li className="flex items-center gap-2">✓ Full documentation logs (CoA, MSDS, Kosher, Halal)</li>
                </ul>
              </Card>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={0.2}>
              <Card variant="glass">
                <Badge variant="accent" size="xs" className="mb-4">Industrials & Agro</Badge>
                <h4 className="text-xl font-display font-bold text-white mb-3">
                  Hazardous Material Handling & Logistics
                </h4>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  Industrial and agrochemical raw materials require specialized logistics. We enforce strict compliance protocols, provide UN-certified drum/tank packaging, and coordinate transport with certified logistics firms.
                </p>
                <ul className="flex flex-col gap-2 text-xs text-white/50">
                  <li className="flex items-center gap-2">✓ UN-certified hazardous packaging (drums, IBCs)</li>
                  <li className="flex items-center gap-2">✓ REACH regulations and trade policy compliance</li>
                </ul>
              </Card>
            </ScrollReveal>
          </div>

        </div>
      </section>
    </PageTransition>
  );
}
