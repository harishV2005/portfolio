import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { RESUME_URL } from '../../data/portfolio';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('harishvenkatachalam21@gmail.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 md:scroll-mt-20 bg-light-on-surface dark:bg-dark-surface-container-high text-light-surface dark:text-dark-on-surface py-12 md:py-24"
    >
      <div className="w-full px-5 md:px-10 lg:px-14 xl:px-16 flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col gap-3 md:gap-4">
          <span className="font-mono text-mono-sm text-accent">Contact</span>
          <h2 className="font-display text-headline-lg-mobile md:text-display-lg text-light-surface dark:text-dark-on-surface max-w-3xl text-balance">
            Have an interesting problem? Let&apos;s build something.
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant max-w-2xl">
            I&apos;m always interested in learning, collaborating and exploring opportunities to build
            useful software.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="mailto:harishvenkatachalam21@gmail.com"
            className="font-mono md:font-headline text-body-md md:text-headline-lg text-accent underline md:no-underline md:hover:underline underline-offset-8 break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
          >
            harishvenkatachalam21@gmail.com
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-dark-outline text-dark-on-surface-variant hover:text-light-surface hover:border-accent font-mono text-mono-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {copiedEmail ? (
              <Check className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:flex-wrap md:items-center justify-between gap-6 pt-4 md:pt-6 border-t border-dark-outline">
          <div className="flex flex-wrap items-center gap-6 font-mono text-mono-sm text-dark-on-surface-variant">
            <a
              href="https://www.linkedin.com/in/harishdharani/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-light-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
            >
              LinkedIn: linkedin.com/in/harishdharani
            </a>
            <a
              href="https://github.com/harishV2005"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-light-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
            >
              GitHub: github.com/harishV2005
            </a>
            <a
              href="https://leetcode.com/u/Harish5057/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-light-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
            >
              LeetCode: leetcode.com/u/Harish5057
            </a>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 md:gap-4">
            <a
              href="mailto:harishvenkatachalam21@gmail.com"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 md:py-3.5 rounded-sm bg-accent text-on-accent font-mono text-label-lg uppercase font-semibold hover:opacity-90 transition-opacity text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Send an Email</span>
            </a>
            <a
              href={RESUME_URL}
              download="Harish_V_Resume.pdf"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 md:py-3.5 rounded-sm border border-dark-outline text-light-surface dark:text-dark-on-surface font-mono text-label-lg uppercase hover:border-accent transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <a
              href="https://www.linkedin.com/in/harishdharani/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 md:py-3.5 rounded-sm border border-dark-outline text-light-surface dark:text-dark-on-surface font-mono text-label-lg uppercase hover:border-accent transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>View LinkedIn</span>
            </a>
            <a
              href="https://github.com/harishV2005"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 md:py-3.5 rounded-sm border border-dark-outline text-light-surface dark:text-dark-on-surface font-mono text-label-lg uppercase hover:border-accent transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>View GitHub</span>
            </a>
            <a
              href="https://leetcode.com/u/Harish5057/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 md:py-3.5 rounded-sm border border-dark-outline text-light-surface dark:text-dark-on-surface font-mono text-label-lg uppercase hover:border-accent transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>View LeetCode</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
