import type {
  CapabilityCategory,
  CapabilityPillar,
  CertificationItem,
  CertificationTrack,
  ExperienceItem,
  ProjectCategory,
  ProjectItem,
  TimelineCategory,
  TutorialPlatform,
  TutorialVideo,
} from '../data/portfolio';

export type CapabilityFilterOption = 'All' | CapabilityCategory;
export type ProjectFilterOption = 'All' | ProjectCategory;
export type TimelineFilterOption = 'All' | TimelineCategory;
export type CertificationFilterOption = 'All' | CertificationTrack;
export type TutorialPlatformFilterOption = 'All' | TutorialPlatform;

export interface AttachedTutorialEntry extends TutorialVideo {
  projectId: string;
  projectTitle: string;
}

export const CAPABILITY_FILTERS: readonly CapabilityFilterOption[] = [
  'All',
  'Network Engineering',
  'Leadership',
];

export const PROJECT_FILTERS: readonly ProjectFilterOption[] = [
  'All',
  'Networking',
  'Systems & Web',
  'Education',
];

export const TIMELINE_FILTERS: readonly TimelineFilterOption[] = [
  'All',
  'Engineering & IT',
  'Teaching & Leadership',
];

export const CERTIFICATION_FILTERS: readonly CertificationFilterOption[] = [
  'All',
  'Network & Infrastructure',
  'Cloud & Development',
];

export const TUTORIAL_PLATFORM_FILTERS: readonly TutorialPlatformFilterOption[] = [
  'All',
  'Cisco Packet Tracer',
  'BGP & PnetLab',
  'MikroTik & AWS',
];

export function filterProjects(
  projects: readonly ProjectItem[],
  category: ProjectFilterOption,
  searchQuery = '',
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const tutorialText = (project.tutorialVideos ?? []).flatMap((video) => [
      video.title,
      video.topic,
      video.platform,
    ]);

    const haystack = [
      project.title,
      project.summary,
      project.context,
      ...project.stack,
      ...tutorialText,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function countProjectsByCategory(
  projects: readonly ProjectItem[],
): Record<ProjectFilterOption, number> {
  const counts: Record<ProjectFilterOption, number> = {
    All: projects.length,
    Networking: 0,
    'Systems & Web': 0,
    Education: 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}

export function collectProjectTutorials(
  projects: readonly ProjectItem[],
): AttachedTutorialEntry[] {
  const entries: AttachedTutorialEntry[] = [];
  for (const project of projects) {
    for (const video of project.tutorialVideos ?? []) {
      entries.push({
        ...video,
        projectId: project.id,
        projectTitle: project.title,
      });
    }
  }
  return entries;
}

export function filterTutorials(
  tutorials: readonly AttachedTutorialEntry[],
  platform: TutorialPlatformFilterOption,
  searchQuery = '',
): AttachedTutorialEntry[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return tutorials.filter((video) => {
    const matchesPlatform = platform === 'All' || video.platform === platform;
    if (!matchesPlatform) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [video.title, video.topic, video.platform, video.projectTitle]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function countTutorialsByPlatform(
  tutorials: readonly AttachedTutorialEntry[],
): Record<TutorialPlatformFilterOption, number> {
  const counts: Record<TutorialPlatformFilterOption, number> = {
    All: tutorials.length,
    'Cisco Packet Tracer': 0,
    'BGP & PnetLab': 0,
    'MikroTik & AWS': 0,
  };

  for (const video of tutorials) {
    counts[video.platform] += 1;
  }

  return counts;
}

export function filterExperiences(
  experiences: readonly ExperienceItem[],
  category: TimelineFilterOption,
): ExperienceItem[] {
  if (category === 'All') {
    return [...experiences];
  }

  return experiences.filter((item) => item.category === category);
}

export function filterCertifications(
  certifications: readonly CertificationItem[],
  track: CertificationFilterOption,
): CertificationItem[] {
  if (track === 'All') {
    return [...certifications];
  }

  return certifications.filter((cert) => cert.track === track);
}

export function filterCapabilities(
  capabilities: readonly CapabilityPillar[],
  category: CapabilityFilterOption,
): CapabilityPillar[] {
  if (category === 'All') {
    return [...capabilities];
  }

  return capabilities.filter((pillar) => pillar.category === category);
}

export function countCapabilitiesByCategory(
  capabilities: readonly CapabilityPillar[],
): Record<CapabilityFilterOption, number> {
  const counts: Record<CapabilityFilterOption, number> = {
    All: capabilities.length,
    'Network Engineering': 0,
    Leadership: 0,
  };

  for (const pillar of capabilities) {
    counts[pillar.category] += 1;
  }

  return counts;
}

export interface SectionPosition {
  id: string;
  top: number;
  bottom: number;
}

export function resolveActiveSection(
  sections: readonly SectionPosition[],
  viewportHeight: number,
  scrollY: number,
  documentHeight: number,
  triggerOffset = 140,
): string | null {
  if (sections.length === 0) {
    return null;
  }

  if (scrollY <= 10 && sections[0].top > triggerOffset) {
    return null;
  }

  const nearPageBottom = scrollY + viewportHeight >= documentHeight - 24;
  if (nearPageBottom && sections[sections.length - 1].top < viewportHeight) {
    return sections[sections.length - 1].id;
  }

  let activeId: string | null = null;
  for (const section of sections) {
    if (section.top <= triggerOffset) {
      activeId = section.id;
    }
  }

  return activeId;
}

export function resolvePublicAssetUrl(baseUrl: string, relativeAssetPath: string): string {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const cleanPath = relativeAssetPath.startsWith('/')
    ? relativeAssetPath.slice(1)
    : relativeAssetPath;
  return `${cleanBase}${cleanPath}`;
}
