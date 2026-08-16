import React from 'react';
import PageTransition from '../components/common/PageTransition';
import ProductsSection from '../sections/ProductsSection';
import SectionHeading from '../components/ui/SectionHeading';
import ScrollReveal from '../components/ui/ScrollReveal';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function ProductsPage() {
  return (
    <PageTransition>
      {/* Intro Header */}
      <section className="pt-16 pb-8 relative overflow-hidden">
        <div className="section-container text-center">
          <SectionHeading
            badgeText="Products"
            title="Premium Chemical Catalog"
            subtitle="Sourcing pure chemical compounds, solvents, cosmetic raw materials, and APIs compliant with REACH/GMP guidelines."
            glowLine={false}
          />
        </div>
      </section>

      {/* Main Filtered Product Section */}
      <ProductsSection />

      {/* Sourcing request CTA under catalog */}
      <section className="section bg-secondary/30 relative overflow-hidden border-t border-white/5">
        <div className="section-container max-w-4xl text-center">
          <ScrollReveal variant="scale" delay={0.1}>
            <Card variant="glow" className="flex flex-col items-center gap-6 p-8 md:p-12">
              <span className="text-[10px] text-primary uppercase font-bold tracking-widest">Custom Orders</span>
              <h3 className="text-3xl font-display font-black text-white">
                Can't find a specific chemical formulation?
              </h3>
              <p className="text-white/60 text-sm max-w-xl leading-relaxed">
                Our global sourcing team specializes in procuring custom specifications, specialized purity compounds, and bulk containers matching client specifications directly from certified facilities.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button variant="primary" size="md" href="/contact?type=custom">
                  Submit Sourcing Request
                </Button>
                <Button variant="outline" size="md" href="/contact">
                  Talk to Chemistry Expert
                </Button>
              </div>
            </Card>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
