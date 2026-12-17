import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { SERVICES, PROCESS_STEPS, FAQS } from '../data/weddingData';
import { PageRoute, NavigateOptions } from '../components/types';
import { PageBanner, SectionHeading, FloralDivider } from '../components/EditorialOrnaments';
import { ResilientImage } from '../components/ResilientImage';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, opts?: NavigateOptions) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];

  return (
    <div>
      <PageBanner
        scriptAccent="Bespoke Offerings"
        title="Wedding Planning, Florals & Celebration Design"
        subtitle="Select a service below to inspect complete deliverables, starting investment, and how our team guides your celebration."
      />

      {/* Interactive Service Explorer */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {SERVICES.map((svc) => {
              const active = svc.id === activeService.id;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setSelectedServiceId(svc.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#4A2040] text-[#FFFAF5] shadow-sm'
                      : 'bg-[#F8E6E3]/65 text-[#4A2040] hover:bg-[#F8E6E3]'
                  }`}
                >
                  {svc.number}. {svc.title}
                </button>
              );
            })}
          </div>

          <div className="bg-[#F8E6E3]/45 rounded-2xl p-6 sm:p-10 border border-[#4A2040]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-[#4A2040]/10">
              <ResilientImage
                src={activeService.image}
                alt={activeService.title}
                className={`w-full h-full object-cover ${activeService.imagePosition ?? 'object-center'}`}
                containerClassName="w-full h-full"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7A6E74]">
                <span>Service {activeService.number}</span>
                <span className="font-semibold text-[#4A2040] tabular-nums">
                  Starting at {activeService.startingAt} USD
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#4A2040]">
                {activeService.title}
              </h2>
              <p className="text-base text-[#2B2329] leading-relaxed">{activeService.summary}</p>
              <p className="text-sm text-[#7A6E74]">
                <strong className="text-[#4A2040] font-medium">Ideal for:</strong>{' '}
                {activeService.idealFor}
              </p>

              <div className="pt-3 border-t border-[#4A2040]/10">
                <h3 className="font-serif text-xl font-medium text-[#4A2040] mb-3">
                  What Is Included
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#2B2329]">
                      <Check className="w-4 h-4 text-[#C98B8B] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', { prefill: { selectedService: activeService.title } })
                  }
                  className="px-6 py-3 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Inquire About {activeService.title}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/packages')}
                  className="px-5 py-3 rounded-xl border border-[#4A2040]/20 text-[#4A2040] text-sm font-medium hover:bg-[#FFFAF5] transition-colors cursor-pointer"
                >
                  Compare Tier Packages
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Planning Process */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F8E6E3]/65">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            scriptAccent="How We Work"
            title="Our Four-Stage Celebration Process"
            subtitle="Calm, structured milestones so nothing ever feels rushed during wedding month."
          />
          <FloralDivider />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-[#FFFAF5] rounded-2xl p-6 border border-[#4A2040]/10 space-y-3"
              >
                <span className="font-serif text-3xl text-[#C98B8B] font-medium block tabular-nums">
                  {step.step}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#4A2040]">{step.title}</h3>
                <p className="text-xs font-medium text-[#7A6E74]">{step.subtitle}</p>
                <p className="text-sm text-[#2B2329]/85 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs Preview */}
      <section className="py-16 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-4xl mx-auto space-y-8">
          <SectionHeading
            scriptAccent="Helpful Answers"
            title="Service & Logistics Questions"
          />
          <div className="space-y-4">
            {FAQS.slice(0, 3).map((faq) => (
              <div
                key={faq.id}
                className="rounded-2xl bg-[#F8E6E3]/40 p-6 border border-[#4A2040]/10 space-y-2"
              >
                <h3 className="font-serif text-xl font-medium text-[#4A2040]">{faq.question}</h3>
                <p className="text-sm text-[#7A6E74] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <button
              type="button"
              onClick={() => onNavigate('/faq')}
              className="text-sm font-medium text-[#4A2040] underline underline-offset-4 hover:text-[#B47373] transition-colors cursor-pointer"
            >
              Read All Frequently Asked Questions →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
