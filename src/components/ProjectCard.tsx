import { ArrowRight, ExternalLink, Layers, Sparkles } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT } from '../data/content';
import { resolveText, type Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  variant?: 'grid' | 'featured';
  priority?: boolean;
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function ProjectCard({
  project,
  onSelect,
  variant = 'grid',
  priority = false,
}: ProjectCardProps) {
  const { lang } = usePreferences();
  const t = CONTENT[lang].projects;
  const visibleStack = project.stack.slice(0, 5);
  const subtitle = resolveText(project.subtitle, lang);
  const summary = resolveText(project.summary, lang);
  const imageAlt = project.imageAlt
    ? resolveText(project.imageAlt, lang)
    : `Screenshot of ${project.title}`;
  const isFeatured = variant === 'featured';
  const badgeText = project.badge ? resolveText(project.badge, lang) : null;

  const categoryPills = project.categories.map((category) => (
    <span
      key={category}
      className="font-mono text-[11px] font-medium text-primary dark:text-[#bcc2ff] bg-primary-fixed/60 dark:bg-[#3b4cca]/25 px-3 py-1 rounded-full"
    >
      {t.filters[category]}
    </span>
  ));

  const previewNode = (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={`${t.card.viewDetailAriaPrefix} ${project.title}`}
      className={`w-full overflow-hidden rounded-lg bg-surface-container-low dark:bg-white/[0.04] border border-outline-variant/35 dark:border-white/10 aspect-[16/10] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff] ${
        isFeatured ? 'p-2.5 sm:p-3.5' : 'mb-5 p-2 sm:p-2.5'
      }`}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={imageAlt}
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          className="w-full h-full object-cover object-top rounded-md border border-outline-variant/25 dark:border-white/10 transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <div className="w-full h-full rounded-md border border-dashed border-outline-variant/60 dark:border-white/20 flex flex-col items-center justify-center gap-2 text-on-surface-variant dark:text-[#c2c2d1]">
          <Layers className="w-7 h-7 text-primary/70 dark:text-[#bcc2ff]/70" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.04em]">
            {t.card.previewPending}
          </span>
        </div>
      )}
    </button>
  );

  const actionsNode = (
    <div className="mt-auto pt-4 border-t border-outline-variant/30 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-on-surface dark:text-[#f3f0f4] bg-surface-container-low dark:bg-white/[0.06] hover:bg-surface-container dark:hover:bg-white/10 border border-outline-variant/45 dark:border-white/10 px-3 py-1.5 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.actions.demo}</span>
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-on-surface dark:text-[#f3f0f4] bg-surface-container-low dark:bg-white/[0.06] hover:bg-surface-container dark:hover:bg-white/10 border border-outline-variant/45 dark:border-white/10 px-3 py-1.5 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>{t.actions.github}</span>
          </a>
        )}
      </div>

      <button
        type="button"
        onClick={() => onSelect(project)}
        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary dark:text-[#bcc2ff] hover:text-primary-container dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff] rounded-sm"
      >
        <span>{t.actions.viewDetail}</span>
        <ArrowRight
          className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
    </div>
  );

  if (isFeatured) {
    return (
      <article className="group bg-surface-container-lowest dark:bg-[#1e1e24] rounded-2xl border border-outline-variant/45 dark:border-white/10 p-5 sm:p-7 lg:p-8 transition-all duration-200 hover:-translate-y-1 hover:border-primary/35 dark:hover:border-[#bcc2ff]/35 hover:shadow-xl hover:shadow-primary/5 dark:hover:shadow-none grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        <div className="lg:col-span-7">{previewNode}</div>

        <div className="lg:col-span-5 flex flex-col h-full justify-center">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              {categoryPills}
              {(badgeText || project.featured) && (
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-secondary dark:text-[#c2c2d1] bg-surface-container-low dark:bg-white/[0.06] border border-outline-variant/35 dark:border-white/10 px-2.5 py-1 rounded-full">
                  <Sparkles className="w-3 h-3 text-primary dark:text-[#bcc2ff]" aria-hidden="true" />
                  {badgeText ?? t.featuredBadge}
                </span>
              )}
            </div>
            <span className="font-mono text-[12px] font-medium text-on-surface-variant dark:text-[#c2c2d1]">
              {project.year}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-on-surface dark:text-[#f3f0f4] mb-1.5 leading-tight">
            {project.title}
          </h3>
          <p className="text-sm font-medium text-secondary dark:text-[#bcc2ff]/90 mb-3.5">
            {subtitle}
          </p>
          <p className="text-[15px] leading-relaxed text-on-surface-variant dark:text-[#c2c2d1] mb-5">
            {summary}
          </p>

          <ul
            aria-label={`${t.card.stackAriaPrefix} ${project.title}`}
            className="flex flex-wrap gap-2 mb-6"
          >
            {visibleStack.map((tech) => (
              <li
                key={tech}
                className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-full bg-surface-container-low dark:bg-white/[0.06] text-on-surface-variant dark:text-[#c2c2d1] border border-outline-variant/35 dark:border-white/10"
              >
                {tech}
              </li>
            ))}
          </ul>

          {actionsNode}
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-surface-container-lowest dark:bg-[#1e1e24] rounded-xl border border-outline-variant/45 dark:border-white/10 p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/35 dark:hover:border-[#bcc2ff]/35 hover:shadow-xl hover:shadow-primary/5 dark:hover:shadow-none flex flex-col">
      {previewNode}

      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2">{categoryPills}</div>
        <span className="font-mono text-[12px] font-medium text-on-surface-variant dark:text-[#c2c2d1]">
          {project.year}
        </span>
      </div>

      <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-on-surface dark:text-[#f3f0f4] mb-1">
        {project.title}
      </h3>
      <p className="text-[13px] font-medium text-secondary dark:text-[#bcc2ff]/90 mb-2.5">
        {subtitle}
      </p>
      <p className="text-sm leading-relaxed text-on-surface-variant dark:text-[#c2c2d1] sm:line-clamp-3 mb-4">
        {summary}
      </p>

      <ul
        aria-label={`${t.card.stackAriaPrefix} ${project.title}`}
        className="flex flex-wrap gap-1.5 mb-5"
      >
        {visibleStack.map((tech) => (
          <li
            key={tech}
            className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-full bg-surface-container-low dark:bg-white/[0.06] text-on-surface-variant dark:text-[#c2c2d1] border border-outline-variant/35 dark:border-white/10"
          >
            {tech}
          </li>
        ))}
      </ul>

      {actionsNode}
    </article>
  );
}
