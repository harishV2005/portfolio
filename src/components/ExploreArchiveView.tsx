import { useMemo, useState } from 'react';
import { Search, SearchX } from 'lucide-react';
import { ARCHIVE_WORKS, type ArchiveCategory, type ArchiveWork } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';

type SortOption = 'featured' | 'newest' | 'az';

const FILTER_BASE: { id: ArchiveCategory; desktopLabel: string; mobileLabel: string }[] = [
  { id: 'all', desktopLabel: 'All', mobileLabel: 'All' },
  { id: 'ai', desktopLabel: 'AI & ML', mobileLabel: 'AI & ML' },
  { id: 'web', desktopLabel: 'React & TypeScript', mobileLabel: 'React' },
  { id: 'algorithms', desktopLabel: 'Algorithms & CS', mobileLabel: 'Algorithms' },
  { id: 'internship', desktopLabel: 'Internship Work', mobileLabel: 'Internships' },
];

export function ExploreArchiveView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<ArchiveCategory>('all');
  const [sortMode, setSortMode] = useState<SortOption>('featured');
  const [selectedWork, setSelectedWork] = useState<ArchiveWork | null>(null);

  const filterOptions = useMemo(() => {
    return FILTER_BASE.map((opt) => {
      const category = opt.id;
      const count =
        category === 'all'
          ? ARCHIVE_WORKS.length
          : ARCHIVE_WORKS.filter((work) => work.categories.includes(category)).length;
      return {
        id: opt.id,
        desktopLabel: `${opt.desktopLabel} (${count})`,
        mobileLabel: `${opt.mobileLabel} (${count})`,
      };
    });
  }, []);

  const filteredWorks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matches = ARCHIVE_WORKS.map((work, index) => ({ work, index })).filter(({ work }) => {
      const matchCat = activeFilter === 'all' || work.categories.includes(activeFilter);
      const haystack = `${work.title} ${work.kicker} ${work.stack.join(' ')} ${work.searchKeywords}`.toLowerCase();
      const matchQuery = !q || haystack.includes(q);
      return matchCat && matchQuery;
    });

    if (sortMode === 'az') {
      // `subtitle` holds the canonical short project title used for alphabetical ordering
      return [...matches]
        .sort((a, b) =>
          a.work.subtitle.localeCompare(b.work.subtitle, undefined, { sensitivity: 'base' })
        )
        .map(({ work }) => work);
    }
    if (sortMode === 'newest') {
      return [...matches]
        .sort((a, b) => b.work.year - a.work.year || a.index - b.index)
        .map(({ work }) => work);
    }
    return matches.map(({ work }) => work);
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
      <section className="w-full px-5 md:px-10 lg:px-14 xl:px-16 pt-8 pb-6 md:pt-14 md:pb-10 border-b border-light-outline dark:border-dark-outline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-3 md:gap-4">
            <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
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
      <section className="w-full px-5 md:px-10 lg:px-14 xl:px-16 py-5 md:py-8 border-b border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <label htmlFor="explore-search" className="sr-only">
              Search projects, technologies, or domains
            </label>
            <Search
              className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 md:left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="explore-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project, stack (React, Java, Python, Gemini)..."
              className="w-full pl-11 md:pl-12 pr-4 py-2.5 md:py-3 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body text-body-sm md:text-body-md placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong focus:border-light-on-surface dark:focus:border-dark-on-surface"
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
              className="w-full py-2 md:py-3 px-3 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong focus:border-light-on-surface"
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
          {filterOptions.map((option) => {
            const active = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setActiveFilter(option.id)}
                aria-pressed={active}
                className={`min-h-[40px] md:min-h-0 px-3 md:px-3.5 py-1.5 rounded-sm border font-mono text-mono-sm transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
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
      <section className="w-full px-5 md:px-10 lg:px-14 xl:px-16 py-8 md:py-14">
        {filteredWorks.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-stretch">
            {filteredWorks.map((work) => (
              <ProjectCard key={work.id} work={work} onOpenDetails={setSelectedWork} />
            ))}
          </div>
        ) : (
          <div className="py-12 md:py-16 px-6 md:px-8 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-low text-center flex flex-col items-center gap-4">
            <SearchX
              className="w-10 h-10 text-light-on-surface-variant dark:text-dark-on-surface-variant"
              aria-hidden="true"
            />
            <h3 className="font-headline text-title-lg md:text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              No matching work found
            </h3>
            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
              Try clearing your search query or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="px-5 py-2.5 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface font-mono text-label-lg uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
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
