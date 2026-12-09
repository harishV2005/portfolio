import type { ViewMode } from '../data/portfolio';
import { HeroSection } from './sections/HeroSection';
import { AboutSection, SkillsSection } from './sections/AboutAndSkillsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import {
  MilestonesAndEducationSection,
  ProjectsSection,
} from './sections/ProjectsAndMilestonesSection';
import { ContactSection } from './sections/ContactSection';

interface PortfolioViewProps {
  onNavigateView: (view: ViewMode, sectionId?: string) => void;
}

export function PortfolioView({ onNavigateView }: PortfolioViewProps) {
  return (
    <main id="main-content" className="flex-1">
      <HeroSection />
      <ProjectsSection onNavigateView={onNavigateView} />
      <ExperienceSection />
      <AboutSection />
      <SkillsSection />
      <MilestonesAndEducationSection />
      <ContactSection />
    </main>
  );
}
