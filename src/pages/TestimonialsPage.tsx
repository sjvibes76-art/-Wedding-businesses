import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS, SITE_CONFIG } from '../data/weddingData';
import { PageRoute } from '../components/types';
import { PageBanner } from '../components/EditorialOrnaments';
import { ResilientImage } from '../components/ResilientImage';

interface TestimonialsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageBanner
        scriptAccent="Verified Love Notes"
        title="Couple Reviews & Reflections"
        subtitle={`5.0-star average across 185+ verified US reviews on The Knot, Zola, and Google for ${SITE_CONFIG.businessName}.`}
      />

      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-[#FFFAF5] border border-[#4A2040]/12 overflow-hidden shadow-sm flex flex-col sm:flex-row"
            >
              <div className="sm:w-44 aspect-[4/3] sm:aspect-auto shrink-0">
                <ResilientImage
                  src={item.image}
                  alt={item.couple}
                  className={`w-full h-full object-cover ${item.imagePosition ?? 'object-center'}`}
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#C98B8B]" aria-label="5 stars">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#C98B8B]" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="font-serif italic text-xl text-[#4A2040] leading-snug">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="pt-3 border-t border-[#4A2040]/10 text-xs">
                  <p className="font-semibold text-[#4A2040] text-sm">{item.couple}</p>
                  <p className="text-[#7A6E74] mt-0.5">
                    {item.service} · {item.venue} · {item.weddingDate}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="px-7 py-3.5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Reserve Your Complimentary Consultation
          </button>
        </div>
      </section>
    </div>
  );
};
