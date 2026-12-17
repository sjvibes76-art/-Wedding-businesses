import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  Award,
  Check,
  Instagram,
  Calendar,
  MapPin,
  Users,
} from 'lucide-react';
import {
  SITE_CONFIG,
  HERO_SLIDES,
  SERVICES,
  REAL_WEDDINGS,
  PACKAGES,
  TESTIMONIALS,
  PORTFOLIO_ITEMS,
  BLOG_POSTS,
} from '../data/weddingData';
import { PageRoute, NavigateOptions } from '../components/types';
import { ResilientImage } from '../components/ResilientImage';
import { SectionHeading, FloralDivider } from '../components/EditorialOrnaments';

interface HomePageProps {
  onNavigate: (route: PageRoute, opts?: NavigateOptions) => void;
  onOpenChecklistModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenChecklistModal }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Floating Hero Inquiry Card State
  const [quickDate, setQuickDate] = useState('');
  const [quickLocation, setQuickLocation] = useState('Austin, TX');
  const [quickGuests, setQuickGuests] = useState('150');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const handleQuickCheck = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('/contact', {
      prefill: {
        weddingDate: quickDate,
        locationOrVenue: quickLocation,
        guestCount: quickGuests,
      },
    });
  };

  return (
    <div>
      {/* 1. FULL-SCREEN HERO SLIDESHOW + FLOATING INQUIRY CARD */}
      <section className="relative min-h-[580px] lg:min-h-[680px] flex items-end pb-10 sm:pb-14 pt-12 sm:pt-20 overflow-hidden bg-[#2B2329]">
        {/* Background Slideshow */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={idx !== slideIdx}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
        ))}

        {/* Measured Contrast Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#2B2329]/90 via-[#2B2329]/55 to-[#2B2329]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Hero Copy */}
            <div className="lg:col-span-7 text-[#FFFAF5] space-y-4 drop-shadow-sm">
              <p
                style={{ fontFamily: 'var(--font-script)' }}
                className="text-3xl sm:text-4xl text-[#F8E6E3]"
              >
                {currentSlide.eyebrow}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] font-medium text-[#FFFAF5] leading-[1.06] tracking-tight headline-balance">
                {currentSlide.headline}
              </h1>
              <p className="text-base sm:text-lg text-[#FFFAF5]/90 max-w-xl leading-relaxed">
                {currentSlide.subheadline}
              </p>

              {/* Slideshow Controls & Metadata */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`View hero slide ${idx + 1}: ${s.location}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === slideIdx ? 'w-8 bg-[#C98B8B]' : 'w-2.5 bg-[#FFFAF5]/50 hover:bg-[#FFFAF5]/80'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#FFFAF5]/80 tracking-wide">
                  {currentSlide.location} · Serving Austin, TX & Destination Weddings
                </span>
              </div>
            </div>

            {/* Floating Quick Availability Inquiry Card */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleQuickCheck}
                className="bg-[#FFFAF5]/96 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-[#4A2040]/10 space-y-4"
              >
                <div>
                  <h2 className="font-serif text-2xl font-medium text-[#4A2040]">
                    Begin Your Wedding Journey
                  </h2>
                  <p className="text-xs text-[#7A6E74] mt-0.5">
                    Confirm studio availability for your 2026–2028 celebration.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="hero-wedding-date"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#4A2040] mb-1"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#C98B8B]" aria-hidden="true" />
                      <span>Wedding Date</span>
                    </label>
                    <input
                      id="hero-wedding-date"
                      type="date"
                      value={quickDate}
                      onChange={(e) => setQuickDate(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] focus:outline-none focus:border-[#C98B8B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="hero-guest-count"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#4A2040] mb-1"
                    >
                      <Users className="w-3.5 h-3.5 text-[#C98B8B]" aria-hidden="true" />
                      <span>Est. Guests</span>
                    </label>
                    <input
                      id="hero-guest-count"
                      type="number"
                      min="10"
                      max="800"
                      value={quickGuests}
                      onChange={(e) => setQuickGuests(e.target.value)}
                      placeholder="150"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] tabular-nums focus:outline-none focus:border-[#C98B8B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hero-location"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#4A2040] mb-1"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#C98B8B]" aria-hidden="true" />
                    <span>City or Preferred Venue</span>
                  </label>
                  <input
                    id="hero-location"
                    type="text"
                    value={quickLocation}
                    onChange={(e) => setQuickLocation(e.target.value)}
                    placeholder="Austin, TX or Destination"
                    className="w-full px-3 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] focus:outline-none focus:border-[#C98B8B]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Check Availability</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AS FEATURED IN & TRUST BADGES STRIP */}
      <section className="bg-[#F8E6E3]/60 border-b border-[#4A2040]/10 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
            <span className="text-xs uppercase tracking-[0.2em] text-[#7A6E74] font-medium">
              As Featured In
            </span>
            {SITE_CONFIG.featuredIn.map((pub) => (
              <span
                key={pub}
                className="font-serif text-lg sm:text-xl italic text-[#4A2040]/85"
              >
                {pub}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-[#4A2040]/10">
            {SITE_CONFIG.awards.map((item) => (
              <div
                key={item.label}
                className="bg-[#FFFAF5] rounded-xl px-4 py-3 border border-[#C9D5C0] flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-[#C9D5C0]/45 flex items-center justify-center text-[#4A2040] shrink-0">
                  <Award className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#4A2040] truncate">{item.label}</p>
                  <p className="text-xs text-[#7A6E74] truncate">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTRO / WELCOME SECTION WITH FOUNDER'S PHOTO */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 group">
            <div className="rounded-2xl overflow-hidden shadow-md border border-[#4A2040]/10 h-full min-h-[380px]">
              <ResilientImage
                src={SITE_CONFIG.founder.image}
                alt={`${SITE_CONFIG.founder.name}, ${SITE_CONFIG.founder.title}`}
                className="w-full h-full object-cover object-top"
                containerClassName="w-full h-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <SectionHeading
              align="left"
              scriptAccent="Welcome to Our Studio"
              title="Heartfelt Hospitality Meets Editorial Precision"
              subtitle={`Founded in ${SITE_CONFIG.cityState} by ${SITE_CONFIG.founder.name}, we partner with discerning US couples who want a celebration that feels deeply personal, romantic, and completely unhurried.`}
            />

            <p className="text-base text-[#2B2329]/90 leading-relaxed">
              {SITE_CONFIG.founder.bio}
            </p>

            <blockquote className="font-serif italic text-xl sm:text-2xl text-[#4A2040] leading-snug pt-2 border-t border-[#4A2040]/10">
              “{SITE_CONFIG.founder.quote}”
            </blockquote>

            <div className="grid grid-cols-3 gap-6 py-4 border-y border-[#4A2040]/10">
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#4A2040] tabular-nums">
                  {SITE_CONFIG.founder.yearsExperience}+
                </p>
                <p className="text-xs text-[#7A6E74] mt-0.5">Years Producing Weddings</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#4A2040] tabular-nums">
                  {SITE_CONFIG.founder.weddingsProduced}+
                </p>
                <p className="text-xs text-[#7A6E74] mt-0.5">Celebrations Nationwide</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#4A2040] tabular-nums">
                  5.0
                </p>
                <p className="text-xs text-[#7A6E74] mt-0.5">Average Couple Rating</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="px-6 py-3 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Meet Evelyn & Our Team
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/planning-tools')}
                className="px-5 py-3 rounded-xl border border-[#4A2040]/20 text-[#4A2040] text-sm font-medium hover:bg-[#F8E6E3]/50 transition-colors cursor-pointer"
              >
                Explore Budget & Timeline Tools
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW (BLUSH SECTION) */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F8E6E3]/70">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            scriptAccent="What We Craft"
            title="Full-Service Wedding Offerings"
            subtitle="Choose complete end-to-end production or standalone floral artistry, editorial photography, and private estate access."
          />
          <FloralDivider />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group bg-[#FFFAF5] rounded-2xl overflow-hidden border border-[#4A2040]/10 shadow-sm flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={service.image}
                    alt={service.title}
                    className={`w-full h-full object-cover ${service.imagePosition ?? 'object-center'}`}
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#7A6E74] mb-2">
                      <span>{service.number}. Service</span>
                      <span className="tabular-nums font-medium text-[#4A2040]">
                        From {service.startingAt}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#4A2040] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#7A6E74] leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A2040] hover:text-[#B47373] transition-colors cursor-pointer self-start pt-2"
                  >
                    <span>View Inclusions & Process</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED REAL WEDDINGS (IVORY SECTION) */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              align="left"
              scriptAccent="Real Love Stories"
              title="Featured Real Weddings"
              subtitle="Step inside recent Austin, Hill Country, and destination celebrations designed by our studio."
            />
            <button
              type="button"
              onClick={() => onNavigate('/real-weddings')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#4A2040] border-b border-[#C98B8B] pb-1 hover:text-[#B47373] transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>Browse All Real Weddings</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REAL_WEDDINGS.map((wedding) => (
              <article key={wedding.slug} className="group flex flex-col">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#4A2040]/10 mb-4">
                  <ResilientImage
                    src={wedding.coverImage}
                    alt={`${wedding.couple} wedding at ${wedding.venue}`}
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs text-[#7A6E74] mb-1.5">
                  <span>{wedding.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{wedding.season}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{wedding.guestCount} Guests</span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#4A2040] leading-snug">
                  {wedding.couple} — {wedding.venue}
                </h3>
                <p className="mt-2 text-sm text-[#7A6E74] leading-relaxed flex-1">
                  {wedding.storyLead}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/real-weddings', { weddingSlug: wedding.slug })}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#4A2040] hover:text-[#B47373] transition-colors self-start cursor-pointer"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PACKAGES PREVIEW (BLUSH SECTION) */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F8E6E3]/65">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            scriptAccent="Transparent Investment"
            title="Curated Wedding Packages"
            subtitle="Thoughtfully structured USD tiers tailored to where you are in your planning timeline."
          />
          <FloralDivider />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mt-10 items-stretch">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-7 flex flex-col justify-between transition-shadow ${
                  pkg.recommended
                    ? 'bg-[#FFFAF5] border-2 border-[#C98B8B] shadow-md'
                    : 'bg-[#FFFAF5] border border-[#4A2040]/12 shadow-sm'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#7A6E74]">{pkg.timelineStart}</span>
                    {pkg.recommended && (
                      <span className="px-2.5 py-0.5 rounded-md bg-[#C9D5C0]/55 text-[#4A2040] font-medium">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#4A2040]">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[#7A6E74] mt-1">{pkg.subtitle}</p>
                  </div>
                  <p className="font-serif text-4xl font-semibold text-[#4A2040] tabular-nums">
                    {pkg.priceLabel}
                  </p>
                  <p className="text-sm text-[#7A6E74] leading-relaxed">{pkg.summary}</p>
                  <ul className="space-y-2 pt-3 border-t border-[#4A2040]/10">
                    {pkg.inclusions.slice(0, 4).map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-sm text-[#2B2329]">
                        <Check className="w-4 h-4 text-[#C98B8B] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-[#4A2040]/10 space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/contact', { prefill: { selectedPackage: pkg.name } })
                    }
                    className={`w-full py-3 px-5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      pkg.recommended
                        ? 'bg-[#C98B8B] hover:bg-[#B47373] text-white'
                        : 'bg-[#4A2040] hover:bg-[#3A1732] text-[#FFFAF5]'
                    }`}
                  >
                    Request a Quote
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/packages')}
                    className="w-full py-2 text-xs font-medium text-[#7A6E74] hover:text-[#4A2040] transition-colors cursor-pointer"
                  >
                    Compare Full Package Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SLIDER (IVORY SECTION) */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            scriptAccent="Kind Words"
            title="Loved by Couples Across the Country"
          />

          <div className="mt-10 bg-[#F8E6E3]/45 rounded-2xl p-6 sm:p-10 border border-[#4A2040]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 aspect-[3/4] rounded-xl overflow-hidden border border-[#4A2040]/10">
                <ResilientImage
                  src={currentTestimonial.image}
                  alt={currentTestimonial.couple}
                  className={`w-full h-full object-cover ${currentTestimonial.imagePosition ?? 'object-center'}`}
                  containerClassName="w-full h-full"
                  zoomOnHover={false}
                />
              </div>

              <div className="md:col-span-8 space-y-5">
                <div className="flex items-center gap-1 text-[#C98B8B]" aria-label="5 out of 5 stars">
                  {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C98B8B]" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="font-serif italic text-2xl sm:text-[1.7rem] text-[#4A2040] leading-snug">
                  “{currentTestimonial.quote}”
                </blockquote>
                <div className="text-sm">
                  <p className="font-semibold text-[#4A2040]">{currentTestimonial.couple}</p>
                  <p className="text-[#7A6E74]">
                    {currentTestimonial.venue} · {currentTestimonial.weddingDate}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#4A2040]/10">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setTestimonialIdx(
                          (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
                        )
                      }
                      aria-label="Previous couple review"
                      className="w-10 h-10 rounded-xl border border-[#4A2040]/20 flex items-center justify-center text-[#4A2040] hover:bg-[#FFFAF5] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                      }
                      aria-label="Next couple review"
                      className="w-10 h-10 rounded-xl border border-[#4A2040]/20 flex items-center justify-center text-[#4A2040] hover:bg-[#FFFAF5] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/testimonials')}
                    className="text-sm font-medium text-[#4A2040] hover:text-[#B47373] transition-colors cursor-pointer"
                  >
                    Read All Reviews →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM-STYLE PHOTO GRID (BLUSH SECTION) */}
      <section className="py-16 px-4 sm:px-6 bg-[#F8E6E3]/60">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p
                style={{ fontFamily: 'var(--font-script)' }}
                className="text-3xl text-[#C98B8B]"
              >
                Studio Moments
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#4A2040]">
                Follow {SITE_CONFIG.instagramHandle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFFAF5] border border-[#4A2040]/15 text-sm font-medium text-[#4A2040] hover:bg-[#FFFAF5]/80 transition-colors self-start cursor-pointer"
            >
              <Instagram className="w-4 h-4 text-[#C98B8B]" aria-hidden="true" />
              <span>Open Full Portfolio</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {PORTFOLIO_ITEMS.slice(0, 6).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('/portfolio')}
                aria-label={`View ${item.title} in portfolio`}
                className="group aspect-square rounded-xl overflow-hidden border border-[#4A2040]/10 cursor-pointer"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full object-cover ${item.imagePosition ?? 'object-center'}`}
                  containerClassName="w-full h-full"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LATEST BLOG POSTS & FINAL CTA BANNER */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              align="left"
              scriptAccent="The Wedding Journal"
              title="Planning Guides & Inspiration"
              subtitle="Practical US budgeting insights, floral seasonality, and relaxed timeline advice."
            />
            <button
              type="button"
              onClick={() => onNavigate('/blog')}
              className="text-sm font-medium text-[#4A2040] border-b border-[#C98B8B] pb-1 hover:text-[#B47373] transition-colors self-start cursor-pointer"
            >
              Visit Journal →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="group flex flex-col">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#4A2040]/10 mb-4">
                  <ResilientImage
                    src={post.coverImage}
                    alt={post.title}
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs text-[#7A6E74] mb-1.5">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#4A2040] leading-snug">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-[#7A6E74] leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/blog', { blogSlug: post.slug })}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#4A2040] hover:text-[#B47373] transition-colors self-start cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>

          {/* Final CTA Banner */}
          <div className="mt-20 rounded-2xl bg-[#4A2040] text-[#FFFAF5] p-8 sm:p-14 text-center space-y-5 shadow-xl">
            <p
              style={{ fontFamily: 'var(--font-script)' }}
              className="text-3xl sm:text-4xl text-[#F8E6E3]"
            >
              2026 & 2027 Dates Now Booking
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#FFFAF5] headline-balance max-w-2xl mx-auto">
              Let’s Plan Your Dream Wedding
            </h2>
            <p className="text-base text-[#FFFAF5]/85 max-w-xl mx-auto leading-relaxed">
              Schedule a complimentary 30-minute studio or video consultation to discuss your vision, venue shortlist, and tailored planning investment.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="px-7 py-3.5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium tracking-wide transition-colors cursor-pointer"
              >
                Check Your Wedding Date
              </button>
              <button
                type="button"
                onClick={onOpenChecklistModal}
                className="px-6 py-3.5 rounded-xl border border-[#FFFAF5]/30 hover:bg-[#FFFAF5]/10 text-[#FFFAF5] text-sm font-medium transition-colors cursor-pointer"
              >
                Get Free Planning Checklist
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
