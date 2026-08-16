import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus, HiMinus } from 'react-icons/hi';
import { FAQ_DATA } from '../utils/constants';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import ScrollReveal from '../components/ui/ScrollReveal';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section bg-secondary/10 relative overflow-hidden" id="faq">
      <div className="section-container max-w-4xl">
        
        {/* HEADING */}
        <SectionHeading
          badgeText="Questions"
          title="Frequently Answered"
          subtitle="Explore details regarding export markets, quality standards, and sourcing logistics."
        />

        {/* ACCORDION ITEMS CONTAINER */}
        <div className="flex flex-col gap-4">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal
                key={faq.id}
                variant="fade-up"
                delay={index * 0.05}
              >
                <Card
                  variant="glass"
                  hoverable={false}
                  padding={false}
                  className="overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between text-left p-6 md:p-8 cursor-none focus:outline-none"
                  >
                    <span className="font-display font-bold text-base md:text-lg text-white">
                      {faq.question}
                    </span>
                    <span className="text-primary flex-shrink-0 ml-4 p-2 rounded-lg bg-white/5 border border-white/5 shadow-glow-sm">
                      {isOpen ? <HiMinus size={18} /> : <HiPlus size={18} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 md:px-8 pb-8 pt-0 border-t border-white/5 mt-[-1px]">
                          <p className="text-white/60 text-sm leading-relaxed pt-6">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
