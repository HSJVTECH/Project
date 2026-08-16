import React from 'react';
import PageTransition from '../components/common/PageTransition';
import ContactSection from '../sections/ContactSection';
import SectionHeading from '../components/ui/SectionHeading';

export default function ContactPage() {
  return (
    <PageTransition>
      {/* Intro Header */}
      <section className="pt-16 pb-8 relative overflow-hidden">
        <div className="section-container text-center">
          <SectionHeading
            badgeText="Contact Us"
            title="Connect with Sourcing Experts"
            subtitle="Explore logistics operations, request sample batches, or request instant quotes from trade coordinators."
            glowLine={false}
          />
        </div>
      </section>

      {/* Main Interactive Inquiry Form & Map */}
      <ContactSection />
    </PageTransition>
  );
}
