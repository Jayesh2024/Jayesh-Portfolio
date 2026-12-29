import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingBackToTop } from './components/FloatingBackToTop';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { WritingSection } from './components/WritingSection';
import { isFilled, portfolioData } from './data/portfolio';
import {
  getVisibleAbout,
  getVisibleEducation,
  getVisibleExperience,
  getVisibleNavItems,
  getVisibleProjects,
  getVisibleResumePath,
  getVisibleSkillGroups,
  getVisibleSocials,
  getVisibleSystemTelemetry,
  getVisibleWriting,
  getWritingSectionTitle,
  hasVisibleContact,
} from './utils/portfolioSelectors';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [activeSectionId, setActiveSectionId] = useState<string>('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const resumePath = getVisibleResumePath(portfolioData);
  const systemTelemetry = getVisibleSystemTelemetry(portfolioData);
  const about = getVisibleAbout(portfolioData);
  const experience = getVisibleExperience(portfolioData);
  const projects = getVisibleProjects(portfolioData);
  const skillGroups = getVisibleSkillGroups(portfolioData);
  const education = getVisibleEducation(portfolioData);
  const writing = getVisibleWriting(portfolioData);
  const writingTitle = getWritingSectionTitle(portfolioData, writing);
  const socials = getVisibleSocials(portfolioData);
  const contactVisible = hasVisibleContact(portfolioData);
  const navItems = getVisibleNavItems(portfolioData);

  const navIdsKey = navItems.map((item) => item.id).join(',');

  useEffect(() => {
    const ids = navIdsKey ? navIdsKey.split(',') : [];
    if (ids.length === 0) return;

    let frameId = 0;

    const updateActiveSection = () => {
      frameId = 0;
      const scrollTop = window.scrollY;
      if (scrollTop < 100) {
        setActiveSectionId('');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSectionId(ids[ids.length - 1]);
        return;
      }

      // If a section sits flush below the 64px sticky header (e.g. after nav click), prefer it
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top >= 56 && rect.top <= 96) {
          setActiveSectionId(id);
          return;
        }
      }

      // Otherwise use an upper-viewport reading anchor so the section currently in view highlights
      const anchor = Math.min(Math.max(220, window.innerHeight * 0.4), 320);
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchor) {
          current = id;
        }
      }
      setActiveSectionId(current);
    };

    const handleScrollOrResize = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [navIdsKey]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 dark:bg-[#060B14] dark:text-[#F1F5F9]">
      {isFilled(portfolioData.ui.skipToContentLabel) && (
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0F766E] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:bg-[#34D399] dark:focus:text-[#060B14]"
        >
          {portfolioData.ui.skipToContentLabel}
        </a>
      )}

      <Navbar
        brandName={portfolioData.profile.name}
        logoPath={portfolioData.profile.logoPath}
        navItems={navItems}
        activeSectionId={activeSectionId}
        theme={theme}
        onToggleTheme={toggleTheme}
        lightModeLabel={portfolioData.ui.lightModeLabel}
        darkModeLabel={portfolioData.ui.darkModeLabel}
        openMenuLabel={portfolioData.ui.openMenuLabel}
        closeMenuLabel={portfolioData.ui.closeMenuLabel}
      />

      <main id="main-content">
        <HeroSection
          profile={portfolioData.profile}
          resumePath={resumePath}
          ui={portfolioData.ui}
          systemTelemetry={systemTelemetry}
          hasProjects={projects.length > 0}
          hasContact={contactVisible}
          email={portfolioData.links.email}
          emailIcon={portfolioData.links.emailIcon}
          emailLabel={portfolioData.contact.emailLabel}
          socials={socials}
        />

        {about.visible && (
          <AboutSection
            sectionTitle={portfolioData.about.sectionTitle}
            paragraphs={about.paragraphs}
            facts={about.facts}
          />
        )}

        <ExperienceSection
          sectionTitle={portfolioData.experience.sectionTitle}
          items={experience}
        />

        <ProjectsSection
          sectionTitle={portfolioData.projects.sectionTitle}
          intro={portfolioData.projects.intro}
          expandNotesLabel={portfolioData.projects.expandNotesLabel}
          collapseNotesLabel={portfolioData.projects.collapseNotesLabel}
          viewLinkLabel={portfolioData.projects.viewLinkLabel}
          items={projects}
        />

        <SkillsSection
          sectionTitle={portfolioData.skills.sectionTitle}
          groups={skillGroups}
        />

        <EducationSection
          sectionTitle={portfolioData.education.sectionTitle}
          viewCertificateLabel={portfolioData.education.viewCertificateLabel}
          items={education}
        />

        <WritingSection
          sectionTitle={writingTitle}
          intro={portfolioData.writingAndVideos.intro}
          openLinkLabel={portfolioData.writingAndVideos.openLinkLabel}
          items={writing}
        />

        <ContactSection
          contact={portfolioData.contact}
          email={portfolioData.links.email}
          emailIcon={portfolioData.links.emailIcon}
          socials={socials}
        />
      </main>

      <Footer
        footer={portfolioData.footer}
        email={portfolioData.links.email}
        emailIcon={portfolioData.links.emailIcon}
        emailLabel={portfolioData.contact.emailLabel}
        socials={socials}
      />

      <FloatingBackToTop label={portfolioData.footer.backToTopLabel} />
    </div>
  );
}
