import React from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { TESTIMONIALS } from '../utils/constants';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import ScrollReveal from '../components/ui/ScrollReveal';

export default function TestimonialsSection() {
  return (
    <section className="section bg-secondary/10 relative overflow-hidden" id="testimonials">
      <div className="section-container">
        
        {/* HEADING */}
        <SectionHeading
          badgeText="Partnerships"
          title="Industry Endorsements"
          subtitle="Discover comments from operations, supply chain, and procurement leads globally."
        />

        {/* TESTIMONIALS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, index) => (
            <ScrollReveal
              key={test.id}
              variant="fade-up"
              delay={index * 0.08}
              className="h-full"
            >
              <Card variant="glass" tilt className="h-full flex flex-col justify-between">
                <div>
                  {/* Rating Stars & Quote Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: test.rating || 5 }).map((_, i) => (
                        <FaStar key={i} className="text-amber-400 w-3.5 h-3.5" />
                      ))}
                    </div>
                    <FaQuoteLeft className="text-white/10 w-8 h-8" />
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-white/70 text-sm leading-relaxed italic mb-8">
                    "{test.content}"
                  </p>
                </div>

                {/* Buyer / User Details */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-auto">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-display font-black text-background text-sm"
                    style={{ backgroundColor: test.avatarColor || '#00D4FF' }}
                  >
                    {test.avatar}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-white">{test.name}</span>
                    <span className="text-[10px] text-white/50 uppercase tracking-wider mt-0.5">
                      {test.role}, {test.company}
                    </span>
                  </div>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
