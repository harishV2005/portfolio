import { useEffect } from 'react';
import type { ArchiveWork } from '../data/portfolio';

interface ProjectDetailModalProps {
  work: ArchiveWork | null;
  onClose: () => void;
}

export function ProjectDetailModal({ work, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!work) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-light-on-surface/60 dark:bg-dark-surface/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-md bg-light-surface dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface p-6 sm:p-8 flex flex-col gap-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-light-outline dark:border-dark-outline pb-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {work.kicker}
            </span>
            <h2
              id="project-modal-title"
              className="font-headline text-headline-sm sm:text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              {work.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project specifications"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline dark:border-dark-outline hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {work.description}
        </p>

        {work.metrics && (
          <div className="flex flex-wrap items-center gap-3">
            {work.metrics.map((metric) => (
              <span
                key={metric.label}
                className={`px-3 py-1.5 rounded-sm font-mono text-mono-sm tabular-nums ${
                  metric.highlight
                    ? 'bg-accent-lime text-on-accent-lime font-semibold'
                    : 'bg-light-surface-container dark:bg-dark-surface border border-light-outline dark:border-dark-outline'
                }`}
              >
                {metric.label}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-2">
          <h3 className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
            ARCHITECTURE &amp; ROLE
          </h3>
          <p className="font-body text-body-sm sm:text-body-md text-light-on-surface dark:text-dark-on-surface p-4 rounded-sm bg-light-surface-container-low dark:bg-dark-surface border border-light-outline dark:border-dark-outline">
            {work.architectureSummary}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
            KEY CAPABILITIES
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface list-disc list-inside">
            {work.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
            TECHNOLOGY STACK
          </h3>
          <div className="flex flex-wrap gap-2">
            {work.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-sm bg-light-surface-container dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-mono text-mono-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-light-outline dark:border-dark-outline">
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {work.footerMeta}
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            {work.liveUrl && (
              <a
                href={work.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime hover:opacity-90 transition-opacity font-mono text-label-lg uppercase font-semibold"
              >
                <span>Open Live Demo</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            )}
            <a
              href={work.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface hover:bg-accent-lime hover:text-on-accent-lime transition-colors font-mono text-label-lg uppercase"
            >
              <span>Open GitHub Repository</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_outward
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
