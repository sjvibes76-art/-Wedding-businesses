import React from 'react';
import { Check, Plus } from 'lucide-react';
import { PACKAGES } from '../data/weddingData';
import { PageRoute, NavigateOptions } from '../components/types';
import { PageBanner, SectionHeading } from '../components/EditorialOrnaments';

interface PackagesPageProps {
  onNavigate: (route: PageRoute, opts?: NavigateOptions) => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageBanner
        scriptAccent="Packages & Pricing"
        title="Clear USD Investment Tiers"
        subtitle="Select the level of support that fits your calendar—every package includes transparent communication, US vendor vetting, and thoughtful design stewardship."
      />

      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-2xl p-8 flex flex-col justify-between ${
                pkg.recommended
                  ? 'bg-[#F8E6E3]/45 border-2 border-[#C98B8B] shadow-md'
                  : 'bg-[#FFFAF5] border border-[#4A2040]/15 shadow-sm'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#7A6E74]">{pkg.timelineStart}</span>
                  {pkg.recommended && (
                    <span className="px-2.5 py-0.5 rounded-md bg-[#C9D5C0]/60 text-[#4A2040] font-medium">
                      Most Requested
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="font-serif text-3xl font-medium text-[#4A2040]">{pkg.name}</h2>
                  <p className="text-sm text-[#7A6E74] mt-1">{pkg.subtitle}</p>
                </div>

                <div className="py-3 border-y border-[#4A2040]/10">
                  <span className="font-serif text-4xl font-semibold text-[#4A2040] tabular-nums">
                    {pkg.priceLabel}
                  </span>
                  <span className="text-xs text-[#7A6E74] ml-2">USD starting investment</span>
                </div>

                <p className="text-sm text-[#2B2329]/85 leading-relaxed">{pkg.summary}</p>

                <div>
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-[#4A2040] mb-3">
                    Included Deliverables
                  </h3>
                  <ul className="space-y-2.5">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-sm text-[#2B2329]">
                        <Check className="w-4 h-4 text-[#C98B8B] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#4A2040]/10">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-[#7A6E74] mb-2">
                    Popular Custom Add-Ons
                  </h3>
                  <ul className="space-y-1.5">
                    {pkg.addOns.map((addOn) => (
                      <li key={addOn} className="flex items-center gap-2 text-xs text-[#7A6E74]">
                        <Plus className="w-3.5 h-3.5 text-[#C98B8B] shrink-0" aria-hidden="true" />
                        <span>{addOn}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate('/contact', { prefill: { selectedPackage: pkg.name } })
                }
                className={`mt-8 w-full py-3.5 px-6 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  pkg.recommended
                    ? 'bg-[#C98B8B] hover:bg-[#B47373] text-white'
                    : 'bg-[#4A2040] hover:bg-[#3A1732] text-[#FFFAF5]'
                }`}
              >
                Request a Quote
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 bg-[#F8E6E3]/65">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <SectionHeading
            scriptAccent="Plan With Clarity"
            title="Estimating Your Overall Wedding Investment?"
            subtitle="Try our interactive US Wedding Budget Calculator to see how your total budget breaks down across venue, catering, florals, photography, and planning."
          />
          <button
            type="button"
            onClick={() => onNavigate('/planning-tools')}
            className="mt-2 px-6 py-3 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Open USD Budget Calculator
          </button>
        </div>
      </section>
    </div>
  );
};
