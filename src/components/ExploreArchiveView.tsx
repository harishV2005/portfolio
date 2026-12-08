import { useMemo, useState } from 'react';
import { ARCHIVE_WORKS, type ArchiveCategory, type ArchiveWork } from '../data/portfolio';
import { ProjectDetailModal } from './ProjectDetailModal';

type SortOption = 'featured' | 'newest' | 'az';

const FILTER_OPTIONS: { id: ArchiveCategory; desktopLabel: string; mobileLabel: string }[] = [
  { id: 'all', desktopLabel: 'All (5)', mobileLabel: 'All (5)' },
  { id: 'ai', desktopLabel: 'AI & Machine Learning', mobileLabel: 'AI & ML' },
  { id: 'web', desktopLabel: 'React & TypeScript', mobileLabel: 'React' },
  { id: 'algorithms', desktopLabel: 'Algorithms & CS', mobileLabel: 'Algorithms' },
  { id: 'internship', desktopLabel: 'Internship Work', mobileLabel: 'Internships' },
];

function getBadgeClasses(tone: ArchiveWork['badgeTone']) {
  switch (tone) {
    case 'lime':
      return 'bg-accent-lime text-on-accent-lime';
    case 'cobalt':
      return 'bg-accent-cobalt text-on-accent-cobalt';
    case 'dark':
      return 'bg-dark-surface-container-high text-dark-on-surface';
    case 'terracotta':
      return 'bg-accent-terracotta text-on-accent-terracotta';
  }
}

