import React from 'react';
import PageTransition from '../components/common/PageTransition';
import AboutSection from '../sections/AboutSection';
import StatisticsSection from '../sections/StatisticsSection';
import WhyChooseUsSection from '../sections/WhyChooseUsSection';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import ScrollReveal from '../components/ui/ScrollReveal';
import { TIMELINE } from '../utils/constants';

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Intro Header */}
      <section className="pt-16 pb-8 relative overflow-hidden">
        <div className="section-container text-center">
          <SectionHeading
            badgeText="About Acticos"
            title="Sourcing Chemicals, Securing Future Value"
            subtitle="Providing premium trading distribution networks with full certification standards."
            glowLine={false}
          />
        </div>
      </section>

      {/* Main Core About Profile */}
      <AboutSection />

      {/* Corporate Milestones Timeline */}
      <section className="section bg-secondary/10 relative overflow-hidden border-t border-white/5" id="timeline">
        <div className="section-container">
          
          <SectionHeading
            badgeText="Milestones"
            title="Our Sourcing Journey"
            subtitle="The trajectory of Acticos from local trader to worldwide chemical distribution partner."
          />

          {/* TIMELINE ACCORDION ROWS */}
          <div className="max-w-3xl mx-auto flex flex-col gap-6 relative">
            
            {/* Timeline Vertical line indicator */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-transparent transform sm:-translate-x-1/2" />

            {TIMELINE.map((time, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <ScrollReveal
                  key={time.year}
                  variant="fade-up"
                  delay={idx * 0.05}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center justify-between w-full ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Outer circle dot */}
                  <div className="absolute left-[9px] sm:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background transform sm:-translate-x-1/2 z-10 animate-pulse shadow-glow-sm" />

                  {/* Left spacing column */}
                  <div className="hidden sm:block w-5/12" />

                  {/* Right interactive card */}
                  <div className="w-full sm:w-5/12 pl-12 sm:pl-0">
                    <Card variant="glass" tilt className="relative">
                      <span className="text-xl font-display font-black text-primary">
                        {time.year}
                      </span>
                      <h4 className="text-base font-bold text-white mt-1 mb-2">
                        {time.title}
                      </h4>
                      <p className="text-white/60 text-xs leading-relaxed">
                        {time.description}
                      </p>
                    </Card>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* Operating Stats */}
      <StatisticsSection />

      {/* Client Strengths */}
      <WhyChooseUsSection />
    </PageTransition>
  );
}
