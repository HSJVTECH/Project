import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import { COMPANY } from '../utils/constants';
import { submitContactForm, subscribeNewsletter } from '../firebase/firestore';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ScrollReveal from '../components/ui/ScrollReveal';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    productCategory: 'Industrial Chemicals',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const productCategories = [
    'Industrial Chemicals',
    'Specialty Chemicals',
    'Cosmetic Ingredients',
    'Pharmaceutical Raw Materials',
    'Agro Chemicals',
    'Food Ingredients',
    'Laboratory Chemicals',
    'Solvents',
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const { id, error } = await submitContactForm(formData);
    setLoading(false);
    if (error) {
      setStatus('error');
    } else {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        productCategory: 'Industrial Chemicals',
        message: '',
      });
    }
  };

  return (
    <section className="section relative overflow-hidden" id="contact">
      {/* Background orbs */}
      <div className="glow-orb glow-orb-primary w-96 h-96 -bottom-48 -left-24 opacity-25" />

      <div className="section-container">
        
        {/* HEADING */}
        <SectionHeading
          badgeText="Inquiries"
          title="Connect with Trade Advisors"
          subtitle="Submit custom specifications, packaging demands, and port destination codes below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* CONTACT INFO (Left Side) */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            
            {/* Quick Email Card */}
            <ScrollReveal variant="fade-up" delay={0.1}>
              <Card variant="glass" className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 shadow-glow-sm">
                  <HiOutlineMail className="w-6 h-6 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xs text-white/50 uppercase tracking-widest font-semibold">Corporate Email</span>
                  <a href={`mailto:${COMPANY.email}`} className="text-base font-bold text-white hover:text-primary mt-0.5 cursor-none">
                    {COMPANY.email}
                  </a>
                </div>
              </Card>
            </ScrollReveal>

            {/* Quick Phone Card */}
            <ScrollReveal variant="fade-up" delay={0.2}>
              <Card variant="glass" className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 shadow-glow-sm">
                  <HiOutlinePhone className="w-6 h-6 text-accent" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xs text-white/50 uppercase tracking-widest font-semibold">Phone Support</span>
                  <a href={`tel:${COMPANY.phone}`} className="text-base font-bold text-white hover:text-primary mt-0.5 cursor-none">
                    {COMPANY.phone}
                  </a>
                </div>
              </Card>
            </ScrollReveal>

            {/* Address Card */}
            <ScrollReveal variant="fade-up" delay={0.3}>
              <Card variant="glass" className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 shadow-glow-sm mt-1">
                  <HiOutlineLocationMarker className="w-6 h-6 text-indigo-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xs text-white/50 uppercase tracking-widest font-semibold">Headquarters</span>
                  <p className="text-sm font-bold text-white mt-1 leading-relaxed">
                    {COMPANY.address.line1}, {COMPANY.address.line2}, <br />
                    {COMPANY.address.city}, {COMPANY.address.state} {COMPANY.address.zip}, {COMPANY.address.country}
                  </p>
                </div>
              </Card>
            </ScrollReveal>

            {/* Google Map Embedded Placeholder */}
            <ScrollReveal variant="fade-up" delay={0.4}>
              <div className="rounded-2xl border border-white/5 bg-secondary overflow-hidden relative h-48 shadow-card">
                <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                  <span className="text-2xs text-primary uppercase font-bold tracking-widest">Trade Corridor Map</span>
                  <p className="text-xs text-white/50 mt-1 max-w-xs">
                    Office location map coordinates ready for custom client API keys.
                  </p>
                </div>
              </div>
            </ScrollReveal>

          </div>

          {/* CONTACT FORM (Right Side) */}
          <div className="lg:col-span-7 w-full">
            <ScrollReveal variant="scale" delay={0.1}>
              <Card variant="glow" padding>
                
                <h3 className="text-xl font-display font-bold text-white mb-6">
                  Submit RFP or Sourcing Request
                </h3>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-2xs text-white/50 uppercase tracking-widest font-bold">Contact Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="form-input text-sm"
                        placeholder="John Doe"
                        disabled={loading}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-2xs text-white/50 uppercase tracking-widest font-bold">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="form-input text-sm"
                        placeholder="john@company.com"
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-2xs text-white/50 uppercase tracking-widest font-bold">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-input text-sm"
                        placeholder="+91 98765 43210"
                        disabled={loading}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-2xs text-white/50 uppercase tracking-widest font-bold">Company Name</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="form-input text-sm"
                        placeholder="Acme Chemical Corp"
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-2xs text-white/50 uppercase tracking-widest font-bold">Product Category</label>
                    <select
                      name="productCategory"
                      value={formData.productCategory}
                      onChange={handleChange}
                      className="form-input text-sm text-white/80 bg-background"
                      disabled={loading}
                    >
                      {productCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-2xs text-white/50 uppercase tracking-widest font-bold">Inquiry Message</label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="form-input text-sm resize-none"
                      placeholder="Detail chemical specification requirements, estimated order volume, and destination port..."
                      disabled={loading}
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" loading={loading}>
                    Submit Request
                  </Button>

                  {status === 'success' && (
                    <p className="text-emerald-400 text-xs font-semibold mt-2">
                      Inquiry submitted successfully! A trade coordinator will follow up within 24 hours.
                    </p>
                  )}
                  {status === 'error' && (
                    <p className="text-rose-400 text-xs font-semibold mt-2">
                      An error occurred during submission. Please try again.
                    </p>
                  )}
                </form>

              </Card>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
