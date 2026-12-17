import React, { useState } from 'react';
import { MapPin, Users, Compass, X, Check } from 'lucide-react';
import { VENUES, VenuePartner } from '../data/weddingData';
import { PageRoute, NavigateOptions } from '../components/types';
import { PageBanner } from '../components/EditorialOrnaments';
import { ResilientImage } from '../components/ResilientImage';

interface VenuesPageProps {
  onNavigate: (route: PageRoute, opts?: NavigateOptions) => void;
}

export const VenuesPage: React.FC<VenuesPageProps> = ({ onNavigate }) => {
  const [tourVenue, setTourVenue] = useState<VenuePartner | null>(null);

  return (
    <div>
      <PageBanner
        scriptAccent="Preferred Venues"
        title="Historic Estates & Glass Conservatories"
        subtitle="Tour our flagship Austin partner estate and curated destination properties across Texas, California, and the Carolinas."
      />

      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto space-y-12">
          {VENUES.map((venue) => (
            <article
              key={venue.id}
              className="rounded-2xl overflow-hidden border border-[#4A2040]/12 bg-[#FFFAF5] shadow-sm grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto min-h-[300px]">
                <ResilientImage
                  src={venue.image}
                  alt={venue.name}
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-9 space-y-5 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7A6E74]">
                    <span>{venue.type}</span>
                    <span className="font-semibold text-[#4A2040] tabular-nums">
                      Site Fee From {venue.startingRental}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-medium text-[#4A2040]">{venue.name}</h2>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-[#7A6E74]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#C98B8B]" aria-hidden="true" />
                      {venue.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Users className="w-4 h-4 text-[#C98B8B]" aria-hidden="true" />
                      Up to {venue.seatedCapacity} seated · {venue.cocktailCapacity} cocktail
                    </span>
                  </div>
                  <p className="text-sm text-[#2B2329]/85 leading-relaxed pt-1">
                    {venue.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {venue.highlights.map((hl) => (
                      <div key={hl} className="flex items-center gap-2 text-xs text-[#4A2040]">
                        <Check className="w-3.5 h-3.5 text-[#C98B8B] shrink-0" aria-hidden="true" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-[#4A2040]/10">
                  <button
                    type="button"
                    onClick={() => setTourVenue(venue)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#4A2040]/20 text-sm font-medium text-[#4A2040] hover:bg-[#F8E6E3]/50 transition-colors cursor-pointer"
                  >
                    <Compass className="w-4 h-4 text-[#C98B8B]" aria-hidden="true" />
                    <span>Explore Virtual Tour & Spaces</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/contact', { prefill: { locationOrVenue: venue.name } })
                    }
                    className="px-5 py-2.5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    Inquire About This Venue
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Virtual Tour Space Modal */}
      {tourVenue && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="virtual-tour-title"
          className="fixed inset-0 z-50 bg-[#2B2329]/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-2xl bg-[#FFFAF5] rounded-2xl overflow-hidden shadow-2xl border border-[#4A2040]/15">
            <div className="relative h-64">
              <img
                src={tourVenue.image}
                alt={tourVenue.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setTourVenue(null)}
                aria-label="Close virtual tour"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#2B2329]/70 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs text-[#C98B8B] font-medium uppercase tracking-wider">
                  Interactive Space Walkthrough
                </p>
                <h3 id="virtual-tour-title" className="font-serif text-3xl text-[#4A2040] mt-1">
                  {tourVenue.name}
                </h3>
              </div>

              <div className="space-y-3">
                {tourVenue.spaces.map((sp) => (
                  <div
                    key={sp.name}
                    className="rounded-xl bg-[#F8E6E3]/50 p-4 border border-[#4A2040]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-serif text-xl font-medium text-[#4A2040]">{sp.name}</p>
                      <p className="text-xs text-[#7A6E74]">{sp.notes}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#4A2040] tabular-nums shrink-0">
                      {sp.capacity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setTourVenue(null)}
                  className="px-4 py-2.5 rounded-xl border border-[#4A2040]/20 text-sm text-[#4A2040] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = tourVenue.name;
                    setTourVenue(null);
                    onNavigate('/contact', { prefill: { locationOrVenue: name } });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium cursor-pointer"
                >
                  Schedule Private Site Walk
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
