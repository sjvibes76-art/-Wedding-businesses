import React from 'react';
import { Award, Heart, Sparkles } from 'lucide-react';
import { SITE_CONFIG, TEAM_MEMBERS, IMAGES } from '../data/weddingData';
import { PageRoute } from '../components/types';
import { PageBanner, SectionHeading, FloralDivider } from '../components/EditorialOrnaments';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageBanner
        scriptAccent="Our Heritage"
        title="Thoughtful Planning Rooted in Warmth & Trust"
        subtitle={`Meet the planners, floral artists, and storytellers behind ${SITE_CONFIG.businessName} in ${SITE_CONFIG.cityState}.`}
      />

      {/* Founder Story */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#4A2040]/10 shadow-md">
              <ResilientImage
                src={SITE_CONFIG.founder.image}
                alt={SITE_CONFIG.founder.name}
                className="w-full h-full object-cover object-top"
                containerClassName="w-full h-full"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p
              style={{ fontFamily: 'var(--font-script)' }}
              className="text-3xl text-[#C98B8B]"
            >
              Founder’s Note
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#4A2040]">
              {SITE_CONFIG.founder.name}
            </h2>
            <p className="text-sm text-[#7A6E74]">{SITE_CONFIG.founder.title}</p>
            <p className="text-base text-[#2B2329] leading-relaxed">
              {SITE_CONFIG.founder.bio}
            </p>
            <p className="text-base text-[#2B2329] leading-relaxed">
              Every year we intentionally limit our studio calendar to 18 full-service celebrations so every couple receives direct access, meticulous USD budget stewardship, and genuine creative calm.
            </p>
            <blockquote className="font-serif italic text-xl text-[#4A2040] pt-3 border-t border-[#4A2040]/10">
              “{SITE_CONFIG.founder.quote}”
            </blockquote>
          </div>
        </div>
      </section>

      {/* Philosophy Pillars (Blush) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F8E6E3]/65">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            scriptAccent="Our Philosophy"
            title="Three Commitments to Every Couple"
          />
          <FloralDivider />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-10">
            {[
              {
                icon: Heart,
                title: 'Guest-First Hospitality',
                text: 'From shaded ceremony seating and effortless shuttle timing to thoughtful late-night bites, we design every hour around how your loved ones feel.',
              },
              {
                icon: Sparkles,
                title: 'Heirloom Aesthetic Restraint',
                text: 'We favor timeless proportions, soft ivory linens, garden-grown florals, and warm candlelight that look just as classic in 30 years as they do today.',
              },
              {
                icon: Award,
                title: 'Transparent Stewardship',
                text: 'Every vendor quote, service fee, and timeline dependency is shared clearly in USD with zero hidden commissions or surprise markups.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#FFFAF5] rounded-2xl p-7 border border-[#4A2040]/10 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#C9D5C0]/45 flex items-center justify-center text-[#4A2040]">
                  <item.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#4A2040]">{item.title}</h3>
                <p className="text-sm text-[#7A6E74] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            scriptAccent="The Studio Team"
            title="Calm Experts Beside You"
            subtitle="Our senior leads collaborate across planning, floral design, and wedding-day production."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="group bg-[#FFFAF5] rounded-2xl overflow-hidden border border-[#4A2040]/10"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={member.image}
                    alt={member.name}
                    className={`w-full h-full object-cover ${member.imagePosition ?? 'object-center'}`}
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-xs text-[#7A6E74]">{member.tenure}</p>
                  <h3 className="font-serif text-2xl font-medium text-[#4A2040]">{member.name}</h3>
                  <p className="text-sm font-medium text-[#C98B8B]">{member.role}</p>
                  <p className="text-sm text-[#7A6E74] leading-relaxed pt-1">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Behind the Scenes & Awards */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F8E6E3]/65">
        <div className="max-w-6xl mx-auto space-y-10">
          <SectionHeading
            scriptAccent="Behind the Scenes"
            title="Inside Our South Congress Studio"
            subtitle="Floral mockups, linen pairings, and candlelit rehearsals come to life before wedding morning."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#4A2040]/10">
              <ResilientImage src={IMAGES.floralBouquet} alt="Floral ribbon styling at our Austin studio" containerClassName="w-full h-full" />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#4A2040]/10">
              <ResilientImage src={IMAGES.receptionCandlelit} alt="Tablescape candle lighting test" containerClassName="w-full h-full" />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#4A2040]/10">
              <ResilientImage src={IMAGES.venueEstate} alt="Estate walk-through at dusk" containerClassName="w-full h-full" />
            </div>
          </div>

          <div className="text-center pt-4">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-7 py-3.5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Visit Our Studio · Book a Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
