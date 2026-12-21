import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Lightbulb,
  Link2,
  Maximize2,
  Target,
  X,
} from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT } from '../data/content';
import { resolveText, type Project, type ProjectMediaItem } from '../data/projects';
import { buildShareableProjectUrl } from '../utils/projectUrl';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { SpendWiseArchitectureDiagram } from './SpendWiseArchitectureDiagram';
import { TfiArchitectureDiagram } from './TfiArchitectureDiagram';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function getMediaItems(project: Project | null): ProjectMediaItem[] {
  if (!project) return [];
  if (project.gallery && project.gallery.length > 0) return project.gallery;
  if (!project.image) return [];
  return [
    {
      src: project.image,
      alt: project.imageAlt ?? `Screenshot of ${project.title}`,
      caption: project.subtitle,
      label: project.title,
    },
  ];
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = usePreferences();
  const t = CONTENT[lang].projects;
  const a11y = CONTENT[lang].a11y;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const zoomButtonRef = useRef<HTMLButtonElement>(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const mediaItems = useMemo(() => getMediaItems(project), [project]);
  const hasGallery = mediaItems.length > 1;
  const safeSlideIndex = activeSlide < mediaItems.length ? activeSlide : 0;
  const activeMedia = mediaItems[safeSlideIndex] ?? null;

  const projectId = project?.id ?? null;

  useEffect(() => {
    setActiveSlide(0);
    setCopiedLink(false);
    setIsZoomOpen(false);
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = null;
    }
  }, [projectId]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 20);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus({ preventScroll: true });
      previousFocusRef.current = null;
    };
  }, [project]);

  useEffect(() => {
    if (!isZoomOpen) return;
    const timer = window.setTimeout(() => {
      lightboxCloseRef.current?.focus({ preventScroll: true });
    }, 20);
    return () => window.clearTimeout(timer);
  }, [isZoomOpen]);

  const closeZoom = useCallback(() => {
    setIsZoomOpen(false);
    window.requestAnimationFrame(() => {
      zoomButtonRef.current?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isZoomOpen) {
          event.preventDefault();
          closeZoom();
          return;
        }
        onClose();
        return;
      }

      if (hasGallery && event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveSlide((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
        return;
      }

      if (hasGallery && event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveSlide((prev) => (prev + 1) % mediaItems.length);
        return;
      }

      const container = isZoomOpen ? lightboxRef.current : dialogRef.current;
      if (event.key !== 'Tab' || !container) return;

      const focusable = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !container.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !container.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, hasGallery, mediaItems.length, isZoomOpen, closeZoom]);

  const handleCopyLink = async () => {
    if (!project) return;
    const ok = await copyTextToClipboard(buildShareableProjectUrl(project.id));
    if (!ok) return;

    setCopiedLink(true);
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = window.setTimeout(() => {
      setCopiedLink(false);
      copyTimeoutRef.current = null;
    }, 2000);
  };

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % mediaItems.length);
  };

  return (
    <AnimatePresence>
      {project && (
        <m.div
          key="project-modal-backdrop"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-on-surface/45 dark:bg-black/65 backdrop-blur-xs"
          onClick={onClose}
        >
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="bg-surface-container-lowest dark:bg-[#1e1e24] rounded-2xl border border-outline-variant/45 dark:border-white/10 shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header fijo */}
            <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-outline-variant/30 dark:border-white/10 flex items-start justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {project.categories.map((category) => (
                    <span
                      key={category}
                      className="font-mono text-[11px] font-medium text-primary dark:text-[#bcc2ff] bg-primary-fixed/65 dark:bg-[#3b4cca]/25 px-2.5 py-0.5 rounded-full"
                    >
                      {t.filters[category]}
                    </span>
                  ))}
                  <span className="font-mono text-[12px] text-on-surface-variant dark:text-[#c2c2d1]">
                    {project.year}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-on-surface dark:text-[#f3f0f4] leading-tight"
                >
                  {project.title}
                </h2>
                <p className="text-sm text-on-surface-variant dark:text-[#c2c2d1] mt-1">
                  {resolveText(project.subtitle, lang)}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label={t.modal.copyLinkAria}
                  className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-surface-container-low dark:bg-white/[0.06] hover:bg-surface-container dark:hover:bg-white/10 text-on-surface-variant dark:text-[#c2c2d1] hover:text-on-surface dark:hover:text-white border border-outline-variant/40 dark:border-white/10 font-mono text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
                >
                  {copiedLink ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-primary dark:text-[#bcc2ff]"
                        aria-hidden="true"
                      />
                      <span className="hidden sm:inline text-primary dark:text-[#bcc2ff]">
                        {t.modal.linkCopied}
                      </span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">{t.modal.copyLink}</span>
                    </>
                  )}
                </button>

                <span className="sr-only" aria-live="polite">
                  {copiedLink ? a11y.projectLinkCopiedAnnouncement : ''}
                </span>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label={t.modal.closeAria}
                  className="w-9 h-9 rounded-full bg-surface-container-low dark:bg-white/[0.06] hover:bg-surface-container dark:hover:bg-white/10 text-on-surface-variant dark:text-[#c2c2d1] hover:text-on-surface dark:hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Contenido scrolleable */}
            <div data-lenis-prevent className="overflow-y-auto p-5 sm:p-7 space-y-6">
              {activeMedia && (
                <div
                  role={hasGallery ? 'region' : undefined}
                  aria-label={hasGallery ? t.modal.galleryAria : undefined}
                  className="bg-surface-container-low dark:bg-white/[0.04] border border-outline-variant/35 dark:border-white/10 rounded-xl p-2 sm:p-3 space-y-3"
                >
                  <div className="relative overflow-hidden rounded-lg border border-outline-variant/25 dark:border-white/10 bg-surface-container-lowest dark:bg-[#141418] aspect-[16/11] sm:aspect-[16/10]">
                    <AnimatePresence mode="wait">
                      <m.img
                        key={activeMedia.src}
                        src={activeMedia.src}
                        alt={resolveText(activeMedia.alt, lang)}
                        decoding="async"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="w-full h-full object-cover object-top"
                      />
                    </AnimatePresence>
                    <button
                      ref={zoomButtonRef}
                      type="button"
                      onClick={() => setIsZoomOpen(true)}
                      aria-label={t.modal.openZoomAria}
                      className="absolute inset-0 w-full h-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
                    >
                      <span className="absolute top-2 right-2 w-8 h-8 rounded-full bg-surface-container-lowest/90 dark:bg-[#1e1e24]/90 border border-outline-variant/45 dark:border-white/10 text-on-surface-variant dark:text-[#c2c2d1] flex items-center justify-center">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>
                  </div>

                  {hasGallery && (
                    <div className="space-y-3 px-0.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs sm:text-[13px] text-on-surface-variant dark:text-[#c2c2d1] leading-snug min-w-0 flex-1">
                          {resolveText(activeMedia.caption, lang)}
                        </p>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="font-mono text-[11px] text-on-surface-variant dark:text-[#c2c2d1] mr-1">
                            {safeSlideIndex + 1} / {mediaItems.length}
                          </span>
                          <button
                            type="button"
                            onClick={handlePrevSlide}
                            aria-label={t.modal.prevSlideAria}
                            className="w-8 h-8 rounded-full bg-surface-container-lowest dark:bg-[#1e1e24] border border-outline-variant/45 dark:border-white/10 text-on-surface-variant dark:text-[#c2c2d1] hover:text-on-surface dark:hover:text-white hover:border-primary/40 dark:hover:border-[#bcc2ff]/40 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
                          >
                            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNextSlide}
                            aria-label={t.modal.nextSlideAria}
                            className="w-8 h-8 rounded-full bg-surface-container-lowest dark:bg-[#1e1e24] border border-outline-variant/45 dark:border-white/10 text-on-surface-variant dark:text-[#c2c2d1] hover:text-on-surface dark:hover:text-white hover:border-primary/40 dark:hover:border-[#bcc2ff]/40 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
                          >
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                        {mediaItems.map((item, index) => {
                          const isActive = index === safeSlideIndex;
                          const label = resolveText(item.label, lang);
                          return (
                            <button
                              key={item.src}
                              type="button"
                              onClick={() => setActiveSlide(index)}
                              aria-current={isActive ? 'true' : undefined}
                              className={`flex items-center gap-2 pr-3 p-1 rounded-lg border transition-all cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff] ${
                                isActive
                                  ? 'bg-surface-container-lowest dark:bg-[#1e1e24] border-primary/50 dark:border-[#bcc2ff]/50 ring-2 ring-primary/25 dark:ring-[#bcc2ff]/30'
                                  : 'bg-surface-container-lowest/70 dark:bg-white/[0.03] border-outline-variant/35 dark:border-white/10 hover:border-outline-variant dark:hover:border-white/25 opacity-80 hover:opacity-100'
                              }`}
                            >
                              <img
                                src={item.src}
                                alt=""
                                decoding="async"
                                className="w-12 h-8 object-cover object-top rounded border border-outline-variant/25 dark:border-white/10 shrink-0"
                              />
                              <span
                                className={`font-mono text-[11px] font-medium whitespace-nowrap ${
                                  isActive
                                    ? 'text-primary dark:text-[#bcc2ff]'
                                    : 'text-on-surface-variant dark:text-[#c2c2d1]'
                                }`}
                              >
                                {label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {project.metrics && project.metrics.length > 0 && (
                <div>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-on-surface-variant dark:text-[#c2c2d1] mb-2.5">
                    {t.modal.metricsTitle}
                  </h3>
                  <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {project.metrics.map((metric, index) => (
                      <div
                        key={index}
                        className="bg-surface-container-low/80 dark:bg-white/[0.04] border border-outline-variant/30 dark:border-white/10 rounded-xl px-3.5 py-3"
                      >
                        <dd className="font-display text-xl font-bold tracking-[-0.01em] text-primary dark:text-[#bcc2ff] leading-tight">
                          {resolveText(metric.value, lang)}
                        </dd>
                        <dt className="text-[12px] leading-snug text-on-surface-variant dark:text-[#c2c2d1] mt-1">
                          {resolveText(metric.label, lang)}
                        </dt>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Stack */}
              <div>
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-on-surface-variant dark:text-[#c2c2d1] mb-2.5">
                  {t.modal.stackLabel}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono text-[12px] font-medium px-3 py-1 rounded-full bg-surface-container-low dark:bg-white/[0.06] text-on-surface dark:text-[#f3f0f4] border border-outline-variant/35 dark:border-white/10"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Resumen */}
              <p className="text-[15px] leading-relaxed text-on-surface-variant dark:text-[#c2c2d1]">
                {resolveText(project.summary, lang)}
              </p>

              {/* Problema / Solución */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-surface-container-low/80 dark:bg-white/[0.04] border border-outline-variant/30 dark:border-white/10 rounded-xl p-4 sm:p-5">
                  <div className="flex items-center gap-2 mb-2.5">
                    <Target
                      className="w-4 h-4 text-primary dark:text-[#bcc2ff]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-[15px] font-bold text-on-surface dark:text-[#f3f0f4]">
                      {t.modal.problemTitle}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-on-surface-variant dark:text-[#c2c2d1]">
                    {resolveText(project.problem, lang)}
                  </p>
                </div>

                <div className="bg-primary-fixed/30 dark:bg-[#3b4cca]/15 border border-indigo-200/70 dark:border-[#bcc2ff]/20 rounded-xl p-4 sm:p-5">
                  <div className="flex items-center gap-2 mb-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-primary dark:text-[#bcc2ff]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-[15px] font-bold text-on-surface dark:text-[#f3f0f4]">
                      {t.modal.solutionTitle}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-on-surface-variant dark:text-[#c2c2d1]">
                    {resolveText(project.solution, lang)}
                  </p>
                </div>
              </div>

              {/* Arquitectura */}
              {((project.architecture && project.architecture.length > 0) ||
                project.architectureDiagram) && (
                <div className="border-t border-outline-variant/30 dark:border-white/10 pt-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Cpu className="w-4 h-4 text-primary dark:text-[#bcc2ff]" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold text-on-surface dark:text-[#f3f0f4]">
                      {t.modal.architectureTitle}
                    </h3>
                  </div>

                  {project.architectureDiagram === 'spendwise' && (
                    <SpendWiseArchitectureDiagram />
                  )}

                  {project.architectureDiagram === 'osint-threat-monitor' && (
                    <TfiArchitectureDiagram />
                  )}

                  {project.architecture && project.architecture.length > 0 && (
                    <ul className="space-y-2.5">
                      {project.architecture.map((point, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-on-surface-variant dark:text-[#c2c2d1]"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-container dark:bg-[#bcc2ff] shrink-0" />
                          <span>{resolveText(point, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* Aprendizajes */}
              {project.learnings && project.learnings.length > 0 && (
                <div className="border-t border-outline-variant/30 dark:border-white/10 pt-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb
                      className="w-4 h-4 text-primary dark:text-[#bcc2ff]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-base font-bold text-on-surface dark:text-[#f3f0f4]">
                      {t.modal.learningsTitle}
                    </h3>
                  </div>
                  <ul className="space-y-2.5">
                    {project.learnings.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-on-surface-variant dark:text-[#c2c2d1]"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-secondary dark:bg-[#bcc2ff]/70 shrink-0" />
                        <span>{resolveText(item, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Footer fijo */}
            <div className="px-5 sm:px-7 py-4 border-t border-outline-variant/30 dark:border-white/10 bg-surface-container-low/60 dark:bg-white/[0.03] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary-container text-on-primary text-[13px] font-medium px-4 py-2 rounded-lg hover:bg-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>{t.actions.viewDemo}</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-surface-container-lowest dark:bg-white/[0.06] text-on-surface dark:text-[#f3f0f4] text-[13px] font-medium px-4 py-2 rounded-lg border border-outline-variant/60 dark:border-white/15 hover:bg-surface-container dark:hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>{t.actions.viewGithub}</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-[13px] font-medium text-on-surface-variant dark:text-[#c2c2d1] hover:text-on-surface dark:hover:text-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
              >
                {t.actions.close}
              </button>
            </div>
          </m.div>

          {isZoomOpen && activeMedia && (
            <div
              ref={lightboxRef}
              role="dialog"
              aria-modal="true"
              aria-label={resolveText(activeMedia.label, lang)}
              className="fixed inset-0 z-[60] bg-black/85 flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
              onClick={(event) => {
                event.stopPropagation();
                closeZoom();
              }}
            >
              <img
                src={activeMedia.src}
                alt={resolveText(activeMedia.alt, lang)}
                onClick={(event) => event.stopPropagation()}
                className="max-h-[90vh] max-w-[95vw] object-contain rounded-lg shadow-2xl cursor-default"
              />

              <button
                ref={lightboxCloseRef}
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  closeZoom();
                }}
                aria-label={t.modal.closeZoomAria}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              {hasGallery && (
                <>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handlePrevSlide();
                    }}
                    aria-label={t.modal.prevSlideAria}
                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleNextSlide();
                    }}
                    aria-label={t.modal.nextSlideAria}
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          )}
        </m.div>
      )}
    </AnimatePresence>
  );
}