export function ExploreArchiveView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<ArchiveCategory>('all');
  const [sortMode, setSortMode] = useState<SortOption>('featured');
  const [selectedWork, setSelectedWork] = useState<ArchiveWork | null>(null);

  const filteredWorks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matches = ARCHIVE_WORKS.filter((work) => {
      const matchCat =
        activeFilter === 'all' || work.categories.includes(activeFilter);
      const haystack = `${work.title} ${work.kicker} ${work.stack.join(' ')} ${work.searchKeywords}`.toLowerCase();
      const matchQuery = !q || haystack.includes(q);
      return matchCat && matchQuery;
    });

    if (sortMode === 'az') {
      return [...matches].sort((a, b) => a.subtitle.localeCompare(b.subtitle));
    }
    if (sortMode === 'newest') {
      return [...matches].sort((a, b) => b.year - a.year);
    }
    return matches;
  }, [searchQuery, activeFilter, sortMode]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveFilter('all');
    setSortMode('featured');
  };

  const countDisplay = String(filteredWorks.length).padStart(2, '0');

  return (
    <main id="main-content" className="flex-1">
      {/* Editorial Page Header */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-8 pb-6 md:pt-14 md:pb-10 border-b border-light-outline dark:border-dark-outline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-3 md:gap-4">
            <span className="font-mono text-mono-sm text-accent-cobalt dark:text-accent-lime">
              Engineering Archive
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Explore engineering work &amp; technical experiments.
            </h1>
            <p className="font-body text-body-sm md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
              Filter across full-stack applications, AI-powered multi-agent systems, interactive
              algorithm tools, and internship builds.
            </p>
          </div>
          <div className="hidden lg:flex lg:col-span-4 justify-end items-baseline gap-3">
            <span className="font-display text-display-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {countDisplay}
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Indexed Projects
            </span>
          </div>
        </div>
      </section>

      {/* Search & Filter Control Bar */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-5 md:py-8 border-b border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <label htmlFor="explore-search" className="sr-only">
              Search projects, technologies, or domains
            </label>
            <span
              className="material-symbols-outlined text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 md:left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="explore-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project, stack (React, Java, Python, Gemini)..."
              className="w-full pl-11 md:pl-12 pr-4 py-2.5 md:py-3 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body text-body-sm md:text-body-md placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cobalt focus:border-light-on-surface dark:focus:border-dark-on-surface"
            />
          </div>

          {/* Sort Select */}
          <div className="md:col-span-3 flex items-center justify-between md:justify-start gap-3">
            <label
              htmlFor="explore-sort"
              className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
            >
              Sort
            </label>
            <select
              id="explore-sort"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortOption)}
              className="w-full py-2 md:py-3 px-3 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cobalt focus:border-light-on-surface"
            >
              <option value="featured">Featured Order</option>
              <option value="newest">Newest First</option>
              <option value="az">Title A–Z</option>
            </select>
          </div>

          {/* Result Status */}
          <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              Showing {filteredWorks.length} of {ARCHIVE_WORKS.length} works
            </span>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div
          className="flex flex-wrap items-center gap-2 md:gap-2.5 mt-4 md:mt-6"
          role="group"
          aria-label="Filter by category"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setActiveFilter(option.id)}
                aria-pressed={active}
                className={`min-h-[40px] md:min-h-0 px-3 md:px-3.5 py-1.5 rounded-sm border font-mono text-mono-sm transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cobalt ${
                  active
                    ? 'border-light-on-surface dark:border-dark-on-surface bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface'
                    : 'border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface'
                }`}
              >
                <span className="hidden sm:inline">{option.desktopLabel}</span>
                <span className="sm:hidden">{option.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Results Grid */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-8 md:py-14">
        {filteredWorks.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-stretch">
            {filteredWorks.map((work) => {
              if (work.cardVariant === 'wide') {
                return (
                  <article
                    key={work.id}
                    className="lg:col-span-12 p-5 md:p-7 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-6"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-center">
                      <div className="lg:col-span-8 flex flex-col gap-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {work.kicker}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-sm font-mono text-mono-sm ${getBadgeClasses(work.badgeTone)}`}
                          >
                            {work.badge}
                          </span>
                        </div>
                        <h2 className="font-headline text-title-lg md:text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                          {work.title}
                        </h2>
                        <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {work.description}
                        </p>
                      </div>
                      <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
                        {work.metrics && (
                          <div className="flex flex-wrap items-center gap-2 font-mono text-mono-sm tabular-nums">
                            {work.metrics.map((m) => (
                              <span
                                key={m.label}
                                className={`px-3 py-1.5 rounded-sm ${
                                  m.highlight
                                    ? 'bg-accent-lime text-on-accent-lime font-semibold'
                                    : 'bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline'
                                }`}
                              >
                                {m.label}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedWork(work)}
                            className="px-3.5 py-2 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm hover:border-light-on-surface transition-colors cursor-pointer"
                          >
                            Details
                          </button>
                          {work.liveUrl && (
                            <a
                              href={work.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-accent-lime text-on-accent-lime font-mono text-mono-sm font-semibold hover:opacity-90 transition-opacity"
                            >
                              <span>Live Demo</span>
                              <span
                                className="material-symbols-outlined text-body-md"
                                aria-hidden="true"
                              >
                                arrow_outward
                              </span>
                            </a>
                          )}
                          <a
                            href={work.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-accent-cobalt text-on-accent-cobalt font-mono text-mono-sm hover:opacity-90 transition-opacity"
                          >
                            <span>View Repository</span>
                            <span
                              className="material-symbols-outlined text-body-md"
                              aria-hidden="true"
                            >
                              arrow_outward
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              }

              if (work.cardVariant === 'agri') {
                return (
                  <article
                    key={work.id}
                    className="lg:col-span-6 p-5 md:p-7 rounded-md bg-agri-surface border border-light-outline text-light-on-surface flex flex-col justify-between gap-5 md:gap-6"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-mono-sm text-agri-green font-semibold">
                          {work.kicker}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-sm font-mono text-mono-sm ${getBadgeClasses(work.badgeTone)}`}
                        >
                          {work.badge}
                        </span>
                      </div>
                      <h2 className="font-headline text-title-lg md:text-headline-sm text-light-on-surface">
                        {work.title}
                      </h2>
                      <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                        {work.description}
                      </p>
                    </div>
                    <div className="flex flex-col gap-4 pt-4 border-t border-light-outline">
                      <div className="flex flex-wrap gap-1.5 font-mono text-mono-sm">
                        {work.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-sm bg-light-surface border border-light-outline"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {work.liveUrl && (
                            <a
                              href={work.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-light-on-surface text-light-surface font-mono text-mono-sm font-semibold hover:opacity-90 transition-opacity"
                            >
                              <span>Live Demo</span>
                              <span
                                className="material-symbols-outlined text-body-md"
                                aria-hidden="true"
                              >
                                arrow_outward
                              </span>
                            </a>
                          )}
                          <a
                            href={work.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-agri-green text-light-surface font-mono text-mono-sm hover:opacity-90 transition-opacity"
                          >
                            <span>View Repository</span>
                            <span
                              className="material-symbols-outlined text-body-md"
                              aria-hidden="true"
                            >
                              arrow_outward
                            </span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setSelectedWork(work)}
                            className="px-3.5 py-2 rounded-sm border border-light-outline bg-light-surface text-light-on-surface font-mono text-mono-sm hover:border-agri-green transition-colors cursor-pointer"
                          >
                            Details
                          </button>
                        </div>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant">
                          {work.footerMeta}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              }

              if (work.cardVariant === 'dark') {
                return (
                  <article
                    key={work.id}
                    className="lg:col-span-6 p-5 md:p-7 rounded-md bg-dark-surface text-dark-on-surface border border-dark-outline flex flex-col justify-between gap-5 md:gap-6"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-mono-sm text-accent-lime">
                          {work.kicker}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-sm font-mono text-mono-sm ${getBadgeClasses(work.badgeTone)}`}
                        >
                          {work.badge}
                        </span>
                      </div>
                      <h2 className="font-headline text-title-lg md:text-headline-sm text-dark-on-surface">
                        {work.title}
                      </h2>
                      <p className="font-body text-body-sm md:text-body-md text-dark-on-surface-variant">
                        {work.description}
                      </p>
                    </div>
                    <div className="flex flex-col gap-4 pt-4 border-t border-dark-outline">
                      <div className="flex flex-wrap gap-1.5 font-mono text-mono-sm">
                        {work.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-sm bg-dark-surface-container border border-dark-outline"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {work.liveUrl && (
                            <a
                              href={work.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-accent-lime text-on-accent-lime font-mono text-mono-sm font-semibold hover:opacity-90 transition-opacity"
                            >
                              <span>Live Demo</span>
                              <span
                                className="material-symbols-outlined text-body-md"
                                aria-hidden="true"
                              >
                                arrow_outward
                              </span>
                            </a>
                          )}
                          <a
                            href={work.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-sm font-mono text-mono-sm font-semibold transition-opacity ${
                              work.liveUrl
                                ? 'border border-dark-outline bg-dark-surface-container text-dark-on-surface hover:border-accent-lime'
                                : 'bg-accent-lime text-on-accent-lime hover:opacity-90'
                            }`}
                          >
                            <span>View Repository</span>
                            <span
                              className="material-symbols-outlined text-body-md"
                              aria-hidden="true"
                            >
                              arrow_outward
                            </span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setSelectedWork(work)}
                            className="px-3.5 py-2 rounded-sm border border-dark-outline bg-dark-surface-container text-dark-on-surface font-mono text-mono-sm hover:border-accent-lime transition-colors cursor-pointer"
                          >
                            Details
                          </button>
                        </div>
                        <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                          {work.footerMeta}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              }

              const isInternship = work.id === 'parkease';
              return (
                <article
                  key={work.id}
                  className="lg:col-span-6 p-5 md:p-7 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-5 md:gap-6"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {work.kicker}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-sm font-mono text-mono-sm ${getBadgeClasses(work.badgeTone)}`}
                      >
                        {work.badge}
                      </span>
                    </div>
                    <h2 className="font-headline text-title-lg md:text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                      {work.title}
                    </h2>
                    <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {work.description}
                    </p>
                  </div>
                  <div className="flex flex-col gap-4 pt-4 border-t border-light-outline dark:border-dark-outline">
                    <div className="flex flex-wrap gap-1.5 font-mono text-mono-sm">
                      {work.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {work.liveUrl && (
                          <a
                            href={work.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime font-mono text-mono-sm font-semibold hover:opacity-90 transition-opacity"
                          >
                            <span>Live Demo</span>
                            <span
                              className="material-symbols-outlined text-body-md"
                              aria-hidden="true"
                            >
                              arrow_outward
                            </span>
                          </a>
                        )}
                        <a
                          href={work.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-sm font-mono text-mono-sm hover:opacity-90 transition-opacity ${
                            isInternship
                              ? 'bg-accent-cobalt text-on-accent-cobalt'
                              : 'bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface'
                          }`}
                        >
                          <span>View Repository</span>
                          <span
                            className="material-symbols-outlined text-body-md"
                            aria-hidden="true"
                          >
                            arrow_outward
                          </span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSelectedWork(work)}
                          className="px-3.5 py-2 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm hover:border-light-on-surface transition-colors cursor-pointer"
                        >
                          Details
                        </button>
                      </div>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {work.footerMeta}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-12 md:py-16 px-6 md:px-8 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-low text-center flex flex-col items-center gap-4">
            <span
              className="material-symbols-outlined text-headline-lg text-light-on-surface-variant dark:text-dark-on-surface-variant"
              aria-hidden="true"
            >
              search_off
            </span>
            <h3 className="font-headline text-title-lg md:text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              No matching work found
            </h3>
            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
              Try clearing your search query or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="px-5 py-2.5 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface font-mono text-label-lg uppercase cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      <ProjectDetailModal work={selectedWork} onClose={() => setSelectedWork(null)} />
    </main>
  );
}
