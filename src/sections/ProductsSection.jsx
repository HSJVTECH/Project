import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';
import { PRODUCTS } from '../utils/constants';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ScrollReveal from '../components/ui/ScrollReveal';

export default function ProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Categories list starting with 'All'
  const categories = ['All', ...PRODUCTS.map((p) => p.category)];

  const filteredProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="section bg-secondary/20 relative overflow-hidden" id="products">
      <div className="section-container">
        
        {/* HEADING */}
        <SectionHeading
          badgeText="Catalog"
          title="Premium Chemical Portfolio"
          subtitle="Explore our vast industrial chemical solutions catalog grouped by sector applications."
        />

        {/* HORIZONTAL CATEGORY FILTER TABS */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className="cursor-none focus:outline-none"
              >
                <Badge
                  variant={isSelected ? 'primary' : 'outline'}
                  size="md"
                  className={isSelected ? 'neon-border shadow-glow-sm' : ''}
                >
                  {cat}
                </Badge>
              </button>
            );
          })}
        </div>

        {/* PRODUCTS GRID */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((prod) => (
              <motion.div
                key={prod.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <Card variant="glass" tilt className="h-full flex flex-col justify-between">
                  <div>
                    {/* Header: Category Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] text-primary uppercase font-bold tracking-widest">
                        {prod.category}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-white/60 text-sm mb-6 leading-relaxed">
                      {prod.description}
                    </p>

                    {/* Chemical items sublist */}
                    <ul className="flex flex-col gap-2 mb-6">
                      {prod.items?.slice(0, 4).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-white/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contact/Quote Action link */}
                  <a
                    href={`/contact?product=${prod.id}`}
                    className="inline-flex items-center gap-2 text-xs text-primary font-bold hover:text-accent group uppercase tracking-widest cursor-none transition-colors"
                  >
                    <span>Request Spec Sheet</span>
                    <HiOutlineArrowNarrowRight className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
