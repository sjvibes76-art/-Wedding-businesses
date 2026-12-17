import React, { useState, useEffect, useCallback } from 'react';
import { SITE_CONFIG } from './data/weddingData';
import { PageRoute, InquiryPrefill, NavigateOptions } from './components/types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingActions, NewsletterPopup } from './components/FloatingActions';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PackagesPage } from './pages/PackagesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { RealWeddingsPage } from './pages/RealWeddingsPage';
import { VenuesPage } from './pages/VenuesPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { BlogPage } from './pages/BlogPage';
import { PlanningToolsPage } from './pages/PlanningToolsPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': `${SITE_CONFIG.businessName} – ${SITE_CONFIG.tagline}`,
  '/about': `About & Team | ${SITE_CONFIG.businessName}`,
  '/services': `Wedding Planning & Floral Services | ${SITE_CONFIG.businessName}`,
  '/packages': `Packages & USD Pricing | ${SITE_CONFIG.businessName}`,
  '/portfolio': `Wedding Portfolio & Films | ${SITE_CONFIG.businessName}`,
  '/real-weddings': `Real Weddings | ${SITE_CONFIG.businessName}`,
  '/venues': `Preferred Estates & Venues | ${SITE_CONFIG.businessName}`,
  '/testimonials': `Couple Reviews | ${SITE_CONFIG.businessName}`,
  '/blog': `Wedding Journal & Guides | ${SITE_CONFIG.businessName}`,
  '/planning-tools': `Budget Calculator & Checklist | ${SITE_CONFIG.businessName}`,
  '/faq': `Frequently Asked Questions | ${SITE_CONFIG.businessName}`,
  '/contact': `Check Your Date & Inquire | ${SITE_CONFIG.businessName}`,
  '/legal': `Privacy Policy & CCPA Notice | ${SITE_CONFIG.businessName}`,
};

function parseRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return '/';
  const validRoutes: PageRoute[] = [
    '/about',
    '/services',
    '/packages',
    '/portfolio',
    '/real-weddings',
    '/venues',
    '/testimonials',
    '/blog',
    '/planning-tools',
    '/faq',
    '/contact',
    '/legal',
  ];
  return validRoutes.includes(raw as PageRoute) ? (raw as PageRoute) : '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(null);
  const [activeWeddingSlug, setActiveWeddingSlug] = useState<string | null>(null);
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(null);
  const [checklistModalOpen, setChecklistModalOpen] = useState(false);
  const [popupHandledThisVisit, setPopupHandledThisVisit] = useState(false);

  // Saved Favorites (Local State + localStorage)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem('erw_gallery_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('erw_gallery_favorites', JSON.stringify(favorites));
    } catch {
      // Ignore private browsing storage error
    }
  }, [favorites]);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  // Update browser title & sync hash navigation
  useEffect(() => {
    document.title = ROUTE_TITLES[route] ?? ROUTE_TITLES['/'];
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Newsletter Checklist Popup: once per visit (React state only), trigger at ~40% scroll OR 20s, whichever comes first
  useEffect(() => {
    if (popupHandledThisVisit) return;

    const triggerOnce = () => {
      setPopupHandledThisVisit(true);
      setChecklistModalOpen(true);
    };

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= 0.4) {
        triggerOnce();
      }
    };

    const timer = window.setTimeout(triggerOnce, 20000);

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [popupHandledThisVisit]);

  const navigate = useCallback((targetRoute: PageRoute, opts?: NavigateOptions) => {
    if (opts?.prefill) {
      setInquiryPrefill(opts.prefill);
    }
    setActiveWeddingSlug(opts?.weddingSlug ?? null);
    setActiveBlogSlug(opts?.blogSlug ?? null);

    setRoute(targetRoute);
    window.location.hash = targetRoute === '/' ? '' : targetRoute;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    switch (route) {
      case '/':
        return (
          <HomePage
            onNavigate={navigate}
            onOpenChecklistModal={() => setChecklistModalOpen(true)}
          />
        );
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/services':
        return <ServicesPage onNavigate={navigate} />;
      case '/packages':
        return <PackagesPage onNavigate={navigate} />;
      case '/portfolio':
        return (
          <PortfolioPage
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onNavigate={navigate}
          />
        );
      case '/real-weddings':
        return (
          <RealWeddingsPage
            selectedSlug={activeWeddingSlug}
            onSelectSlug={setActiveWeddingSlug}
            onNavigate={navigate}
          />
        );
      case '/venues':
        return <VenuesPage onNavigate={navigate} />;
      case '/testimonials':
        return <TestimonialsPage onNavigate={navigate} />;
      case '/blog':
        return (
          <BlogPage
            selectedSlug={activeBlogSlug}
            onSelectSlug={setActiveBlogSlug}
            onOpenChecklistModal={() => setChecklistModalOpen(true)}
          />
        );
      case '/planning-tools':
        return <PlanningToolsPage onNavigate={navigate} />;
      case '/faq':
        return <FaqPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage prefill={inquiryPrefill} />;
      case '/legal':
        return <LegalPage />;
      default:
        return (
          <HomePage
            onNavigate={navigate}
            onOpenChecklistModal={() => setChecklistModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFAF5] text-[#2B2329] pb-16 md:pb-0">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        favoritesCount={favorites.length}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer
        onNavigate={navigate}
        onOpenChecklistModal={() => setChecklistModalOpen(true)}
      />

      <FloatingActions currentRoute={route} onNavigate={navigate} />

      <NewsletterPopup
        isOpen={checklistModalOpen}
        onClose={() => {
          setChecklistModalOpen(false);
          setPopupHandledThisVisit(true);
        }}
        onSubmitSuccess={() => setPopupHandledThisVisit(true)}
        onNavigate={(r) => navigate(r)}
      />
    </div>
  );
}
