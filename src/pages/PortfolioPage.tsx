import React, { useState, useEffect } from 'react';
import { Heart, X, ChevronLeft, ChevronRight, Play, Film } from 'lucide-react';
import { PORTFOLIO_ITEMS, GalleryCategory, PortfolioItem, IMAGES } from '../data/weddingData';
import { PageRoute } from '../components/types';
import { PageBanner, SectionHeading } from '../components/EditorialOrnaments';
import { ResilientImage } from '../components/ResilientImage';

interface PortfolioPageProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const FILTERS: GalleryCategory[] = ['All', 'Ceremony', 'Reception', 'Decor', 'Florals', 'Portraits'];

const WEDDING_FILMS = [
  {
    id: 'film-1',
    title: 'Claire & Benjamin — Autumn Conservatory Film',
    location: 'Austin, TX',
    duration: '04:18',
    poster: IMAGES.ceremonyGarden,
    chapters: ['Morning Letters & Espresso', 'Oak Canopy Vows', 'Candlelit Toasts & Jazz'],
    note: 'Captured on Super 8mm film and 4K cinema lenses with live ceremony vows and string quartet score.',
  },
  {
    id: 'film-2',
    title: 'Hannah & Lucas — Limestone Courtyard Weekend',
    location: 'Fredericksburg, TX',
    duration: '05:02',
    poster: IMAGES.venueEstate,
    chapters: ['Friday Welcome Aperitivo', 'Wildflower Golden Hour', 'Courtyard String Light Dancing'],
    note: 'Three-day Hill Country estate celebration highlighting sunset meadow portraits and late-night sparklers.',
  },
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  favorites,
  onToggleFavorite,
  onNavigate,
}) => {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory | 'Favorites'>('All');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const [activeFilm, setActiveFilm] = useState<(typeof WEDDING_FILMS)[number] | null>(null);

  const filteredItems =
    activeFilter === 'Favorites'
      ? PORTFOLIO_ITEMS.filter((item) => favorites.includes(item.id))
      : activeFilter === 'All'
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!lightboxItem && !activeFilm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        setActiveFilm(null);
      } else if (lightboxItem && e.key === 'ArrowRight') {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
      } else if (lightboxItem && e.key === 'ArrowLeft') {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, activeFilm, filteredItems]);

  return (
    <div>
      <PageBanner
        scriptAccent="Curated Galleries"
        title="Wedding Portfolio & Film Reels"
        subtitle="Filter by moment or floral detail, tap the heart icon to save inspiration for your consultation, and click any image for full-screen viewing."
      />

      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto">
          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-[#4A2040] text-[#FFFAF5]'
                    : 'bg-[#F8E6E3]/65 text-[#4A2040] hover:bg-[#F8E6E3]'
                }`}
              >
                {cat}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setActiveFilter('Favorites')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeFilter === 'Favorites'
                  ? 'bg-[#C98B8B] text-white'
                  : 'bg-[#F8E6E3]/65 text-[#4A2040] hover:bg-[#F8E6E3]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${
                  activeFilter === 'Favorites' ? 'fill-white' : 'text-[#C98B8B] fill-[#C98B8B]'
                }`}
                aria-hidden="true"
              />
              <span className="tabular-nums">Saved Favorites ({favorites.length})</span>
            </button>
          </div>

          {/* Empty Favorites State */}
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl bg-[#F8E6E3]/45 border border-[#4A2040]/10 p-12 text-center space-y-4 max-w-xl mx-auto">
              <Heart className="w-8 h-8 text-[#C98B8B] mx-auto" aria-hidden="true" />
              <h2 className="font-serif text-2xl text-[#4A2040]">No Saved Photos Yet</h2>
              <p className="text-sm text-[#7A6E74]">
                Tap the heart icon on any gallery photograph to collect your favorite floral palettes, ceremonies, and tablescapes before our consultation.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter('All')}
                className="px-5 py-2.5 rounded-xl bg-[#4A2040] text-[#FFFAF5] text-sm font-medium cursor-pointer"
              >
                Browse Full Gallery
              </button>
            </div>
          ) : (
            /* Masonry-style Responsive Grid */
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filteredItems.map((item) => {
                const isFav = favorites.includes(item.id);
                const aspectClass =
                  item.aspect === 'tall'
                    ? 'aspect-[3/4]'
                    : item.aspect === 'wide'
                      ? 'aspect-[16/10]'
                      : 'aspect-square';

                return (
                  <article
                    key={item.id}
                    className="break-inside-avoid group relative rounded-2xl overflow-hidden border border-[#4A2040]/10 bg-[#FFFAF5] shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      aria-label={`Open ${item.title} in full-screen gallery`}
                      className={`block w-full ${aspectClass} text-left cursor-pointer`}
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        className={`w-full h-full object-cover ${item.imagePosition ?? 'object-center'}`}
                        containerClassName="w-full h-full"
                      />
                    </button>

                    {/* Favorite Button */}
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(item.id)}
                      aria-label={
                        isFav ? `Remove ${item.title} from favorites` : `Save ${item.title} to favorites`
                      }
                      aria-pressed={isFav}
                      className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#FFFAF5]/92 backdrop-blur-sm border border-[#4A2040]/10 flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          isFav ? 'text-[#C98B8B] fill-[#C98B8B]' : 'text-[#4A2040]'
                        }`}
                      />
                    </button>

                    <div className="p-4 space-y-1">
                      <div className="flex items-center gap-2 text-xs text-[#7A6E74]">
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                      </div>
                      <h3 className="font-serif text-xl font-medium text-[#4A2040]">{item.title}</h3>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Cinema & Highlight Films Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F8E6E3]/65">
        <div className="max-w-6xl mx-auto space-y-10">
          <SectionHeading
            scriptAccent="Super 8mm & 4K Films"
            title="Highlight Wedding Films"
            subtitle="Experience the movement, live vows, and joyful energy of an Evelyn Rose celebration."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WEDDING_FILMS.map((film) => (
              <div
                key={film.id}
                className="group bg-[#FFFAF5] rounded-2xl overflow-hidden border border-[#4A2040]/10 shadow-sm"
              >
                <div className="relative aspect-video">
                  <ResilientImage
                    src={film.poster}
                    alt={film.title}
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-[#2B2329]/35 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setActiveFilm(film)}
                      aria-label={`Play highlight film preview: ${film.title}`}
                      className="w-16 h-16 rounded-full bg-[#FFFAF5]/95 hover:bg-white text-[#4A2040] flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Play className="w-6 h-6 fill-[#4A2040] ml-0.5" />
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#7A6E74]">
                    <span>{film.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{film.duration}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#4A2040]">{film.title}</h3>
                  <p className="text-sm text-[#7A6E74] leading-relaxed">{film.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-6 py-3 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Inquire About Photography & Film Coverage
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#2B2329]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Close photo lightbox"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[#FFFAF5]/15 hover:bg-[#FFFAF5]/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => {
                  const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
                  setLightboxItem(
                    filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length],
                  );
                }}
                aria-label="Previous gallery photo"
                className="hidden sm:flex absolute left-4 w-11 h-11 rounded-full bg-[#FFFAF5]/15 hover:bg-[#FFFAF5]/25 text-white items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
                  setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
                }}
                aria-label="Next gallery photo"
                className="hidden sm:flex absolute right-4 w-11 h-11 rounded-full bg-[#FFFAF5]/15 hover:bg-[#FFFAF5]/25 text-white items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="max-w-4xl w-full bg-[#FFFAF5] rounded-2xl overflow-hidden shadow-2xl">
            <div className="max-h-[68vh] overflow-hidden bg-[#2B2329]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[68vh] object-contain mx-auto"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#7A6E74]">
                  {lightboxItem.category} · {lightboxItem.location} · Photo by{' '}
                  {lightboxItem.photographer}
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#4A2040] mt-0.5">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[#2B2329]/85 mt-1">{lightboxItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => onToggleFavorite(lightboxItem.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#4A2040]/20 text-sm font-medium text-[#4A2040] hover:bg-[#F8E6E3]/50 shrink-0 cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    favorites.includes(lightboxItem.id)
                      ? 'text-[#C98B8B] fill-[#C98B8B]'
                      : 'text-[#4A2040]'
                  }`}
                />
                <span>{favorites.includes(lightboxItem.id) ? 'Saved' : 'Save Photo'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Film Preview Modal */}
      {activeFilm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFilm.title}
          className="fixed inset-0 z-50 bg-[#2B2329]/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-2xl bg-[#FFFAF5] rounded-2xl overflow-hidden shadow-2xl border border-[#4A2040]/15">
            <div className="relative aspect-video bg-[#2B2329]">
              <img
                src={activeFilm.poster}
                alt={activeFilm.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B2329]/85 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <div className="flex items-center gap-2 text-xs text-[#F8E6E3] mb-1">
                  <Film className="w-4 h-4" aria-hidden="true" />
                  <span>Studio Cinema Reel · {activeFilm.duration}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl">{activeFilm.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveFilm(null)}
                aria-label="Close film preview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#2B2329]/60 text-white flex items-center justify-center hover:bg-[#2B2329] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-[#2B2329]/90 leading-relaxed">{activeFilm.note}</p>
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-[#4A2040] mb-2">
                  Reel Chapters
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeFilm.chapters.map((ch, idx) => (
                    <span
                      key={ch}
                      className="text-xs text-[#4A2040] bg-[#F8E6E3]/70 px-3 py-1.5 rounded-lg"
                    >
                      0{idx + 1}. {ch}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilm(null);
                    onNavigate('/contact');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium cursor-pointer"
                >
                  Book Our Film Team
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
