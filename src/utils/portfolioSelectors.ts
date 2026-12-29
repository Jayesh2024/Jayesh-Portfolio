import { demoData } from '../data/demo';
import {
  EducationItem,
  ExperienceCompany,
  PortfolioConfig,
  ProjectItem,
  SocialLinkItem,
  SystemTelemetryData,
  WritingVideoItem,
  isFilled,
  showDemoData,
} from '../data/portfolio';

export interface NavItem {
  id: string;
  label: string;
}

export function getEmailComposeHref(email: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email.trim())}`;
}

export function getVisibleResumePath(data: PortfolioConfig): string {
  if (isFilled(data.profile.resumePath)) {
    return data.profile.resumePath;
  }
  if (showDemoData && isFilled(demoData.resumePath)) {
    return demoData.resumePath;
  }
  return '';
}

export function getVisibleSystemTelemetry(data: PortfolioConfig): SystemTelemetryData {
  return {
    ...data.systemTelemetry,
    rows: data.systemTelemetry.rows.filter(
      (row) => isFilled(row.label) && isFilled(row.status),
    ),
  };
}

export function getVisibleAbout(data: PortfolioConfig) {
  const paragraphs = data.about.paragraphs.filter(isFilled);
  const facts = data.about.facts.filter((f) => isFilled(f.label) && isFilled(f.value));
  const visible = paragraphs.length > 0 || facts.length > 0;
  return { visible, paragraphs, facts };
}

export function getVisibleExperience(data: PortfolioConfig): ExperienceCompany[] {
  const combined = showDemoData
    ? [...data.experience.items, ...demoData.experience]
    : data.experience.items;

  return combined
    .filter((company) => isFilled(company.company))
    .map((company) => ({
      ...company,
      engagements: company.engagements
        .filter((eng) => isFilled(eng.project))
        .map((eng) => ({
          ...eng,
          highlights: eng.highlights.filter(isFilled),
          stack: eng.stack.filter(isFilled),
        })),
    }))
    .filter((company) => company.engagements.length > 0 || isFilled(company.roleSummary));
}

export function getVisibleProjects(data: PortfolioConfig): ProjectItem[] {
  const combined = showDemoData
    ? [...data.projects.items, ...demoData.projects]
    : data.projects.items;

  return combined
    .filter((project) => isFilled(project.title) && isFilled(project.summary))
    .map((project) => ({
      ...project,
      stack: project.stack.filter(isFilled),
      url: isFilled(project.url) ? project.url : undefined,
      architectureNotes: project.architectureNotes?.filter(isFilled) ?? [],
    }));
}

export interface NormalizedSkillGroup {
  group: string;
  items: Array<{ name: string; icon?: string }>;
}

export function getVisibleSkillGroups(data: PortfolioConfig): NormalizedSkillGroup[] {
  const combined = showDemoData
    ? [...data.skills.items, ...demoData.skills]
    : data.skills.items;

  return combined
    .filter((group) => isFilled(group.group))
    .map((group) => ({
      group: group.group,
      items: group.items
        .map((entry) => (typeof entry === 'string' ? { name: entry } : entry))
        .filter((entry) => isFilled(entry.name)),
    }))
    .filter((group) => group.items.length > 0);
}

export function getVisibleEducation(data: PortfolioConfig): EducationItem[] {
  return data.education.items
    .filter((item) => isFilled(item.title))
    .map((item) => ({
      ...item,
      url: isFilled(item.url) ? item.url : undefined,
    }));
}

export function getVisibleWriting(data: PortfolioConfig): WritingVideoItem[] {
  const combined = showDemoData
    ? [...data.writingAndVideos.items, ...demoData.writingAndVideos]
    : data.writingAndVideos.items;

  return combined.filter(
    (item) => isFilled(item.title) && isFilled(item.platform) && isFilled(item.url),
  );
}

export function getWritingSectionTitle(data: PortfolioConfig, items: WritingVideoItem[]): string {
  const hasVideos = items.some((item) => {
    const p = item.platform.trim().toLowerCase();
    return p === 'youtube' || p === 'video';
  });
  if (!hasVideos && isFilled(data.writingAndVideos.titleWhenNoVideos)) {
    return data.writingAndVideos.titleWhenNoVideos;
  }
  return data.writingAndVideos.sectionTitle;
}

export function getVisibleSocials(data: PortfolioConfig): SocialLinkItem[] {
  return data.links.socials.filter((item) => isFilled(item.label) && isFilled(item.url));
}

export function hasVisibleContact(data: PortfolioConfig): boolean {
  return isFilled(data.links.email) || getVisibleSocials(data).length > 0;
}

export function getVisibleNavItems(data: PortfolioConfig): NavItem[] {
  const items: NavItem[] = [];
  if (getVisibleAbout(data).visible && isFilled(data.about.navLabel)) {
    items.push({ id: 'about', label: data.about.navLabel });
  }
  if (getVisibleExperience(data).length > 0 && isFilled(data.experience.navLabel)) {
    items.push({ id: 'experience', label: data.experience.navLabel });
  }
  if (getVisibleProjects(data).length > 0 && isFilled(data.projects.navLabel)) {
    items.push({ id: 'projects', label: data.projects.navLabel });
  }
  if (getVisibleSkillGroups(data).length > 0 && isFilled(data.skills.navLabel)) {
    items.push({ id: 'skills', label: data.skills.navLabel });
  }
  if (getVisibleEducation(data).length > 0 && isFilled(data.education.navLabel)) {
    items.push({ id: 'education', label: data.education.navLabel });
  }
  if (getVisibleWriting(data).length > 0 && isFilled(data.writingAndVideos.navLabel)) {
    items.push({ id: 'writing', label: data.writingAndVideos.navLabel });
  }
  if (hasVisibleContact(data) && isFilled(data.contact.navLabel)) {
    items.push({ id: 'contact', label: data.contact.navLabel });
  }
  return items;
}
