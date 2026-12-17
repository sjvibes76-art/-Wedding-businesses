import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Heart } from 'lucide-react';
import { SITE_CONFIG } from '../data/weddingData';
import { PageRoute, NavigateOptions } from './types';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, opts?: NavigateOptions) => void;
  favoritesCount: number;
}

interface NavGroup {
  label: string;
  route: PageRoute;
  children?: { label: string; route: PageRoute }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'About',
    route: '/about',
    children: [
      { label: 'Our Story & Team', route: '/about' },
      { label: 'Preferred Venues', route: '/venues' },
      { label: 'Couple Reviews', route: '/testimonials' },
      { label: 'Common Questions', route: '/faq' },
    ],
  },
  {
    label: 'Services',
    route: '/services',
    children: [
      { label: 'Planning & Florals', route: '/services' },
      { label: 'Packages & Pricing', route: '/packages' },
    ],
  },
  {
    label: 'Portfolio',
    route: '/portfolio',
    children: [
      { label: 'Photo & Film Gallery', route: '/portfolio' },
      { label: 'Real Weddings', route: '/real-weddings' },
    ],
  },
  {
    label: 'Planning Tools',
    route: '/planning-tools',
  },
  {
    label: 'Journal',
    route: '/blog',
  },
];

export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate, favoritesCount }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = (route: PageRoute) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route);
  };

  const isGroupActive = (group: NavGroup) => {
    if (currentRoute === group.route) return true;
    return group.children?.some((child) => child.route === currentRoute) ?? false;
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-[#FFFAF5]/95 backdrop-blur-md border-b border-[#4A2040]/10"
    >
      {/* Strict 3-zone Top Bar Contract separated by gap-8 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-serif text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-[#4A2040] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity"
        >
          {SITE_CONFIG.shortWordmark}
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_GROUPS.map((group) => {
            const active = isGroupActive(group);
            if (!group.children) {
              return (
                <a
                  key={group.label}
                  href={`#${group.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(group.route);
                  }}
                  className={`text-sm font-medium tracking-wide whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'text-[#4A2040] border-[#C98B8B]'
                      : 'text-[#2B2329]/85 border-transparent hover:text-[#4A2040] hover:border-[#C98B8B]/50'
                  }`}
                >
                  {group.label}
                </a>
              );
            }

            const isOpen = openDropdown === group.label;
            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                  className={`flex items-center gap-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'text-[#4A2040] border-[#C98B8B]'
                      : 'text-[#2B2329]/85 border-transparent hover:text-[#4A2040]'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-2 w-56 z-50">
                    <div className="bg-[#FFFAF5] rounded-xl shadow-lg border border-[#4A2040]/12 py-2">
                      {group.children.map((child) => (
                        <a
                          key={child.route}
                          href={`#${child.route}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(child.route);
                          }}
                          className={`block px-4 py-2.5 text-sm transition-colors ${
                            currentRoute === child.route
                              ? 'bg-[#F8E6E3]/60 text-[#4A2040] font-medium'
                              : 'text-[#2B2329] hover:bg-[#F8E6E3]/40 hover:text-[#4A2040]'
                          }`}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA Action (+ mobile menu button on smaller screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors shadow-sm cursor-pointer"
          >
            Check Your Date
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#4A2040] hover:bg-[#F8E6E3]/60 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFAF5] border-t border-[#4A2040]/10 max-h-[82vh] overflow-y-auto px-5 py-5 space-y-5 shadow-xl">
          <div className="grid grid-cols-1 gap-1">
            {[
              { label: 'Home', route: '/' as PageRoute },
              { label: 'About Us & Team', route: '/about' as PageRoute },
              { label: 'Services & Process', route: '/services' as PageRoute },
              { label: 'Packages & Pricing', route: '/packages' as PageRoute },
              { label: `Portfolio Gallery${favoritesCount > 0 ? ` (${favoritesCount} Saved)` : ''}`, route: '/portfolio' as PageRoute },
              { label: 'Real Weddings', route: '/real-weddings' as PageRoute },
              { label: 'Preferred Venues', route: '/venues' as PageRoute },
              { label: 'Couple Testimonials', route: '/testimonials' as PageRoute },
              { label: 'Planning Tools & Budget', route: '/planning-tools' as PageRoute },
              { label: 'Wedding Journal', route: '/blog' as PageRoute },
              { label: 'Frequently Asked Questions', route: '/faq' as PageRoute },
              { label: 'Privacy & Legal (US / CCPA)', route: '/legal' as PageRoute },
            ].map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-base flex items-center justify-between transition-colors ${
                  currentRoute === item.route
                    ? 'bg-[#F8E6E3] text-[#4A2040] font-medium'
                    : 'text-[#2B2329] hover:bg-[#F8E6E3]/50'
                }`}
              >
                <span>{item.label}</span>
                {item.route === '/portfolio' && favoritesCount > 0 && (
                  <Heart className="w-4 h-4 text-[#C98B8B] fill-[#C98B8B]" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#4A2040]/10">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className="w-full py-3 px-5 rounded-xl bg-[#C98B8B] hover:bg-[#B47373] text-white font-medium text-base transition-colors"
            >
              Check Your Date
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
