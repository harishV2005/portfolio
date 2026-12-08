import { EXPERIENCES } from '../../data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 md:scroll-mt-20 max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24 border-b border-light-outline dark:border-dark-outline"
    >
      <div className="flex flex-col gap-3 mb-10 md:mb-14">
        <span className="font-mono text-mono-sm text-accent-cobalt dark:text-accent-lime">
          Experience
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
          Learning by building real applications.
        </h2>
      </div>

      <div className="divide-y divide-light-outline dark:divide-dark-outline border-y border-light-outline dark:border-dark-outline">
        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Meta Column */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {exp.period}
              </p>
              <h3 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {exp.organization}
              </h3>
              <p className="font-body text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {exp.role}
              </p>
              <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                {exp.stack.join(' · ')}
              </p>
            </div>

            {/* Right Narrative & Architecture Column */}
            <div className="lg:col-span-8 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h4 className="font-headline text-title-lg md:text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {exp.projectTitle.replace(/^Project:\s*/, '')}
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  {exp.liveUrl && (
                    <a
                      href={exp.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime hover:opacity-90 font-mono text-mono-sm font-semibold transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cobalt"
                    >
                      <span>Live Demo</span>
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        arrow_outward
                      </span>
                    </a>
                  )}
                  <a
                    href={exp.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface hover:bg-accent-lime hover:text-on-accent-lime font-mono text-mono-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cobalt"
                  >
                    <span>Repository</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_outward
                    </span>
                  </a>
                </div>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                {exp.summary}
              </p>

              {exp.metrics && (
                <div className="flex flex-wrap items-center gap-6 py-2 font-mono text-mono-sm tabular-nums">
                  {exp.metrics.map((metric) => (
                    <div key={metric.label} className="flex items-baseline gap-2">
                      <span
                        className={
                          metric.highlight
                            ? 'text-accent-cobalt dark:text-accent-lime font-semibold text-title-lg'
                            : 'text-light-on-surface dark:text-dark-on-surface font-semibold text-title-lg'
                        }
                      >
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 pt-1 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                {exp.bullets.map((bullet) => (
                  <p
                    key={bullet}
                    className="py-1.5 border-b border-light-outline-variant dark:border-dark-outline-variant"
                  >
                    {bullet}
                  </p>
                ))}
              </div>

              <details className="pt-2 group">
                <summary className="inline-flex items-center gap-2 cursor-pointer list-none font-mono text-mono-sm text-accent-cobalt dark:text-accent-lime hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cobalt rounded-xs">
                  <span>Read implementation notes</span>
                  <span
                    className="material-symbols-outlined text-body-md transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="mt-4 pl-4 border-l border-light-outline dark:border-dark-outline flex flex-col gap-2.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {exp.details.map((detail) => (
                    <p key={detail.label}>
                      <strong className="text-light-on-surface dark:text-dark-on-surface">
                        {detail.label}:
                      </strong>{' '}
                      {detail.text}
                    </p>
                  ))}
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
