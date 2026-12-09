import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PortfolioView } from './components/PortfolioView';
import { ExploreArchiveView } from './components/ExploreArchiveView';
import type { PortfolioSectionId, ViewMode } from './data/portfolio';

const TRACKED_SECTIONS: Exclude<PortfolioSectionId, 'top'>[] = [
  'projects',
  'experience',
  'about',
  'skills',
  'contact',
];

const PORTFOLIO_DESCRIPTION =
  'Portfolio and engineering archive for Harish V, showcasing full-stack web applications, AI-powered multi-agent systems, interactive algorithm visualizers, and internship projects.';
const EXPLORE_DESCRIPTION =
  'Explore full engineering archive of Harish V — filter across AI multi-agent systems, React & TypeScript applications, interactive algorithm visualizers, and internship builds.';

function parseLocationHash(): { view: ViewMode; sectionId: string } {
  if (typeof window === 'undefined') {
    return { view: 'portfolio', sectionId: 'top' };
  }
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === 'explore') {
    return { view: 'explore', sectionId: 'top' };
  }
  if (hash && hash !== 'top') {
    return { view: 'portfolio', sectionId: hash };
  }
  return { view: 'portfolio', sectionId: 'top' };
}

export default function App() {
  const initialRoute = parseLocationHash();
  const [currentView, setCurrentView] = useState<ViewMode>(initialRoute.view);
  const [activeSection, setActiveSection] = useState<PortfolioSectionId>(() => {
    const id = initialRoute.sectionId as PortfolioSectionId;
    return TRACKED_SECTIONS.includes(id as Exclude<PortfolioSectionId, 'top'>) ? id : 'top';
  });
  const pendingScrollSectionRef = useRef<string | null>(
    initialRoute.view === 'portfolio' && initialRoute.sectionId !== 'top'
      ? initialRoute.sectionId
      : null
  );

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Ignore storage access restrictions
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage access restrictions
      }
      return next;
    });
  };

  useEffect(() => {
    const nextTitle =
      currentView === 'explore'
        ? 'Explore Archive — Harish V'
        : 'Harish V — Software Developer Portfolio';
    const nextDesc = currentView === 'explore' ? EXPLORE_DESCRIPTION : PORTFOLIO_DESCRIPTION;

    document.title = nextTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', nextDesc);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', nextTitle);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', nextDesc);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute('content', nextTitle);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', nextDesc);
  }, [currentView]);

  const scrollToElementAfterMount = useCallback((sectionId: string, behavior: ScrollBehavior = 'smooth') => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior });
        }
      });
    });
  }, []);

  // Scroll to deep-linked section on initial load (e.g. /#projects or /#contact)
  useEffect(() => {
    if (currentView === 'portfolio' && pendingScrollSectionRef.current) {
      const target = pendingScrollSectionRef.current;
      pendingScrollSectionRef.current = null;
      scrollToElementAfterMount(target, 'auto');
    }
  }, [currentView, scrollToElementAfterMount]);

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

  // Restore view and scroll position on Back/Forward or hash change
  useEffect(() => {
    const syncFromLocation = () => {
      const { view, sectionId } = parseLocationHash();
      setCurrentView(view);

      if (view === 'explore') {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (!sectionId || sectionId === 'top') {
        setActiveSection('top');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (TRACKED_SECTIONS.includes(sectionId as Exclude<PortfolioSectionId, 'top'>)) {
        setActiveSection(sectionId as PortfolioSectionId);
      }
      pendingScrollSectionRef.current = sectionId;
      scrollToElementAfterMount(sectionId, 'smooth');
    };

    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, [scrollToElementAfterMount]);

  const handleNavigateView = (view: ViewMode, sectionId?: string) => {
    if (view === 'explore') {
      if (window.location.hash !== '#explore') {
        window.history.pushState({ view: 'explore' }, '', '#explore');
      }
      setCurrentView('explore');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const targetHash = sectionId && sectionId !== 'top' ? `#${sectionId}` : '';
    const nextUrl = targetHash || `${window.location.pathname}${window.location.search}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState({ view: 'portfolio', sectionId: sectionId ?? 'top' }, '', nextUrl);
    }

    setCurrentView('portfolio');

    if (!sectionId || sectionId === 'top') {
      setActiveSection('top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (TRACKED_SECTIONS.includes(sectionId as Exclude<PortfolioSectionId, 'top'>)) {
      setActiveSection(sectionId as PortfolioSectionId);
    }
    scrollToElementAfterMount(sectionId, 'smooth');
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Header
        currentView={currentView}
        activeSection={activeSection}
        onNavigateView={handleNavigateView}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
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
