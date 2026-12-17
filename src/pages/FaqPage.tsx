import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, FaqItem } from '../data/weddingData';
import { PageRoute } from '../components/types';
import { PageBanner } from '../components/EditorialOrnaments';

interface FaqPageProps {
  onNavigate: (route: PageRoute) => void;
}

const CATEGORIES: ('All' | FaqItem['category'])[] = [
  'All',
  'Planning & Booking',
  'Pricing & Payments',
  'Destination & Logistics',
  'Florals & Design',
];

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const visibleFaqs =
    selectedCategory === 'All'
      ? FAQS
      : FAQS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <PageBanner
        scriptAccent="Couple Questions"
        title="Frequently Asked Questions"
        subtitle="Everything US couples ask about retainers, destination travel, floral minimums, and wedding-day logistics."
      />

      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#4A2040] text-[#FFFAF5]'
                    : 'bg-[#F8E6E3]/65 text-[#4A2040] hover:bg-[#F8E6E3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-[#4A2040]/12 bg-[#FFFAF5] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F8E6E3]/30 transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="text-xs text-[#7A6E74] block mb-1">{faq.category}</span>
                      <span className="font-serif text-xl sm:text-2xl font-medium text-[#4A2040]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C98B8B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#2B2329]/85 leading-relaxed border-t border-[#4A2040]/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl bg-[#F8E6E3]/60 p-8 text-center space-y-4 border border-[#4A2040]/10">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#4A2040]">
              Have a Specific Venue or Date Question?
            </h2>
            <p className="text-sm text-[#7A6E74] max-w-lg mx-auto">
              Send us a quick note with your tentative month and guest count—we love helping newly engaged couples think through their options.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-6 py-3 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Ask Our Planning Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
