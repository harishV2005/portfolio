import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ARCHIVE_WORKS,
  CERTIFICATIONS,
  MILESTONES_SECONDARY,
  type ArchiveWork,
  type ViewMode,
} from '../../data/portfolio';
import {
  AgriSevaWorkbench,
  CalculusHubPreview,
  TraceLabWorkbench,
} from '../ProjectWorkbenches';
import { ProjectDetailModal } from '../ProjectDetailModal';

interface ProjectsSectionProps {
  onNavigateView: (view: ViewMode, sectionId?: string) => void;
}

export function ProjectsSection({ onNavigateView }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ArchiveWork | null>(null);

  const openDetails = (id: string) => {
    const found = ARCHIVE_WORKS.find((w) => w.id === id) ?? null;
    setSelectedProject(found);
  };

  return (
    <section
      id="projects"
      className="scroll-mt-16 md:scroll-mt-20 w-full px-5 md:px-10 lg:px-14 xl:px-16 py-16 md:py-24 border-b border-light-outline dark:border-dark-outline"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-12 md:mb-16">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
            Selected Work
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Some things I&apos;ve built.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onNavigateView('explore')}
          className="inline-flex items-center gap-2 text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface underline underline-offset-4 hover:text-accent-strong dark:hover:text-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
        >
          <span>Explore full archive ({ARCHIVE_WORKS.length} works)</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-16 md:gap-24">
        {/* PROJECT 01 — AGRISEVA AI */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <AgriSevaWorkbench />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Final Year Project · 2026
            </span>
            <h3 className="font-headline text-headline-sm md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              AgriSeva AI — Intelligent Farming Assistant
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              An AI-powered agricultural assistance platform built to help Indian farmers make
              informed decisions through specialized Crop Health, Weather, Market Price, Government
              Scheme, and Finance workflows in English, Hindi, and Tamil.
            </p>
            <p className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface border-t border-light-outline dark:border-dark-outline pt-4">
              React 19 · TypeScript · Node.js / Express · Google Gemini · Firebase · OpenWeatherMap
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://github.com/harishV2005/agentic"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface hover:bg-accent hover:text-on-accent transition-colors duration-state-change text-body-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>View Repository</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => openDetails('agriseva-ai')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors text-body-sm font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>Project Specs</span>
              </button>
            </div>
          </div>
        </article>

        {/* PROJECT 02 — CALCULUS HUB */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5 order-2 lg:order-1">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Team Lead &amp; Frontend · 2025
            </span>
            <h3 className="font-headline text-headline-sm md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Calculus Hub — Mathematics Q&amp;A Community
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              A collaborative question-and-answer platform inspired by Stack Overflow, designed
              specifically for calculus and mathematics learners with live KaTeX rendering, a
              symbol picker, community voting, and multilingual translation.
            </p>
            <p className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface border-t border-light-outline dark:border-dark-outline pt-4">
              React · TypeScript · Tailwind CSS · Supabase · KaTeX
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://github.com/harishV2005/calculus-hub"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface hover:bg-accent hover:text-on-accent transition-colors duration-state-change text-body-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>View Repository</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => openDetails('calculus-hub')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors text-body-sm font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>Project Specs</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <CalculusHubPreview />
          </div>
        </article>

        {/* PROJECT 03 — TRACELAB */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <TraceLabWorkbench />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Personal Project · 2025
            </span>
            <h3 className="font-headline text-headline-sm md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              TraceLab — Interactive Algorithm Visualizer
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              An interactive learning platform that demonstrates how sorting and searching
              algorithms execute internally through step-by-step execution traces, variable
              tracking, custom input arrays, and Java, C++, and Python code inspection.
            </p>
            <p className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface border-t border-light-outline dark:border-dark-outline pt-4">
              React 19 · TypeScript · Vite · Motion
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://tracelab-1.ai.studio/#alg=quick&arr=29,10,14,37,13,22,8&target=14"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent hover:opacity-90 transition-opacity duration-state-change text-body-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/harishV2005/Learn_algorithm"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface hover:bg-accent hover:text-on-accent transition-colors duration-state-change text-body-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>View Repository</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => openDetails('tracelab')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors text-body-sm font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>Project Specs</span>
              </button>
            </div>
          </div>
        </article>
      </div>

      {/* Clear link to Explore view for the remaining two internship works */}
      <div className="mt-14 pt-8 border-t border-light-outline dark:border-dark-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Plus two internship builds — <strong className="text-light-on-surface dark:text-dark-on-surface">ParkEase</strong> (Infosys) and{' '}
          <strong className="text-light-on-surface dark:text-dark-on-surface">Tech Salary Predictor</strong> (Edunet Foundation) — indexed in the archive.
        </p>
        <button
          type="button"
          onClick={() => onNavigateView('explore')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors font-mono text-mono-sm cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
        >
          <span>View all {ARCHIVE_WORKS.length} works in Archive</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <ProjectDetailModal work={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

export function MilestonesAndEducationSection() {
  const allMilestones: {
    index: string;
    label: string;
    title: string;
    href?: string;
  }[] = [
    {
      index: '01',
      label: 'leetcode.com/u/Harish5057',
      title: '500+ LeetCode Problems Solved (100-Day Badge)',
      href: 'https://leetcode.com/u/Harish5057/',
    },
    ...MILESTONES_SECONDARY.slice(1).map((m, idx) => {
      const [prefix] = m.index.split(' / ');
      const categoryMap: Record<string, string> = {
        '03': 'Athletics',
        '04': 'Cloud',
        '05': 'Core Java',
      };
      return {
        index: String(idx + 2).padStart(2, '0'),
        label: categoryMap[prefix] ?? 'Milestone',
        title: m.title,
      };
    }),
  ];

  return (
    <section className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline dark:border-dark-outline">
      <div className="w-full px-5 md:px-10 lg:px-14 xl:px-16 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: Milestones & Recognition */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
              Milestones
            </span>
            <h2 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Consistency &amp; Recognition
            </h2>
          </div>

          <div className="divide-y divide-light-outline dark:divide-dark-outline border-y border-light-outline dark:border-dark-outline">
            {allMilestones.map((item) => (
              <div
                key={item.index}
                className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {item.index}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface font-medium">
                    {item.title}
                  </span>
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-mono-sm text-accent-strong dark:text-accent hover:underline underline-offset-4 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                    {item.label}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Education & Certifications */}
        <div className="lg:col-span-6 flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
                Background
              </span>
              <h2 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Education
              </h2>
            </div>

            <div className="divide-y divide-light-outline dark:divide-dark-outline border-y border-light-outline dark:border-dark-outline">
              <div className="py-5 flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    V.S.B Engineering College, Karur
                  </h3>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                    2023–2027
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  B.Tech — Information Technology · CGPA: 8.07 through 6th semester
                </p>
              </div>

              <div className="py-5 flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    Bharathiyar Matriculation HSS
                  </h3>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                    2022–2023
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Mathematics and Computer Science · 76.6%
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
                Credentials
              </span>
              <h2 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Certifications
              </h2>
            </div>

            <div className="divide-y divide-light-outline dark:divide-dark-outline border-y border-light-outline dark:border-dark-outline">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.name}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                >
                  <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface font-medium">
                    {cert.name}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                    {cert.issuer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
