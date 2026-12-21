import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { FolderOpen } from 'lucide-react';
import { PAGE_TITLES, usePreferences } from '../context/PreferencesContext';
import { CONTENT } from '../data/content';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type Project,
  type ProjectFilter,
} from '../data/projects';
import {
  buildHistoryUrlWithProject,
  getProjectIdFromSearch,
} from '../utils/projectUrl';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

function findProjectById(projectId: string | null): Project | null {
  if (!projectId) return null;
  return PROJECTS.find((project) => project.id === projectId) ?? null;
}

export function ProjectsSection() {
  const { lang } = usePreferences();
  const t = CONTENT[lang].projects;
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('Todos');
  const [selectedProject, setSelectedProject] = useState<Project | null>(() => {
    if (typeof window === 'undefined') return null;
    return findProjectById(getProjectIdFromSearch(window.location.search));
  });

  useEffect(() => {
    document.title = selectedProject
      ? `${selectedProject.title} — Enzo Severino`
      : PAGE_TITLES[lang];
  }, [selectedProject, lang]);

  useEffect(() => {
    const handlePopState = () => {
      setSelectedProject(findProjectById(getProjectIdFromSearch(window.location.search)));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectProject = useCallback((project: Project) => {
    setSelectedProject(project);
    if (getProjectIdFromSearch(window.location.search) !== project.id) {
      window.history.pushState(
        { projectId: project.id },
        '',
        buildHistoryUrlWithProject(project.id),
      );
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    if (getProjectIdFromSearch(window.location.search) !== null) {
      window.history.pushState(null, '', buildHistoryUrlWithProject(null));
    }
  }, []);

  const filteredProjects =
    activeFilter === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <section
      id="proyectos"
      className="scroll-mt-24 py-16 md:py-24 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 border-t border-outline-variant/30 dark:border-white/10"
    >
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div>
          <span className="font-mono text-[11px] font-medium text-primary dark:text-[#bcc2ff] uppercase tracking-[0.06em] block mb-2">
            {t.eyebrow}
          </span>
          <h2 className="font-display text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] text-on-surface dark:text-[#f3f0f4] leading-tight">
            {t.title}
          </h2>
        </div>

        {/* Filtros por categoría */}
        <div
          role="group"
          aria-label={t.filtersAria}
          className="flex flex-wrap items-center gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            const count =
              filter === 'Todos'
                ? PROJECTS.length
                : PROJECTS.filter((project) => project.categories.includes(filter)).length;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`font-mono text-[12px] font-medium px-4 py-2 rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff] ${
                  isActive
                    ? 'bg-primary-container text-on-primary shadow-xs'
                    : 'bg-surface-container-low dark:bg-white/[0.06] text-on-surface-variant dark:text-[#c2c2d1] border border-outline-variant/30 dark:border-white/10 hover:bg-surface-container dark:hover:bg-white/10 hover:text-on-surface dark:hover:text-white'
                }`}
              >
                {t.filters[filter]}
                <span className="ml-1.5 opacity-60 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Layout horizontal full-width, apilado verticalmente */}
      <Reveal delay={0.08}>
        <AnimatePresence mode="wait">
          <m.div
            key={activeFilter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          >
            {filteredProjects.length > 0 ? (
              <div className="flex flex-col gap-6 sm:gap-8">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    variant="featured"
                    priority={index === 0}
                    onSelect={handleSelectProject}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-surface-container-lowest dark:bg-[#1e1e24] rounded-xl border border-dashed border-outline-variant/60 dark:border-white/15 px-6 py-14 text-center">
                <div className="w-11 h-11 rounded-full bg-surface-container-low dark:bg-white/[0.06] text-on-surface-variant dark:text-[#c2c2d1] flex items-center justify-center mx-auto mb-4">
                  <FolderOpen className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-on-surface dark:text-[#f3f0f4] mb-1.5">
                  {t.empty.titlePrefix} {t.filters[activeFilter]}
                </h3>
                <p className="text-sm text-on-surface-variant dark:text-[#c2c2d1] max-w-md mx-auto mb-5">
                  {t.empty.description}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveFilter('Todos')}
                  className="inline-flex items-center justify-center font-mono text-[12px] font-medium text-primary dark:text-[#bcc2ff] bg-primary-fixed/55 dark:bg-[#3b4cca]/25 hover:bg-primary-fixed dark:hover:bg-[#3b4cca]/35 px-4 py-2 rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
                >
                  {t.empty.resetButton}
                </button>
              </div>
            )}
          </m.div>
        </AnimatePresence>
      </Reveal>

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseModal}
      />
    </section>
  );
}
