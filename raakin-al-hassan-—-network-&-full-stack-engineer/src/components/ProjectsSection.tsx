import {useEffect, useMemo, useState} from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Play,
  Search,
  Video,
  X,
  Youtube,
} from 'lucide-react';
import {portfolioData, type ProjectItem, type TutorialVideo} from '../data/portfolio';
import {
  PROJECT_FILTERS,
  TUTORIAL_PLATFORM_FILTERS,
  type AttachedTutorialEntry,
  type ProjectFilterOption,
  type TutorialPlatformFilterOption,
  collectProjectTutorials,
  countProjectsByCategory,
  countTutorialsByPlatform,
  filterProjects,
  filterTutorials,
} from '../utils/portfolioFilters';

const platformTileColors = {
  'Cisco Packet Tracer': 'bg-sky-50 text-sky-700 border-sky-200/70',
  'BGP & PnetLab': 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200/70',
  'MikroTik & AWS': 'bg-amber-50 text-amber-700 border-amber-200/70',
} as const;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilterOption>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [selectedTutorialPlatform, setSelectedTutorialPlatform] =
    useState<TutorialPlatformFilterOption>('All');
  const [activeVideo, setActiveVideo] = useState<TutorialVideo | null>(null);

  const counts = useMemo(
    () => countProjectsByCategory(portfolioData.projects),
    [],
  );

  const filteredProjects = useMemo(
    () => filterProjects(portfolioData.projects, selectedCategory, searchQuery),
    [selectedCategory, searchQuery],
  );

  const allTutorials = useMemo(
    () => collectProjectTutorials(portfolioData.projects),
    [],
  );

  const tutorialCounts = useMemo(
    () => countTutorialsByPlatform(allTutorials),
    [allTutorials],
  );

  const filteredTutorials = useMemo(
    () => filterTutorials(allTutorials, selectedTutorialPlatform, searchQuery),
    [allTutorials, selectedTutorialPlatform, searchQuery],
  );

  useEffect(() => {
    if (!activeProject && !activeVideo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (activeVideo) {
          setActiveVideo(null);
        } else {
          setActiveProject(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, activeVideo]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedTutorialPlatform('All');
    setSearchQuery('');
  };

  const handleOpenProjectModal = (project: ProjectItem) => {
    setActiveProject(project);
    setActiveVideo(null);
  };

  const handleWatchTutorial = (video: TutorialVideo | AttachedTutorialEntry) => {
    setActiveVideo(video);
  };

  return (
    <section id="projects" className="border-b border-black/[0.06] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#5F646D]">
              02. Featured Projects
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-[#131517] sm:text-3xl">
              Production infrastructure, software, and training tracks.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5F646D] sm:text-base">
              Selected engineering initiatives spanning multi-campus routing, internal
              campus systems, and {allTutorials.length} hands-on lab tutorial videos.
            </p>
          </div>

          <div className="w-full lg:w-72">
            <label htmlFor="project-search" className="sr-only">
              Filter projects and tutorials by keyword or technology
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6E737D]"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search MikroTik, BGP, OSPF, Django..."
                className="h-11 w-full rounded-full border border-black/10 bg-[#F9F9FB] pl-10 pr-9 text-sm text-[#131517] placeholder:text-[#6E737D] focus:border-[#131517] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#131517]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear project search"
                  className="absolute right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#5F646D] hover:bg-black/5 hover:text-[#131517]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.06] pb-5">
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1 rounded-full bg-[#F3F4F6] p-1"
          >
            {PROJECT_FILTERS.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex min-h-[36px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517] ${
                    isSelected
                      ? 'bg-[#131517] text-white shadow-sm'
                      : 'text-[#5F646D] hover:text-[#131517]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono tabular-nums text-[11px] ${
                      isSelected ? 'text-white/75' : 'text-[#6E737D]'
                    }`}
                  >
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tabular-nums text-[#5F646D]">
            Showing {filteredProjects.length} of {portfolioData.projects.length} projects
          </p>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-black/[0.08] bg-[#FAFAFB] p-10 text-center">
            <h3 className="text-base font-semibold text-[#131517]">
              No matching projects found
            </h3>
            <p className="mt-2 text-sm text-[#5F646D]">
              No projects matched &ldquo;{searchQuery}&rdquo; in {selectedCategory}.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-full bg-[#131517] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2A2D32]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const tutorialCount = project.tutorialVideos?.length ?? 0;

              return (
                <article
                  key={project.id}
                  data-testid={`project-card-${project.id}`}
                  className="flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-6 transition-shadow duration-200 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#5F646D]">
                      <span className="font-medium text-fuchsia-700">{project.category}</span>
                      <span className="tabular-nums">{project.period}</span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#131517]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#5F646D]">
                      {project.context}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#4B5058]">
                      {project.summary}
                    </p>

                    <div className="mt-4 border-t border-black/[0.06] pt-3">
                      <p className="text-xs font-semibold text-[#131517]">Impact</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#5F646D]">
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="font-mono text-[11px] leading-relaxed text-[#5F646D]">
                      {project.stack.join(' · ')}
                    </p>

                    {tutorialCount > 0 && (
                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-black/[0.06] pt-3 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[#363940]">
                          <Video className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
                          <span className="tabular-nums">
                            {tutorialCount} {tutorialCount === 1 ? 'tutorial video' : 'tutorial videos'} attached
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleOpenProjectModal(project)}
                          className="font-mono text-xs font-semibold text-fuchsia-700 transition-colors hover:text-fuchsia-900"
                        >
                          Watch
                        </button>
                      </div>
                    )}

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-4">
                      <button
                        type="button"
                        onClick={() => handleOpenProjectModal(project)}
                        aria-label={`Inspect details for ${project.title}`}
                        className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#131517] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517] rounded px-1"
                      >
                        <span>Inspect Architecture</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <div className="flex items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`GitHub repository for ${project.title}`}
                            className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap text-xs font-medium text-[#5F646D] transition-colors hover:text-[#131517]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Code</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live demo for ${project.title}`}
                            className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap text-xs font-medium text-[#5F646D] transition-colors hover:text-[#131517]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Attached YouTube Lab & Engineering Tutorials */}
        <div
          id="project-tutorials"
          className="mt-14 border-t border-black/[0.06] pt-12"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs font-medium text-rose-700">
                Video Walkthroughs · @ralhassan
              </p>
              <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#131517] sm:text-2xl">
                Attached Engineering Tutorial Library
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-[#5F646D]">
                All {allTutorials.length} technical routing, switching, PnetLab, MikroTik,
                and AWS lab tutorials attached to the projects above (daily vlogs excluded).
              </p>
            </div>

            <a
              href={portfolioData.identity.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 self-start whitespace-nowrap rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-[#131517] transition-colors hover:bg-[#F5F5F7] lg:self-auto"
            >
              <Youtube className="h-4 w-4 text-rose-600" aria-hidden="true" />
              <span>YouTube Channel (@ralhassan)</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#7A808A]" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter tutorial videos by platform"
              className="flex flex-wrap items-center gap-1 rounded-full bg-[#F3F4F6] p-1"
            >
              {TUTORIAL_PLATFORM_FILTERS.map((platform) => {
                const isSelected = selectedTutorialPlatform === platform;
                return (
                  <button
                    key={platform}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedTutorialPlatform(platform)}
                    className={`inline-flex min-h-[36px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517] ${
                      isSelected
                        ? 'bg-[#131517] text-white shadow-sm'
                        : 'text-[#5F646D] hover:text-[#131517]'
                    }`}
                  >
                    <span>{platform}</span>
                    <span
                      className={`font-mono tabular-nums text-[11px] ${
                        isSelected ? 'text-white/75' : 'text-[#6E737D]'
                      }`}
                    >
                      {tutorialCounts[platform]}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-xs tabular-nums text-[#5F646D]">
              Showing {filteredTutorials.length} of {allTutorials.length} tutorials
            </p>
          </div>

          {filteredTutorials.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-black/[0.08] bg-[#FAFAFB] p-8 text-center">
              <p className="text-sm text-[#5F646D]">
                No tutorial videos matched &ldquo;{searchQuery}&rdquo; under {selectedTutorialPlatform}.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 inline-flex min-h-[38px] items-center rounded-full bg-[#131517] px-5 py-1.5 text-xs font-medium text-white hover:bg-[#2A2D32]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredTutorials.map((video, index) => (
                <article
                  key={video.id}
                  data-testid={`tutorial-card-${video.id}`}
                  className="flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-5 transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                          platformTileColors[video.platform]
                        }`}
                      >
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#6E737D]">
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <p className="mt-3 font-mono text-xs font-medium text-[#5F646D]">
                      {video.platform} · {video.topic}
                    </p>

                    <h4 className="mt-1.5 text-sm font-semibold leading-snug text-[#131517]">
                      {video.title}
                    </h4>

                    <p className="mt-1.5 text-xs text-[#5F646D]">
                      {video.projectTitle}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-3.5">
                    <button
                      type="button"
                      onClick={() => handleWatchTutorial(video)}
                      aria-label={`Play tutorial ${video.title}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#131517] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517] rounded px-1"
                    >
                      <Play className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
                      <span>Watch Tutorial</span>
                    </button>

                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${video.title} on YouTube`}
                      className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap text-xs font-medium text-[#5F646D] transition-colors hover:text-[#131517]"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Architecture Modal (with Attached Tutorial Videos) */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-black/[0.08] bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/[0.06] pb-4">
              <div>
                <p className="font-mono text-xs font-medium text-fuchsia-700">
                  {activeProject.category} · {activeProject.period} · {activeProject.context}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-xl font-bold tracking-tight text-[#131517] sm:text-2xl"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-[#131517] transition-colors hover:bg-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div>
                <h4 className="font-mono text-xs font-semibold text-[#5F646D]">
                  Problem Statement
                </h4>
                <p className="mt-1.5 leading-relaxed text-[#363940]">
                  {activeProject.problem}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold text-[#5F646D]">
                  Engineered Solution
                </h4>
                <p className="mt-1.5 leading-relaxed text-[#363940]">
                  {activeProject.solution}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold text-rose-700">
                  Measured Outcome
                </h4>
                <p className="mt-1.5 leading-relaxed text-[#131517]">
                  {activeProject.impact}
                </p>
              </div>

              <div className="border-t border-black/[0.06] pt-4">
                <h4 className="font-mono text-xs font-semibold text-[#5F646D]">
                  Architecture Highlights
                </h4>
                <ul className="mt-2.5 space-y-2 text-[#363940]">
                  {activeProject.architectureHighlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="font-mono text-fuchsia-700">
                        -
                      </span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeProject.tutorialVideos && activeProject.tutorialVideos.length > 0 && (
                <div className="border-t border-black/[0.06] pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-mono text-xs font-semibold text-rose-700">
                      Attached YouTube Tutorials ({activeProject.tutorialVideos.length})
                    </h4>
                    <span className="font-mono text-[11px] text-[#6E737D]">
                      @ralhassan
                    </span>
                  </div>

                  <ul className="mt-3 divide-y divide-black/[0.06] rounded-xl border border-black/[0.08] bg-[#FAFAFB]">
                    {activeProject.tutorialVideos.map((video) => (
                      <li
                        key={video.id}
                        className="flex flex-col gap-2 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#131517]">
                            {video.title}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[#5F646D]">
                            {video.platform} · {video.topic}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleWatchTutorial(video)}
                            className="inline-flex min-h-[32px] items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#131517] hover:opacity-75"
                          >
                            <Play className="h-3 w-3 text-rose-600" aria-hidden="true" />
                            <span>Play</span>
                          </button>
                          <a
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[32px] items-center gap-1 whitespace-nowrap text-xs text-[#5F646D] hover:text-[#131517]"
                          >
                            <span>YouTube</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border-t border-black/[0.06] pt-4">
                <h4 className="font-mono text-xs font-semibold text-[#5F646D]">
                  Technology Stack
                </h4>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#363940]">
                  {activeProject.stack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-black/[0.06] pt-5">
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2 text-xs font-medium text-[#131517] transition-colors hover:bg-[#F5F5F7]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>View on GitHub</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="inline-flex min-h-[40px] items-center rounded-full bg-[#131517] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2A2D32]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Embedded YouTube Tutorial Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tutorial-video-modal-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-black/[0.08] bg-white p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/[0.06] pb-4">
              <div>
                <p className="font-mono text-xs font-medium text-rose-700">
                  {activeVideo.platform} · {activeVideo.topic}
                </p>
                <h3
                  id="tutorial-video-modal-title"
                  className="mt-1 text-lg font-bold tracking-tight text-[#131517] sm:text-xl"
                >
                  {activeVideo.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-[#131517] transition-colors hover:bg-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl border border-black/[0.08] bg-[#131517]">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-[#131517] transition-colors hover:bg-[#F5F5F7]"
              >
                <Youtube className="h-4 w-4 text-rose-600" aria-hidden="true" />
                <span>Open on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#7A808A]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="inline-flex min-h-[40px] items-center rounded-full bg-[#131517] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2A2D32]"
              >
                Close Player
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
