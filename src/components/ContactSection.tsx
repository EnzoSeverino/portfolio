import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT, PROFILE_LINKS } from '../data/content';
import { Reveal } from './MotionPrimitives';

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function ContactSection() {
  const { lang } = usePreferences();
  const t = CONTENT[lang].contact;
  const a11y = CONTENT[lang].a11y;
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-24 py-12 md:py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8"
    >
      <Reveal>
        <div className="bg-gradient-to-br from-indigo-50 via-rose-50/60 to-amber-50/70 dark:from-indigo-950/45 dark:via-rose-950/25 dark:to-amber-950/25 rounded-2xl border border-indigo-200/60 dark:border-white/10 p-6 sm:p-8 md:p-12 shadow-lg shadow-indigo-500/5 dark:shadow-none flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <span className="font-mono text-[11px] font-medium text-primary dark:text-[#bcc2ff] uppercase tracking-[0.06em] block mb-2.5">
              {t.eyebrow}
            </span>
            <h2 className="font-display text-[28px] sm:text-[38px] font-bold tracking-[-0.02em] text-on-surface dark:text-[#f3f0f4] leading-tight mb-3">
              {t.title}
            </h2>
            <p className="text-[15px] sm:text-lg leading-relaxed text-on-surface-variant dark:text-[#c2c2d1] mb-7 sm:mb-8">
              {t.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE_LINKS.email}`}
                className="inline-flex items-center gap-2 bg-primary-container text-on-primary text-[13px] sm:text-sm font-medium px-5 sm:px-6 py-3 rounded-xl hover:bg-primary transition-colors shadow-md shadow-indigo-500/20 break-all sm:break-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
              >
                <span>{PROFILE_LINKS.email}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 bg-white/80 dark:bg-white/10 text-on-surface dark:text-[#f3f0f4] text-[13px] font-medium px-4 py-3 rounded-xl border border-outline-variant/55 dark:border-white/15 hover:bg-white dark:hover:bg-white/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
              >
                {copied ? (
                  <>
                    <Check
                      className="w-4 h-4 text-primary dark:text-[#bcc2ff]"
                      aria-hidden="true"
                    />
                    <span>{t.copiedEmail}</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="w-4 h-4 text-on-surface-variant dark:text-[#c2c2d1]"
                      aria-hidden="true"
                    />
                    <span>{t.copyEmail}</span>
                  </>
                )}
              </button>

              <span className="sr-only" aria-live="polite">
                {copied ? a11y.emailCopiedAnnouncement : ''}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PROFILE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.linkedinAria}
              title="LinkedIn"
              className="w-10 h-10 rounded-full bg-white/80 dark:bg-white/10 border border-outline-variant/50 dark:border-white/15 flex items-center justify-center text-on-surface-variant dark:text-[#c2c2d1] hover:text-primary dark:hover:text-[#bcc2ff] hover:border-primary/40 dark:hover:border-[#bcc2ff]/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>

            <a
              href={PROFILE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.githubAria}
              title="GitHub"
              className="w-10 h-10 rounded-full bg-white/80 dark:bg-white/10 border border-outline-variant/50 dark:border-white/15 flex items-center justify-center text-on-surface-variant dark:text-[#c2c2d1] hover:text-primary dark:hover:text-[#bcc2ff] hover:border-primary/40 dark:hover:border-[#bcc2ff]/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>

            <a
              href={PROFILE_LINKS.cvUrl}
              download={PROFILE_LINKS.cvFileName}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white/85 dark:bg-white/10 border border-outline-variant/50 dark:border-white/15 text-on-surface dark:text-[#f3f0f4] hover:text-primary dark:hover:text-[#bcc2ff] hover:border-primary/40 dark:hover:border-[#bcc2ff]/40 transition-colors font-mono text-[12px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{t.downloadCv}</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
