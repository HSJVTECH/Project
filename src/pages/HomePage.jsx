import React from 'react';
import PageTransition from '../components/common/PageTransition';
import HeroSection from '../sections/HeroSection';
import MarqueeBannerSection from '../sections/MarqueeBannerSection';
import AboutSection from '../sections/AboutSection';
import StatisticsSection from '../sections/StatisticsSection';
import IndustriesSection from '../sections/IndustriesSection';
import ProductsSection from '../sections/ProductsSection';
import ServicesSection from '../sections/ServicesSection';
import GlobalPresenceSection from '../sections/GlobalPresenceSection';
import WhyChooseUsSection from '../sections/WhyChooseUsSection';
import SustainabilitySection from '../sections/SustainabilitySection';
import TestimonialsSection from '../sections/TestimonialsSection';
import FAQSection from '../sections/FAQSection';
import ContactSection from '../sections/ContactSection';

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <MarqueeBannerSection />
      <AboutSection />
      <StatisticsSection />
      <IndustriesSection />
      <ProductsSection />
      <ServicesSection />
      <GlobalPresenceSection />
      <WhyChooseUsSection />
      <SustainabilitySection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </PageTransition>
  );
}
