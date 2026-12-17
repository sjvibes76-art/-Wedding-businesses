import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CalendarHeart, Phone, MessageCircle, X, Heart, Check, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/weddingData';
import { PageRoute, NavigateOptions } from './types';

interface FloatingActionsProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, opts?: NavigateOptions) => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ currentRoute, onNavigate }) => {
  if (currentRoute === '/contact' || currentRoute === '/planning-tools') return null;

  return (
    <>
      {/* Desktop Floating "Book a Consultation" button */}
      <div className="hidden md:block fixed bottom-5 right-5 z-30">
        <button
          type="button"
          onClick={() => onNavigate('/contact')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4A2040] hover:bg-[#3A1732] text-[#FFFAF5] text-xs font-medium shadow-lg border border-[#FFFAF5]/15 transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <CalendarHeart className="w-3.5 h-3.5 text-[#C98B8B]" aria-hidden="true" />
          <span>Book a Consultation</span>
        </button>
      </div>

      {/* Mobile Compact Floating Call / Text / Book Bar (<= 56px tall so header + bar < 15% mobile height) */}
      <div className="md:hidden fixed bottom-3 left-3 right-3 z-30 bg-[#4A2040]/95 backdrop-blur-md text-[#FFFAF5] rounded-xl shadow-lg border border-[#FFFAF5]/15 px-2 py-1.5 flex items-center justify-between gap-1.5">
        <a
          href={SITE_CONFIG.phoneHref}
          aria-label={`Call ${SITE_CONFIG.businessName}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium text-[#FFFAF5] hover:bg-[#FFFAF5]/10 transition-colors min-h-[40px]"
        >
          <Phone className="w-3.5 h-3.5 text-[#F8E6E3]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={SITE_CONFIG.smsHref}
          aria-label={`Text ${SITE_CONFIG.businessName}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium text-[#FFFAF5] hover:bg-[#FFFAF5]/10 transition-colors min-h-[40px]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#F8E6E3]" aria-hidden="true" />
          <span>Text</span>
        </a>
        <button
          type="button"
          onClick={() => onNavigate('/contact')}
          className="flex-[1.5] inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#C98B8B] hover:bg-[#B47373] text-white text-xs font-medium transition-colors min-h-[40px]"
        >
          <span>Check Date</span>
        </button>
      </div>
    </>
  );
};

interface NewsletterPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitSuccess: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const NewsletterPopup: React.FC<NewsletterPopupProps> = ({
  isOpen,
  onClose,
  onSubmitSuccess,
  onNavigate,
}) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Lock body scroll while modal is open and restore when closed
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Close on pressing Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onSubmitSuccess();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const modalContent = (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#2B2329]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FFFAF5] rounded-2xl shadow-2xl border border-[#4A2040]/15 p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close checklist modal"
          className="absolute top-3.5 right-3.5 w-11 h-11 rounded-xl flex items-center justify-center text-[#7A6E74] hover:bg-[#F8E6E3]/70 hover:text-[#4A2040] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-4 space-y-4">
            <div className="relative w-14 h-14 rounded-full bg-[#F8E6E3] border border-[#C98B8B]/40 flex items-center justify-center mx-auto text-[#4A2040]">
              <Heart className="w-6 h-6 text-[#C98B8B] fill-[#C98B8B]/25" aria-hidden="true" />
              <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#C9D5C0] border border-[#FFFAF5] flex items-center justify-center text-[#4A2040]">
                <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
              </span>
            </div>
            <h3 id="checklist-modal-title" className="font-serif text-2xl sm:text-3xl text-[#4A2040]">
              Your Planning Checklist Is Ready
            </h3>
            <p className="text-sm sm:text-base text-[#7A6E74] leading-relaxed max-w-md mx-auto">
              Thank you! Your 12-Month US Wedding Planning Checklist &amp; Budget Guide is ready.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('/planning-tools');
                }}
                className="px-6 py-3 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
              >
                Open Interactive Checklist
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-xl border border-[#4A2040]/20 text-[#4A2040] text-sm font-medium hover:bg-[#F8E6E3]/40 transition-colors cursor-pointer min-h-[44px]"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p
              style={{ fontFamily: 'var(--font-script)' }}
              className="text-3xl text-[#C98B8B] pr-10"
            >
              Complimentary Gift
            </p>
            <h3
              id="checklist-modal-title"
              className="font-serif text-2xl sm:text-3xl font-medium text-[#4A2040] leading-tight pr-6"
            >
              Our Complete 12-Month Wedding Planning Checklist
            </h3>
            <p className="text-sm text-[#7A6E74] leading-relaxed">
              Stay organized from engagement toast to wedding week with vendor booking timelines, tipping etiquette, and realistic USD budget benchmarks.
            </p>

            <ul className="text-xs text-[#2B2329] space-y-1.5 bg-[#F8E6E3]/55 rounded-xl p-4">
              <li className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C98B8B] shrink-0" aria-hidden="true" />
                <span>Month-by-month US wedding milestone tracker</span>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C98B8B] shrink-0" aria-hidden="true" />
                <span>Questions to ask venues before signing your contract</span>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C98B8B] shrink-0" aria-hidden="true" />
                <span>Wedding weekend packing &amp; emergency kit list</span>
              </li>
            </ul>

            <form onSubmit={handleSubmit} className="space-y-3 pt-1" noValidate>
              <div>
                <label htmlFor="popup-name" className="block text-xs font-medium text-[#4A2040] mb-1">
                  Your First Names (Optional)
                </label>
                <input
                  id="popup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Claire & Benjamin"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] focus:outline-none focus:border-[#C98B8B]"
                />
              </div>
              <div>
                <label htmlFor="popup-email" className="block text-xs font-medium text-[#4A2040] mb-1">
                  Email Address *
                </label>
                <input
                  id="popup-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] focus:outline-none focus:border-[#C98B8B]"
                />
                {error && (
                  <p role="alert" className="mt-1 text-xs text-[#9E3B42]">
                    {error}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="w-full py-3 px-5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
              >
                Unlock My Free Checklist
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
};

