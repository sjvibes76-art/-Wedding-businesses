import React, { useState } from 'react';
import { Instagram, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/weddingData';
import { PageRoute, NavigateOptions } from './types';

interface FooterProps {
  onNavigate: (route: PageRoute, opts?: NavigateOptions) => void;
  onOpenChecklistModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenChecklistModal }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const navLink = (label: string, route: PageRoute) => (
    <li>
      <a
        href={`#${route}`}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(route);
        }}
        className="text-sm text-[#FFFAF5]/80 hover:text-[#F8E6E3] transition-colors"
      >
        {label}
      </a>
    </li>
  );

  return (
    <footer className="bg-[#4A2040] text-[#FFFAF5] border-t border-[#FFFAF5]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FFFAF5]/15">
          {/* Brand & Studio Contact */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p
                style={{ fontFamily: 'var(--font-script)' }}
                className="text-3xl text-[#F8E6E3] mb-1"
              >
                {SITE_CONFIG.shortWordmark}
              </p>
              <h3 className="font-serif text-xl font-medium text-[#FFFAF5] tracking-wide">
                {SITE_CONFIG.businessName}
              </h3>
              <p className="mt-2 text-sm text-[#FFFAF5]/80 leading-relaxed">
                {SITE_CONFIG.tagline} Serving {SITE_CONFIG.serviceArea}.
              </p>
            </div>

            <div className="space-y-2 text-sm text-[#FFFAF5]/85 pt-2">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C98B8B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.studioAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C98B8B] shrink-0" aria-hidden="true" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-[#F8E6E3] transition-colors">
                  {SITE_CONFIG.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C98B8B] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#F8E6E3] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.instagramUrl}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/portfolio');
                }}
                aria-label={`Follow ${SITE_CONFIG.businessName} on Instagram`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFFAF5]/10 hover:bg-[#FFFAF5]/20 text-xs font-medium text-[#FFFAF5] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#F8E6E3]" aria-hidden="true" />
                <span>{SITE_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-lg font-medium text-[#F8E6E3]">Company</h4>
            <ul className="space-y-2.5">
              {navLink('Home', '/')}
              {navLink('About & Team', '/about')}
              {navLink('Services', '/services')}
              {navLink('Packages & Pricing', '/packages')}
              {navLink('Preferred Venues', '/venues')}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-lg font-medium text-[#F8E6E3]">Couples</h4>
            <ul className="space-y-2.5">
              {navLink('Portfolio Gallery', '/portfolio')}
              {navLink('Real Weddings', '/real-weddings')}
              {navLink('Testimonials', '/testimonials')}
              {navLink('Planning Tools', '/planning-tools')}
              {navLink('Wedding Journal', '/blog')}
              {navLink('FAQ', '/faq')}
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-lg font-medium text-[#F8E6E3]">
              Free Wedding Planning Checklist
            </h4>
            <p className="text-sm text-[#FFFAF5]/80 leading-relaxed">
              Receive our 12-month US wedding timeline, seasonal floral guide, and studio dates.
            </p>

            {subscribed ? (
              <div className="rounded-xl bg-[#C9D5C0]/20 border border-[#C9D5C0]/40 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C9D5C0] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-[#FFFAF5]">
                  <p className="font-medium">You’re on our list!</p>
                  <p className="text-[#FFFAF5]/80 mt-0.5">
                    Your complimentary planning checklist has been unlocked in{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('/planning-tools')}
                      className="underline hover:text-[#F8E6E3] cursor-pointer"
                    >
                      Planning Tools
                    </button>
                    .
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5" noValidate>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address for wedding checklist
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FFFAF5]/10 border border-[#FFFAF5]/25 text-sm text-[#FFFAF5] placeholder:text-[#FFFAF5]/55 focus:outline-none focus:border-[#F8E6E3]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    Send Checklist
                  </button>
                </div>
                {error && <p className="text-xs text-[#F8E6E3]">{error}</p>}
              </form>
            )}

            <button
              type="button"
              onClick={onOpenChecklistModal}
              className="text-xs text-[#F8E6E3]/90 underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
            >
              Preview Checklist Guide
            </button>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFFAF5]/70">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.businessName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="hover:text-[#FFFAF5] transition-colors cursor-pointer"
            >
              Inquire Now
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/legal')}
              className="hover:text-[#FFFAF5] transition-colors cursor-pointer"
            >
              Privacy Policy & CCPA Notice
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/legal')}
              className="hover:text-[#FFFAF5] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
