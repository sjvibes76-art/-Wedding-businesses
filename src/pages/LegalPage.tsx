import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/weddingData';
import { PageBanner } from '../components/EditorialOrnaments';

export const LegalPage: React.FC = () => {
  const [optOutSale, setOptOutSale] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('erw_ccpa_optout') === 'true';
    } catch {
      return false;
    }
  });
  const [savedNotice, setSavedNotice] = useState(false);

  const handleToggleOptOut = () => {
    const next = !optOutSale;
    setOptOutSale(next);
    setSavedNotice(true);
    try {
      window.localStorage.setItem('erw_ccpa_optout', String(next));
    } catch {
      // Ignore storage failures in private browsing
    }
  };

  return (
    <div>
      <PageBanner
        scriptAccent="Privacy & Trust"
        title="Privacy Policy, Terms & California Notice"
        subtitle={`Legal disclosures for United States visitors and clients of ${SITE_CONFIG.businessName}.`}
      />

      <section className="py-16 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Privacy Policy */}
          <article className="space-y-4">
            <h2 className="font-serif text-3xl font-medium text-[#4A2040]">
              1. Privacy Policy (US Visitors)
            </h2>
            <p className="text-sm text-[#7A6E74]">Effective Date: January 1, 2026</p>
            <p className="text-base text-[#2B2329]/90 leading-relaxed">
              {SITE_CONFIG.businessName} (“we,” “our,” or “us”) respects your privacy. When you submit a wedding inquiry, download our planning checklist, or save gallery inspiration on this website, we collect only the details you voluntarily provide—such as couple names, email address, US phone number, target wedding date, venue preferences, and estimated guest count.
            </p>
            <p className="text-base text-[#2B2329]/90 leading-relaxed">
              We use this information solely to check studio availability, prepare wedding planning quotes, and share requested planning resources. We never sell your personal contact details to third-party wedding lead brokers or advertising networks.
            </p>
          </article>

          {/* CCPA / CPRA Notice */}
          <article className="rounded-2xl bg-[#F8E6E3]/55 p-7 border border-[#4A2040]/12 space-y-4">
            <div className="flex items-center gap-2.5 text-[#4A2040]">
              <ShieldCheck className="w-5 h-5 text-[#C98B8B]" aria-hidden="true" />
              <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                2. California Privacy Rights (CCPA / CPRA Notice)
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#2B2329]/90 leading-relaxed">
              Under the California Consumer Privacy Act (CCPA/CPRA), California residents have the right to know what personal information we collect, request deletion of personal data, correct inaccurate details, and opt out of any cross-context behavioral sharing.
            </p>
            <p className="text-sm text-[#7A6E74]">
              To submit a verifiable privacy request, email{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="underline text-[#4A2040]">
                {SITE_CONFIG.email}
              </a>{' '}
              or call {SITE_CONFIG.phone}. We will honor requests within 45 calendar days without discrimination.
            </p>

            <div className="pt-3 border-t border-[#4A2040]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#4A2040]">
                  Do Not Sell or Share My Personal Information
                </p>
                <p className="text-xs text-[#7A6E74]">
                  Toggle your preference for optional analytics or marketing cookies on this device.
                </p>
              </div>
              <button
                type="button"
                onClick={handleToggleOptOut}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  optOutSale
                    ? 'bg-[#C9D5C0] text-[#4A2040]'
                    : 'bg-[#4A2040] text-[#FFFAF5] hover:bg-[#3A1732]'
                }`}
              >
                {optOutSale ? 'Opt-Out Preference Active' : 'Enable Opt-Out'}
              </button>
            </div>
            {savedNotice && (
              <p className="text-xs text-[#4A2040] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#C98B8B]" aria-hidden="true" />
                <span>Your privacy preference has been saved locally in your browser.</span>
              </p>
            )}
          </article>

          {/* Terms of Service */}
          <article className="space-y-4">
            <h2 className="font-serif text-3xl font-medium text-[#4A2040]">
              3. Terms of Service & Retainers
            </h2>
            <p className="text-base text-[#2B2329]/90 leading-relaxed">
              Submitting an availability inquiry or quote request through this website does not reserve a wedding date or establish a client-planner agreement. Wedding dates are held exclusively upon execution of a signed Services Agreement and receipt of the initial retainer in USD.
            </p>
            <p className="text-base text-[#2B2329]/90 leading-relaxed">
              Budget calculators, timeline checklists, and guest attendance estimators are provided for educational planning guidance. Final vendor pricing, venue capacities, and local Texas or destination taxes are confirmed through formal vendor contracts.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
};
