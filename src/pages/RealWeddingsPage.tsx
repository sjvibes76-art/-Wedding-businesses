import React from 'react';
import { ArrowLeft, ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import { REAL_WEDDINGS, RealWedding } from '../data/weddingData';
import { PageRoute, NavigateOptions } from '../components/types';
import { PageBanner, FloralDivider } from '../components/EditorialOrnaments';
import { ResilientImage } from '../components/ResilientImage';

interface RealWeddingsPageProps {
  selectedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  onNavigate: (route: PageRoute, opts?: NavigateOptions) => void;
}

export const RealWeddingsPage: React.FC<RealWeddingsPageProps> = ({
  selectedSlug,
  onSelectSlug,
  onNavigate,
}) => {
  const activeWedding: RealWedding | undefined = selectedSlug
    ? REAL_WEDDINGS.find((w) => w.slug === selectedSlug)
    : undefined;

  if (activeWedding) {
    return (
      <div>
        <section className="bg-[#F8E6E3]/65 py-12 sm:py-16 px-4 sm:px-6 border-b border-[#4A2040]/10">
          <div className="max-w-5xl mx-auto space-y-5">
            <button
              type="button"
              onClick={() => onSelectSlug(null)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#4A2040] hover:text-[#B47373] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Real Weddings</span>
            </button>

            <p
              style={{ fontFamily: 'var(--font-script)' }}
              className="text-3xl sm:text-4xl text-[#C98B8B]"
            >
              {activeWedding.couple}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#4A2040] headline-balance">
              {activeWedding.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#7A6E74] pt-2">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C98B8B]" aria-hidden="true" />
                {activeWedding.venue} · {activeWedding.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#C98B8B]" aria-hidden="true" />
                {activeWedding.date}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Users className="w-4 h-4 text-[#C98B8B]" aria-hidden="true" />
                {activeWedding.guestCount} Guests
              </span>
            </div>
          </div>
        </section>

        <section className="py-14 px-4 sm:px-6 bg-[#FFFAF5]">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#4A2040]/10 shadow-md">
              <ResilientImage
                src={activeWedding.coverImage}
                alt={activeWedding.title}
                containerClassName="w-full h-full"
                zoomOnHover={false}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-serif text-3xl font-medium text-[#4A2040]">
                  The Celebration Story
                </h2>
                {activeWedding.storyBody.map((para, idx) => (
                  <p key={idx} className="text-base text-[#2B2329]/90 leading-relaxed">
                    {para}
                  </p>
                ))}
                <div className="pt-4">
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#4A2040] mb-2">
                    Color Palette
                  </p>
                  <p className="text-sm text-[#7A6E74]">{activeWedding.palette.join(' · ')}</p>
                </div>
              </div>

              <aside className="lg:col-span-5 bg-[#F8E6E3]/50 rounded-2xl p-6 border border-[#4A2040]/10 space-y-4 self-start">
                <h3 className="font-serif text-2xl font-medium text-[#4A2040]">
                  Creative Partner Credits
                </h3>
                <ul className="divide-y divide-[#4A2040]/10 text-sm">
                  {activeWedding.vendors.map((v) => (
                    <li key={v.role} className="py-2.5 flex justify-between gap-4">
                      <span className="text-[#7A6E74]">{v.role}</span>
                      <span className="font-medium text-[#4A2040] text-right">{v.name}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>

            {/* Wedding Gallery */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-medium text-[#4A2040]">Wedding Gallery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {activeWedding.gallery.map((photo, idx) => (
                  <figure
                    key={idx}
                    className="rounded-2xl overflow-hidden border border-[#4A2040]/10 bg-[#FFFAF5]"
                  >
                    <div className="aspect-[4/3]">
                      <ResilientImage
                        src={photo.image}
                        alt={photo.caption}
                        className={`w-full h-full object-cover ${photo.position ?? 'object-center'}`}
                        containerClassName="w-full h-full"
                      />
                    </div>
                    <figcaption className="p-4 text-xs text-[#7A6E74]">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Couple Testimonial */}
            <div className="rounded-2xl bg-[#F8E6E3]/55 p-8 sm:p-10 border border-[#4A2040]/10 text-center space-y-4">
              <blockquote className="font-serif italic text-2xl sm:text-3xl text-[#4A2040] max-w-3xl mx-auto leading-snug">
                “{activeWedding.testimonial.quote}”
              </blockquote>
              <p className="text-sm font-medium text-[#7A6E74]">
                — {activeWedding.testimonial.author}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', {
                      prefill: { locationOrVenue: activeWedding.venue },
                    })
                  }
                  className="px-6 py-3 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Plan a Celebration Like This
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageBanner
        scriptAccent="Real Weddings"
        title="Couple Stories & Vendor Galleries"
        subtitle="Explore complete multi-day celebrations across Austin, Texas Hill Country, and California wine country."
      />

      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto space-y-12">
          {REAL_WEDDINGS.map((wedding, idx) => (
            <article
              key={wedding.slug}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FFFAF5] rounded-2xl border border-[#4A2040]/10 overflow-hidden p-4 sm:p-6 shadow-sm"
            >
              <div
                className={`lg:col-span-6 aspect-[16/10] rounded-xl overflow-hidden ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <ResilientImage
                  src={wedding.coverImage}
                  alt={wedding.title}
                  containerClassName="w-full h-full"
                />
              </div>

              <div className={`lg:col-span-6 space-y-4 p-2 sm:p-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A6E74]">
                  <span>{wedding.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{wedding.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{wedding.guestCount} Guests</span>
                </div>
                <p
                  style={{ fontFamily: 'var(--font-script)' }}
                  className="text-3xl text-[#C98B8B]"
                >
                  {wedding.couple}
                </p>
                <h2 className="font-serif text-3xl font-medium text-[#4A2040]">
                  {wedding.title}
                </h2>
                <p className="text-sm text-[#7A6E74] leading-relaxed">{wedding.storyLead}</p>
                <FloralDivider className="!justify-start !my-3" />
                <button
                  type="button"
                  onClick={() => onSelectSlug(wedding.slug)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4A2040] hover:bg-[#3A1732] text-[#FFFAF5] text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Read Story & View Gallery</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
