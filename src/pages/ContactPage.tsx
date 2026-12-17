import React, { useState, useEffect } from 'react';
import { CheckCircle2, MapPin, Phone, Mail, Clock, CalendarCheck } from 'lucide-react';
import { SITE_CONFIG, SERVICES } from '../data/weddingData';
import {
  InquiryFormData,
  InquiryErrors,
  validateInquiryForm,
  formatUSPhone,
  checkDateAvailabilityStatus,
} from '../utils/planningLogic';
import { InquiryPrefill } from '../components/types';
import { PageBanner } from '../components/EditorialOrnaments';

interface ContactPageProps {
  prefill?: InquiryPrefill | null;
}

const BUDGET_OPTIONS = [
  '$30,000 – $50,000',
  '$50,000 – $85,000',
  '$85,000 – $140,000',
  '$140,000 – $225,000+',
];

const REFERRAL_OPTIONS = [
  'The Knot',
  'Zola',
  'Instagram',
  'Google Search',
  'Friend or Venue Referral',
  'Martha Stewart Weddings',
];

export const ContactPage: React.FC<ContactPageProps> = ({ prefill }) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    names: '',
    email: '',
    phone: '',
    weddingDate: prefill?.weddingDate ?? '',
    locationOrVenue: prefill?.locationOrVenue ?? '',
    guestCount: prefill?.guestCount ?? '150',
    budgetRange: '$50,000 – $85,000',
    servicesNeeded: prefill?.selectedService
      ? [prefill.selectedService]
      : prefill?.selectedPackage
        ? [prefill.selectedPackage]
        : ['Full-Service Planning & Design'],
    referralSource: 'Instagram',
    message: '',
  });

  useEffect(() => {
    if (!prefill) return;
    setFormData((prev) => ({
      ...prev,
      weddingDate: prefill.weddingDate ?? prev.weddingDate,
      locationOrVenue: prefill.locationOrVenue ?? prev.locationOrVenue,
      guestCount: prefill.guestCount ?? prev.guestCount,
      servicesNeeded: prefill.selectedService
        ? [prefill.selectedService]
        : prefill.selectedPackage
          ? [prefill.selectedPackage]
          : prev.servicesNeeded,
    }));
  }, [prefill]);

  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<InquiryFormData | null>(null);

  const availability = checkDateAvailabilityStatus(formData.weddingDate);

  const toggleService = (serviceName: string) => {
    setFormData((prev) => {
      const exists = prev.servicesNeeded.includes(serviceName);
      return {
        ...prev,
        servicesNeeded: exists
          ? prev.servicesNeeded.filter((s) => s !== serviceName)
          : [...prev.servicesNeeded, serviceName],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(formData);
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSubmittedRecord(formData);
    }
  };

  const serviceChoices = [
    ...SERVICES.map((s) => s.title),
    'Essential Coordination',
    'Signature Planning & Design',
    'Luxury Full-Service Atelier',
  ];
  const uniqueServiceChoices = Array.from(new Set(serviceChoices));

  return (
    <div>
      <PageBanner
        scriptAccent="Reserve Your Date"
        title="Begin Your Wedding Inquiry"
        subtitle="Share a few details about your celebration and we’ll respond within 24 business hours with availability and custom consultation times."
      />

      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Lead Capture Form */}
          <div className="lg:col-span-7">
            {submittedRecord ? (
              <div className="bg-[#F8E6E3]/50 rounded-2xl p-8 sm:p-10 border border-[#C9D5C0] space-y-5 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-[#C9D5C0]/60 flex items-center justify-center text-[#4A2040]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <p
                  style={{ fontFamily: 'var(--font-script)' }}
                  className="text-3xl text-[#C98B8B]"
                >
                  Thank You
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#4A2040]">
                  We Cannot Wait to Meet You, {submittedRecord.names}
                </h2>
                <p className="text-base text-[#2B2329] leading-relaxed">
                  Your inquiry for{' '}
                  <strong className="font-medium text-[#4A2040]">
                    {submittedRecord.weddingDate}
                  </strong>{' '}
                  ({submittedRecord.guestCount} guests
                  {submittedRecord.locationOrVenue ? ` · ${submittedRecord.locationOrVenue}` : ''})
                  has been received by our Austin planning desk. Evelyn or a senior producer will email{' '}
                  <span className="font-medium">{submittedRecord.email}</span> within one business day.
                </p>

                <div className="bg-[#FFFAF5] rounded-xl p-5 border border-[#4A2040]/10 text-sm space-y-1.5">
                  <p className="font-medium text-[#4A2040]">Summary Sent to Studio:</p>
                  <p className="text-[#7A6E74]">
                    Services: {submittedRecord.servicesNeeded.join(', ')}
                  </p>
                  <p className="text-[#7A6E74]">Estimated Budget: {submittedRecord.budgetRange}</p>
                  <p className="text-[#7A6E74]">Phone: {submittedRecord.phone}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-6 py-2.5 rounded-xl border border-[#4A2040]/20 text-sm font-medium text-[#4A2040] hover:bg-[#FFFAF5] transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#FFFAF5] rounded-2xl p-6 sm:p-8 border border-[#4A2040]/12 shadow-sm space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="inq-names" className="block text-xs font-medium text-[#4A2040] mb-1.5">
                      Couple Names *
                    </label>
                    <input
                      id="inq-names"
                      type="text"
                      value={formData.names}
                      onChange={(e) => setFormData({ ...formData, names: e.target.value })}
                      placeholder="e.g. Claire & Benjamin"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] focus:outline-none focus:border-[#C98B8B]"
                    />
                    {errors.names && <p className="mt-1 text-xs text-[#9E3B42]">{errors.names}</p>}
                  </div>

                  <div>
                    <label htmlFor="inq-email" className="block text-xs font-medium text-[#4A2040] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] focus:outline-none focus:border-[#C98B8B]"
                    />
                    {errors.email && <p className="mt-1 text-xs text-[#9E3B42]">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="inq-phone" className="block text-xs font-medium text-[#4A2040] mb-1.5">
                      US Phone Number *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: formatUSPhone(e.target.value) })
                      }
                      placeholder="(555) 123-4567"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] tabular-nums focus:outline-none focus:border-[#C98B8B]"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-[#9E3B42]">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="inq-date" className="block text-xs font-medium text-[#4A2040] mb-1.5">
                      Target Wedding Date *
                    </label>
                    <input
                      id="inq-date"
                      type="date"
                      value={formData.weddingDate}
                      onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] focus:outline-none focus:border-[#C98B8B]"
                    />
                    {errors.weddingDate && (
                      <p className="mt-1 text-xs text-[#9E3B42]">{errors.weddingDate}</p>
                    )}
                  </div>
                </div>

                {/* Live Date Availability Banner */}
                {availability.status !== 'empty' && (
                  <div
                    role="status"
                    className={`rounded-xl p-4 flex items-start gap-3 text-sm ${
                      availability.status === 'limited'
                        ? 'bg-[#F8E6E3] border border-[#C98B8B] text-[#4A2040]'
                        : 'bg-[#C9D5C0]/35 border border-[#C9D5C0] text-[#4A2040]'
                    }`}
                  >
                    <CalendarCheck className="w-5 h-5 shrink-0 mt-0.5 text-[#4A2040]" aria-hidden="true" />
                    <p>{availability.message}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="inq-venue" className="block text-xs font-medium text-[#4A2040] mb-1.5">
                      City or Venue Name
                    </label>
                    <input
                      id="inq-venue"
                      type="text"
                      value={formData.locationOrVenue}
                      onChange={(e) => setFormData({ ...formData, locationOrVenue: e.target.value })}
                      placeholder="Austin, TX or Venue"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] focus:outline-none focus:border-[#C98B8B]"
                    />
                  </div>

                  <div>
                    <label htmlFor="inq-guests" className="block text-xs font-medium text-[#4A2040] mb-1.5">
                      Est. Guest Count *
                    </label>
                    <input
                      id="inq-guests"
                      type="number"
                      min="2"
                      max="1000"
                      value={formData.guestCount}
                      onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] tabular-nums focus:outline-none focus:border-[#C98B8B]"
                    />
                    {errors.guestCount && (
                      <p className="mt-1 text-xs text-[#9E3B42]">{errors.guestCount}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="inq-budget" className="block text-xs font-medium text-[#4A2040] mb-1.5">
                      Total Wedding Budget (USD)
                    </label>
                    <select
                      id="inq-budget"
                      value={formData.budgetRange}
                      onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] focus:outline-none focus:border-[#C98B8B]"
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#4A2040] mb-2">
                    Services Needed *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {uniqueServiceChoices.map((svc) => {
                      const checked = formData.servicesNeeded.includes(svc);
                      return (
                        <label
                          key={svc}
                          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-sm cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#F8E6E3]/65 border-[#C98B8B] text-[#4A2040] font-medium'
                              : 'bg-white border-[#4A2040]/15 text-[#2B2329] hover:bg-[#F8E6E3]/25'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(svc)}
                            className="accent-[#4A2040] w-4 h-4"
                          />
                          <span className="truncate">{svc}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.servicesNeeded && (
                    <p className="mt-1 text-xs text-[#9E3B42]">{errors.servicesNeeded}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-referral" className="block text-xs font-medium text-[#4A2040] mb-1.5">
                    How Did You Hear About Us?
                  </label>
                  <select
                    id="inq-referral"
                    value={formData.referralSource}
                    onChange={(e) => setFormData({ ...formData, referralSource: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] focus:outline-none focus:border-[#C98B8B]"
                  >
                    {REFERRAL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-message" className="block text-xs font-medium text-[#4A2040] mb-1.5">
                    Tell Us About Your Engagement & Wedding Vision
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your favorite season, floral colors, rehearsal dinner plans, or any venue notes..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#4A2040]/20 bg-white text-sm text-[#2B2329] focus:outline-none focus:border-[#C98B8B]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium tracking-wide transition-colors cursor-pointer"
                >
                  Send Wedding Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Studio Info, Hours & Map Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F8E6E3]/55 rounded-2xl p-7 border border-[#4A2040]/10 space-y-5">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#4A2040]">
                Austin Design Studio
              </h2>
              <div className="space-y-3 text-sm text-[#2B2329]">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C98B8B] shrink-0 mt-1" aria-hidden="true" />
                  <span>{SITE_CONFIG.studioAddress}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C98B8B] shrink-0" aria-hidden="true" />
                  <a href={SITE_CONFIG.phoneHref} className="hover:text-[#4A2040] font-medium">
                    {SITE_CONFIG.phone}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C98B8B] shrink-0" aria-hidden="true" />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#4A2040]">
                    {SITE_CONFIG.email}
                  </a>
                </p>
              </div>

              <div className="pt-4 border-t border-[#4A2040]/10 space-y-2.5">
                <p className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#4A2040]">
                  <Clock className="w-4 h-4 text-[#C98B8B]" aria-hidden="true" />
                  <span>Studio Consultation Hours</span>
                </p>
                <ul className="space-y-1.5 text-sm">
                  {SITE_CONFIG.officeHours.map((row) => (
                    <li key={row.days} className="flex justify-between gap-4">
                      <span className="text-[#7A6E74]">{row.days}</span>
                      <span className="text-[#2B2329] font-medium text-right">{row.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Clean Architectural Studio Map Card */}
            <div className="bg-[#FFFAF5] rounded-2xl overflow-hidden border border-[#4A2040]/12 shadow-sm">
              <div className="p-6 bg-gradient-to-br from-[#F8E6E3]/60 via-[#FFFAF5] to-[#C9D5C0]/30 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-medium text-[#4A2040]">
                    South Congress · Austin, TX
                  </span>
                  <span className="text-xs text-[#7A6E74]">Parking Behind Suite 210</span>
                </div>
                <svg
                  viewBox="0 0 400 180"
                  className="w-full h-44 rounded-xl bg-[#FFFAF5] border border-[#4A2040]/10"
                  role="img"
                  aria-label="Stylized map showing Evelyn Rose Studio on South Congress Avenue in Austin, Texas"
                >
                  <path d="M0 45 H400 M0 115 H400 M95 0 V180 M210 0 V180 M325 0 V180" stroke="#4A2040" strokeOpacity="0.12" strokeWidth="1.5" />
                  <path d="M210 0 V180" stroke="#C98B8B" strokeOpacity="0.45" strokeWidth="6" />
                  <path d="M0 115 H400" stroke="#C9D5C0" strokeOpacity="0.6" strokeWidth="4" />
                  <circle cx="210" cy="92" r="10" fill="#4A2040" />
                  <circle cx="210" cy="92" r="18" fill="#C98B8B" fillOpacity="0.25" />
                  <text x="228" y="88" fill="#4A2040" fontSize="12" fontFamily="serif">
                    Evelyn Rose Studio
                  </text>
                  <text x="228" y="103" fill="#7A6E74" fontSize="9.5" fontFamily="sans-serif">
                    1408 S Congress Ave
                  </text>
                </svg>
                <p className="text-xs text-[#7A6E74]">
                  In-person tastings & floral consultations by appointment; Zoom sessions available nationwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
