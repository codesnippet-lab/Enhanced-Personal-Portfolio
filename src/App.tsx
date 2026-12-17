import { useCallback, useEffect, useState } from 'react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { OpenSourceSection } from './components/OpenSourceSection';
import { CodingJourneySection } from './components/CodingJourneySection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LinkSettingsModal } from './components/LinkSettingsModal';
import { DEFAULT_EDITABLE_LINKS, type EditableLinks } from './data/portfolioData';

const STORAGE_KEY = 'arjun_sharma_portfolio_links_v1';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [links, setLinks] = useState<EditableLinks>(DEFAULT_EDITABLE_LINKS);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [highlightKey, setHighlightKey] = useState<keyof EditableLinks | undefined>(undefined);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<EditableLinks>;
        const merged = { ...DEFAULT_EDITABLE_LINKS, ...parsed };
        if (merged.emailAddress === 'arjun.sharma.dev@example.com') {
          merged.emailAddress = DEFAULT_EDITABLE_LINKS.emailAddress;
        }
        if (merged.githubProfile === 'https://github.com/your-github-username') {
          merged.githubProfile = DEFAULT_EDITABLE_LINKS.githubProfile;
        }
        if (merged.linkedinProfile === 'https://linkedin.com/in/your-linkedin-profile') {
          merged.linkedinProfile = DEFAULT_EDITABLE_LINKS.linkedinProfile;
        }
        setLinks(merged);
      }
    } catch {
      // ignore localStorage read errors
    }
  }, []);

  const handleSaveLinks = (nextLinks: EditableLinks) => {
    setLinks(nextLinks);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextLinks));
    } catch {
      // ignore localStorage write errors
    }
  };

  const handleOpenLinkSettings = useCallback((key?: keyof EditableLinks) => {
    setHighlightKey(key);
    setSettingsOpen(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#04050B] text-[#F8FAFC]">
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}
      <CustomCursor />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection
          links={links}
          onOpenLinkSettings={handleOpenLinkSettings}
        />
        <OpenSourceSection />
        <CodingJourneySection />
        <EducationSection />
        <ContactSection
          links={links}
          onOpenLinkSettings={handleOpenLinkSettings}
        />
      </main>

      <Footer />

      <LinkSettingsModal
        open={settingsOpen}
        links={links}
        highlightKey={highlightKey}
        onClose={() => setSettingsOpen(false)}
        onSave={handleSaveLinks}
      />
    </div>
  );
}
