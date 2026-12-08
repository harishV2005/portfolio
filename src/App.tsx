import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PortfolioView } from './components/PortfolioView';
import { ExploreArchiveView } from './components/ExploreArchiveView';
import type { PortfolioSectionId, ViewMode } from './data/portfolio';

const TRACKED_SECTIONS: Exclude<PortfolioSectionId, 'top'>[] = [
  'about',
  'skills',
  'experience',
  'projects',
  'contact',
];

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#explore') {
      return 'explore';
    }
    return 'portfolio';
  });

  const [activeSection, setActiveSection] = useState<PortfolioSectionId>('top');

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access restrictions
    }
  }, [isDark]);

  useEffect(() => {
    document.title =
      currentView === 'explore'
        ? 'Explore Archive — HARISH V'
        : 'HARISH V — Software Developer Portfolio';
  }, [currentView]);

  useEffect(() => {
    if (currentView !== 'portfolio') return;

    const handleScrollTop = () => {
      if (window.scrollY < 180) {
        setActiveSection('top');
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as PortfolioSectionId);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleScrollTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, [currentView]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#explore') {
        setCurrentView('explore');
      } else if (window.location.hash === '' || window.location.hash === '#top') {
        setCurrentView('portfolio');
        setActiveSection('top');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigateView = (view: ViewMode, sectionId?: string) => {
    setCurrentView(view);
    if (view === 'explore') {
      window.history.replaceState(null, '', '#explore');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetHash = sectionId && sectionId !== 'top' ? `#${sectionId}` : '';
    window.history.replaceState(null, '', targetHash || window.location.pathname);

    if (!sectionId || sectionId === 'top') {
      setActiveSection('top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActiveSection(sectionId as PortfolioSectionId);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Header
        currentView={currentView}
        activeSection={activeSection}
        onNavigateView={handleNavigateView}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      {currentView === 'portfolio' ? (
        <PortfolioView onNavigateView={handleNavigateView} />
      ) : (
        <ExploreArchiveView />
      )}

      <Footer onNavigateView={handleNavigateView} />
    </div>
  );
}
