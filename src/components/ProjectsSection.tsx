import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FolderGit2,
  LayoutGrid,
  Layers,
  Settings2,
  X,
} from 'lucide-react';
import {
  PROJECTS_DATA,
  isPlaceholderUrl,
  type EditableLinks,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectsGallery3D } from './ProjectsGallery3D';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  links: EditableLinks;
  onOpenLinkSettings: (highlightKey?: keyof EditableLinks) => void;
}

function ProjectCard({
  project,
  links,
  featured,
  onInspect,
  onOpenLinkSettings,
}: {
  project: ProjectItem;
  links: EditableLinks;
  featured: boolean;
  onInspect: (project: ProjectItem) => void;
  onOpenLinkSettings: (key: keyof EditableLinks) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  const githubUrl = links[project.githubKey];
  const demoUrl = project.demoKey ? links[project.demoKey] : null;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${(-py * 5.5).toFixed(2)}deg) rotateY(${(
      px * 6.5
    ).toFixed(2)}deg) translateY(-3px)`;
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
  };

  const handleExternalClick = (
    e: React.MouseEvent,
    url: string,
    linkKey: keyof EditableLinks
  ) => {
    e.stopPropagation();
    if (isPlaceholderUrl(url)) {
      e.preventDefault();
      onOpenLinkSettings(linkKey);
    }
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => onInspect(project)}
      data-interactive="true"
      className={`project-reveal group cursor-pointer overflow-hidden rounded-2xl border border-slate-800/80 bg-[#080B16] transition-transform duration-200 ease-out hover:border-violet-500/50 ${
        featured ? 'lg:col-span-2 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
      }`}
    >
      {/* Project Visual Container */}
      <div
        className={`relative overflow-hidden bg-[#0B1022] ${
          featured ? 'lg:col-span-7 aspect-video lg:aspect-auto lg:min-h-[360px]' : 'aspect-video'
        }`}
      >
        {!imgError ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F1633] via-[#090C19] to-[#170F2E] p-6 text-center">
            <Code2 className="h-10 w-10 text-cyan-300/80" />
            <p className="font-display mt-3 text-lg font-semibold text-slate-100">
              {project.title}
            </p>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B16] via-[#080B16]/25 to-transparent"
        />
      </div>

      {/* Project Content */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
          featured ? 'lg:col-span-5' : ''
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
            <span className="font-mono tabular-nums text-cyan-300">
              {project.index} · {project.roleLabel}
            </span>
          </div>

          <h3 className="font-display mt-3 text-2xl font-bold text-slate-50 transition-colors group-hover:text-cyan-200">
            {project.title}
          </h3>

          <p className="mt-1 text-xs font-medium text-violet-300">{project.tagline}</p>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {project.description}
          </p>

          <p className="mt-5 font-mono text-xs text-slate-400">
            {project.tags.join(' · ')}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800/75 pt-5">
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => handleExternalClick(e, githubUrl, project.githubKey)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-violet-400/70 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <FolderGit2 className="h-3.5 w-3.5 text-violet-300" />
            <span>{isPlaceholderUrl(githubUrl) ? 'GitHub (Placeholder)' : 'GitHub'}</span>
          </a>

          {demoUrl && project.demoKey && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => handleExternalClick(e, demoUrl, project.demoKey!)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-violet-600/90 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>{isPlaceholderUrl(demoUrl) ? 'Live Demo (Placeholder)' : 'Live Demo'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(project);
            }}
            className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Details</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ links, onOpenLinkSettings }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');
  const [active3DIndex, setActive3DIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const active3DProject = PROJECTS_DATA[active3DIndex] ?? PROJECTS_DATA[0];
  const active3DGithubUrl = links[active3DProject.githubKey];
  const active3DDemoUrl = active3DProject.demoKey ? links[active3DProject.demoKey] : null;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handle3DExternalClick = (
    e: React.MouseEvent,
    url: string,
    key: keyof EditableLinks
  ) => {
    if (isPlaceholderUrl(url)) {
      e.preventDefault();
      onOpenLinkSettings(key);
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative border-t border-slate-800/60 bg-[#04050B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-cyan-400 uppercase">
              03. Featured Projects
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-5xl">
              THINGS I&apos;VE BUILT
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Explore each build inside the 3D exhibition gallery—click any monolith or switch to Grid View to inspect all projects side by side.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start">
            {/* 3D / Grid Switcher */}
            <div
              role="tablist"
              aria-label="Projects view mode"
              className="flex items-center gap-1 rounded-xl border border-slate-800/80 bg-[#0A0D1A] p-1"
            >
              <button
                role="tab"
                aria-selected={viewMode === '3d'}
                type="button"
                onClick={() => setViewMode('3d')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  viewMode === '3d'
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <Box className="h-3.5 w-3.5" />
                <span>3D Stage</span>
              </button>
              <button
                role="tab"
                aria-selected={viewMode === 'grid'}
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  viewMode === 'grid'
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Grid View</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenLinkSettings()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-800 bg-[#0A0D1A] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Settings2 className="h-3.5 w-3.5" />
              <span>Edit Project Links</span>
            </button>
          </div>
        </div>

        {/* Interactive 3D Exhibition Stage */}
        {viewMode === '3d' ? (
          <div className="mt-12 overflow-hidden rounded-2xl border border-slate-800/80 bg-[#060914]">
            <ProjectsGallery3D
              activeIndex={active3DIndex}
              onSelectIndex={setActive3DIndex}
              onInspectActive={setSelectedProject}
            />

            {/* Synchronized Project Info Bar & Controls */}
            <div className="border-t border-slate-800/80 bg-[#080B16] p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="font-mono tabular-nums text-cyan-300">
                      {active3DProject.index} · {active3DProject.roleLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{active3DProject.tags.join(' · ')}</span>
                  </div>

                  <h3 className="font-display mt-2 text-2xl font-bold text-slate-50 sm:text-3xl">
                    {active3DProject.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-violet-300">
                    {active3DProject.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {active3DProject.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={active3DGithubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) =>
                      handle3DExternalClick(e, active3DGithubUrl, active3DProject.githubKey)
                    }
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/75 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-violet-400/70 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <FolderGit2 className="h-3.5 w-3.5 text-violet-300" />
                    <span>
                      {isPlaceholderUrl(active3DGithubUrl)
                        ? 'GitHub (Placeholder)'
                        : 'GitHub'}
                    </span>
                  </a>

                  {active3DDemoUrl && active3DProject.demoKey && (
                    <a
                      href={active3DDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) =>
                        handle3DExternalClick(e, active3DDemoUrl, active3DProject.demoKey!)
                      }
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <span>
                        {isPlaceholderUrl(active3DDemoUrl)
                          ? 'Live Demo (Placeholder)'
                          : 'Live Demo'}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(active3DProject)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Inspect Build</span>
                  </button>
                </div>
              </div>

              {/* Project Selector Strip */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/70 pt-5">
                <div className="flex flex-wrap items-center gap-2">
                  {PROJECTS_DATA.map((p, idx) => {
                    const active = idx === active3DIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setActive3DIndex(idx)}
                        className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          active
                            ? 'bg-violet-600 text-white'
                            : 'border border-slate-800 bg-[#0A0E1C] text-slate-400 hover:text-slate-100'
                        }`}
                      >
                        {p.index} · {p.title}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() =>
                      setActive3DIndex(
                        (prev) => (prev - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0A0E1C] text-slate-300 hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() =>
                      setActive3DIndex((prev) => (prev + 1) % PROJECTS_DATA.length)
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0A0E1C] text-slate-300 hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Asymmetric Bento Grid View */
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PROJECTS_DATA.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                links={links}
                featured={idx === 0 || idx === 3}
                onInspect={setSelectedProject}
                onOpenLinkSettings={onOpenLinkSettings}
              />
            ))}
          </div>
        )}
      </div>

      {/* Project Architecture & Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0A0D1A] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-xs text-cyan-300">
              {selectedProject.index} · {selectedProject.roleLabel}
            </p>
            <h3
              id="project-modal-title"
              className="font-display mt-2 pr-10 text-3xl font-bold text-slate-50"
            >
              {selectedProject.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-violet-300">
              {selectedProject.tagline}
            </p>

            <div className="mt-5 overflow-hidden rounded-xl border border-slate-800 aspect-video bg-[#060914]">
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-slate-300">
              {selectedProject.description}
            </p>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <h4 className="font-display text-sm font-semibold text-slate-100">
                Engineering Focus &amp; Learnings
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 font-mono text-xs text-slate-400">
              Stack: {selectedProject.tags.join(' · ')}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-5">
              <button
                type="button"
                onClick={() => {
                  const url = links[selectedProject.githubKey];
                  if (isPlaceholderUrl(url)) {
                    onOpenLinkSettings(selectedProject.githubKey);
                  } else {
                    window.open(url, '_blank', 'noopener,noreferrer');
                  }
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-violet-400"
              >
                <FolderGit2 className="h-4 w-4 text-violet-300" />
                <span>
                  {isPlaceholderUrl(links[selectedProject.githubKey])
                    ? 'Configure GitHub URL'
                    : 'Open GitHub Repository'}
                </span>
              </button>

              {selectedProject.demoKey && (
                <button
                  type="button"
                  onClick={() => {
                    const key = selectedProject.demoKey!;
                    const url = links[key];
                    if (isPlaceholderUrl(url)) {
                      onOpenLinkSettings(key);
                    } else {
                      window.open(url, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                >
                  <span>
                    {isPlaceholderUrl(links[selectedProject.demoKey])
                      ? 'Configure Live Demo URL'
                      : 'Launch Live Demo'}
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
