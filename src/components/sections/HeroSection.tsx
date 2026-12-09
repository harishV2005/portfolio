import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { AVAILABILITY, LOCATION, RESUME_URL } from '../../data/portfolio';

// TODO: Drop your portrait photo at public/assets/portrait.jpg to replace the current portrait.
const HERO_PORTRAIT_IMAGE = '/assets/portrait.jpg';

const HERO_METRICS = [
  {
    value: '500+',
    label: 'LeetCode Problems Solved',
    href: 'https://leetcode.com/u/Harish5057/',
  },
  { value: '2', label: 'Software & ML Internships' },
  { value: '5', label: 'Full-Stack & AI Builds' },
  { value: '8.07', label: 'B.Tech IT CGPA' },
];

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-label="Introduction"
      className="w-full px-5 md:px-10 lg:px-14 xl:px-16 pt-10 pb-12 md:pt-16 md:pb-16 border-b border-light-outline dark:border-dark-outline"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Editorial Web Hero Column */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-1">
          <div className="flex flex-col gap-5 md:gap-6">
            <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Harish V · Software Developer · AI &amp; Cloud Computing
            </p>

            <h1 className="font-display text-[36px] leading-[1.08] tracking-[-0.03em] sm:text-display-lg md:text-[62px] md:leading-[1.04] md:tracking-[-0.03em] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
              I turn ideas into software that solves{' '}
              <span className="text-accent-strong dark:text-accent underline decoration-accent decoration-4 underline-offset-8">
                real problems.
              </span>
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl text-pretty leading-relaxed">
              I&apos;m an Information Technology undergraduate focused on Java engineering,
              full-stack React &amp; TypeScript applications, and practical AI workflows.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface hover:bg-accent hover:text-on-accent transition-colors duration-state-change font-medium text-body-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>

              <a
                href={RESUME_URL}
                download="Harish_V_Resume.pdf"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent hover:opacity-90 transition-opacity duration-state-change font-medium text-body-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="https://github.com/harishV2005"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors duration-state-change font-medium text-body-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>github.com/harishV2005</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {AVAILABILITY} · Open to software development internships &amp; graduate engineering
              roles ·{' '}
              <a
                href="mailto:harishvenkatachalam21@gmail.com"
                className="underline underline-offset-4 text-light-on-surface dark:text-dark-on-surface hover:text-accent-strong dark:hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
              >
                harishvenkatachalam21@gmail.com
              </a>
            </p>
          </div>
        </div>

        {/* Right Studio Photography Showcase */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] max-h-[520px] lg:max-h-[540px] lg:min-h-full rounded-md overflow-hidden border border-light-outline dark:border-dark-outline bg-white dark:bg-dark-surface-container">
            {!imgError ? (
              <img
                src={HERO_PORTRAIT_IMAGE}
                alt="Harish V studio portrait"
                width={800}
                height={1000}
                loading="eager"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-light-surface-container to-light-surface-container-high dark:from-dark-surface-container dark:to-dark-surface-container-high">
                <div className="w-20 h-20 rounded-full border-2 border-accent-strong dark:border-accent flex items-center justify-center bg-light-surface dark:bg-dark-surface mb-4">
                  <span className="font-display text-headline-md font-bold text-light-on-surface dark:text-dark-on-surface">
                    HV
                  </span>
                </div>
                <span className="font-display text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  Harish V
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                  Java · React · TypeScript · AI
                </span>
              </div>
            )}

            <div
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3 text-white">
              <div>
                <p className="font-headline text-title-lg leading-snug">Harish V</p>
                <p className="font-mono text-mono-sm text-white/80">
                  {LOCATION} · {AVAILABILITY}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Key Proof Strip */}
      <div className="mt-10 md:mt-14 pt-8 border-t border-light-outline dark:border-dark-outline grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-light-outline lg:dark:divide-dark-outline">
        {HERO_METRICS.map((item, idx) => (
          <div key={item.label} className={idx === 0 ? 'lg:pr-8' : 'lg:px-8'}>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
              >
                <span className="font-display text-headline-md md:text-headline-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-accent-strong dark:group-hover:text-accent transition-colors tabular-nums">
                  {item.value}
                </span>
                <span className="inline-flex items-center gap-1 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant group-hover:text-light-on-surface dark:group-hover:text-dark-on-surface mt-1 transition-colors">
                  <span className="underline underline-offset-4 decoration-light-outline dark:decoration-dark-outline group-hover:decoration-current">
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ) : (
              <>
                <div className="font-display text-headline-md md:text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {item.value}
                </div>
                <div className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                  {item.label}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
