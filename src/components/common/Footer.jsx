import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaLinkedinIn, FaTwitter, FaFacebookF, FaInstagram, FaArrowUp } from 'react-icons/fa';
import { COMPANY, FOOTER_LINKS } from '../../utils/constants';
import { cn, scrollToTop, isValidEmail } from '../../utils/helpers';
import { subscribeNewsletter } from '../../firebase/firestore';
import Button from '../ui/Button';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setStatus('error');
      return;
    }
    setSubscribing(true);
    setStatus(null);

    const { error } = await subscribeNewsletter(email);
    setSubscribing(false);
    if (error) {
      setStatus('error');
    } else {
      setStatus('success');
      setEmail('');
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-secondary/60 border-t border-white/5 pt-20 pb-8 overflow-hidden z-10">
      {/* Background orbs */}
      <div className="glow-orb glow-orb-primary w-96 h-96 -bottom-48 -left-24 opacity-30" />
      <div className="glow-orb glow-orb-accent w-80 h-80 top-12 -right-12 opacity-20" />

      <div className="section-container">
        {/* TOP ROW: Branding + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          {/* Logo & Bio */}
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-accent shadow-glow-sm">
                <span className="font-display font-black text-background text-xl">A</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-2xl tracking-tight text-white">
                  ACTICOS
                </span>
                <span className="text-[8px] text-white/50 tracking-superwide uppercase">
                  PRIVATE LIMITED
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-sm max-w-sm leading-relaxed mt-2">
              A leading chemical distribution and trading company supplying high-quality chemical formulations and raw materials across global sectors.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-4">
              {[
                { icon: <FaLinkedinIn size={14} />, url: COMPANY.social.linkedin, name: 'LinkedIn' },
                { icon: <FaTwitter size={14} />, url: COMPANY.social.twitter, name: 'Twitter' },
                { icon: <FaFacebookF size={14} />, url: COMPANY.social.facebook, name: 'Facebook' },
                { icon: <FaInstagram size={14} />, url: COMPANY.social.instagram, name: 'Instagram' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-primary/20 hover:text-primary border border-white/10 hover:border-primary/40 flex items-center justify-center transition-all duration-300 cursor-none"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="font-display font-bold text-lg text-white mb-2 uppercase tracking-wide">
              Stay Informed
            </h3>
            <p className="text-white/50 text-sm mb-4 max-w-md">
              Subscribe to receive chemical industry insights, trade updates, and corporate developments directly.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg w-full">
              <input
                type="email"
                placeholder="Enter corporate email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input text-sm flex-grow bg-white/5 border-white/15 focus:border-primary"
                disabled={subscribing}
              />
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={subscribing}
                className="sm:w-auto w-full text-xs"
              >
                Subscribe
              </Button>
            </form>
            {status === 'success' && (
              <p className="text-emerald-400 text-xs mt-2 font-medium">
                Thank you! Subscription confirmed successfully.
              </p>
            )}
            {status === 'error' && (
              <p className="text-rose-400 text-xs mt-2 font-medium">
                Please enter a valid corporate email.
              </p>
            )}
          </div>
        </div>

        {/* MIDDLE ROW: Footer Links Directory */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16">
          <div>
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider mb-6">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-xs text-white/50 hover:text-primary transition-colors cursor-none">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider mb-6">
              Products
            </h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.products.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-xs text-white/50 hover:text-primary transition-colors cursor-none">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider mb-6">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-xs text-white/50 hover:text-primary transition-colors cursor-none">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider mb-6">
              Contact HQ
            </h4>
            <div className="flex flex-col gap-3 text-xs text-white/50 leading-relaxed">
              <p>{COMPANY.address.line1}, {COMPANY.address.line2}</p>
              <p>{COMPANY.address.city}, {COMPANY.address.state} {COMPANY.address.zip}, {COMPANY.address.country}</p>
              <span className="h-px bg-white/5 w-12 my-1" />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-primary transition-colors cursor-none">
                {COMPANY.email}
              </a>
              <a href={`tel:${COMPANY.phone}`} className="hover:text-primary transition-colors cursor-none">
                {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW: Copyright + Legal + Back to Top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5 text-2xs text-white/40 uppercase tracking-widest">
          <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
            <span>&copy; {currentYear} {COMPANY.name}. ALL RIGHTS RESERVED.</span>
            <span className="hidden md:inline text-white/10">|</span>
            {FOOTER_LINKS.legal.map((link) => (
              <Link key={link.label} to={link.path} className="hover:text-primary transition-colors cursor-none">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Magnetic back-to-top button */}
          <motion.button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary border border-white/10 hover:border-primary/30 flex items-center justify-center transition-all duration-300 cursor-none"
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to Top"
          >
            <FaArrowUp size={12} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
