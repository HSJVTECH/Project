import React from 'react';
import PageTransition from '../components/common/PageTransition';
import ServicesSection from '../sections/ServicesSection';
import SectionHeading from '../components/ui/SectionHeading';
import ScrollReveal from '../components/ui/ScrollReveal';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { SERVICES } from '../utils/constants';

export default function ServicesPage() {
  return (
    <PageTransition>
      {/* Intro Header */}
      <section className="pt-16 pb-8 relative overflow-hidden">
        <div className="section-container text-center">
          <SectionHeading
            badgeText="Services"
            title="Global Sourcing & Processing Solutions"
            subtitle="Explore our logistics corridors, custom raw material processing capabilities, and regulatory compliance support services."
            glowLine={false}
          />
        </div>
      </section>

      {/* Main Services Grid */}
      <ServicesSection />

      {/* Process Walkthrough */}
      <section className="section bg-secondary/10 relative overflow-hidden border-t border-white/5">
        <div className="section-container">
          
          <SectionHeading
            badgeText="Workflow"
            title="Our Sourcing Process"
            subtitle="The systematic framework Acticos implements to secure client supply pipelines."
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Specification Review', desc: 'Our chemists audit raw material specs, particle configurations, and packaging guidelines.' },
              { step: '02', title: 'Supplier Auditing', desc: 'We source from vetted, certified facilities holding REACH, ISO, and GMP approvals.' },
              { step: '03', title: 'Quality Controls', desc: 'Every batch is verified against test criteria, issuing CoAs and MSDS files prior to dispatch.' },
              { step: '04', title: 'Secure Transport', desc: 'We coordinate freight paths, customs clearing logs, and deliver to client manufacturing sites.' },
            ].map((proc, index) => (
              <ScrollReveal
                key={proc.step}
                variant="fade-up"
                delay={index * 0.08}
              >
                <Card variant="glass" className="h-full flex flex-col items-start gap-4">
                  <span className="text-3xl font-display font-black text-primary/30">
                    {proc.step}
                  </span>
                  <h4 className="text-base font-bold text-white mt-1">
                    {proc.title}
                  </h4>
                  <p className="text-white/50 text-xs leading-relaxed">
                    {proc.desc}
                  </p>
                </Card>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>
    </PageTransition>
  );
}
