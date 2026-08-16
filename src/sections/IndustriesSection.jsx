import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiOutlineOfficeBuilding,
  HiOutlinePencilAlt,
  HiOutlineSparkles,
  HiOutlineShieldCheck,
  HiOutlineDatabase,
  HiOutlineSupport,
} from 'react-icons/hi';
import { INDUSTRIES } from '../utils/constants';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ScrollReveal from '../components/ui/ScrollReveal';

export default function IndustriesSection() {
  const [activeTab, setActiveTab] = useState(INDUSTRIES[0].id);
  const activeIndustry = INDUSTRIES.find((ind) => ind.id === activeTab);

  // Dynamic Icon mapping matching the metadata IDs
  const getIcon = (id) => {
    switch (id) {
      case 'industrial':
        return <HiOutlineOfficeBuilding className="w-8 h-8 text-primary" />;
      case 'pharmaceutical':
        return <HiOutlineShieldCheck className="w-8 h-8 text-accent" />;
      case 'cosmetics':
        return <HiOutlineSparkles className="w-8 h-8 text-indigo-400" />;
      case 'agro':
        return <HiOutlinePencilAlt className="w-8 h-8 text-emerald-400" />;
      case 'food':
        return <HiOutlineSupport className="w-8 h-8 text-amber-400" />;
      default:
        return <HiOutlineDatabase className="w-8 h-8 text-white/70" />;
    }
  };

  return (
    <section className="section relative overflow-hidden" id="industries">
      {/* Background orbs */}
      <div className="glow-orb glow-orb-accent w-96 h-96 top-24 -right-24 opacity-25" />

      <div className="section-container">
        
        {/* HEADING */}
        <SectionHeading
          badgeText="Sectors"
          title="Diversified Industrial Support"
          subtitle="Delivering chemical raw materials compliant with international safety codes for key sectors."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* TAB BUTTONS (Left Side) */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 no-scrollbar w-full">
            {INDUSTRIES.map((ind) => {
              const isSelected = activeTab === ind.id;
              return (
                <button
                  key={ind.id}
                  onClick={() => setActiveTab(ind.id)}
                  className="flex-shrink-0 cursor-none focus:outline-none"
                >
                  <div
                    className={`flex items-center gap-3 px-6 py-4 rounded-xl text-left transition-all duration-300 w-full min-w-[200px] border ${
                      isSelected
                        ? 'bg-white/5 border-primary/40 shadow-glow-sm'
                        : 'bg-transparent border-white/5 hover:border-white/15'
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg transition-colors ${
                        isSelected ? 'bg-primary/10' : 'bg-white/5'
                      }`}
                    >
                      {getIcon(ind.id)}
                    </div>
                    <div className="flex flex-col">
                      <span
                        className={`text-sm font-semibold tracking-wide uppercase transition-colors ${
                          isSelected ? 'text-white' : 'text-white/60'
                        }`}
                      >
                        {ind.shortTitle}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* ACTIVE CONTENT VIEW (Right Side) */}
          <div className="lg:col-span-8 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <Card variant="glow" padding className="relative overflow-hidden w-full">
                  
                  {/* Decorative background radial gradient */}
                  <div className={`absolute top-0 right-0 w-80 h-80 rounded-full bg-gradient-radial ${activeIndustry.gradient} blur-3xl pointer-events-none opacity-40`} />

                  <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Sector Focus</span>
                  
                  <h3 className="text-3xl font-display font-black text-white mt-2 mb-4">
                    {activeIndustry.title}
                  </h3>
                  
                  <p className="text-white/70 text-sm leading-relaxed max-w-2xl mb-8">
                    {activeIndustry.description}
                  </p>

                  <h4 className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-4">
                    Key Raw Materials & Applications
                  </h4>

                  {/* Application chips list */}
                  <div className="flex flex-wrap gap-2.5 max-w-xl">
                    {activeIndustry.applications?.map((app, i) => (
                      <Badge key={i} variant="primary" size="sm">
                        {app}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
