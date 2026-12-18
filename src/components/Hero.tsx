import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Bot, Code2, Database, Terminal } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT, PROFILE_LINKS } from '../data/content';
import { EDITORIAL_EASE } from './MotionPrimitives';

const ITEM_ICONS = {
  fullstack: Code2,
  data: Database,
  ai: Bot,
} as const;

export function Hero() {
  const { lang } = usePreferences();
  const t = CONTENT[lang].hero;

  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-28">
      {/* Orbes mesh pastel sutiles únicamente en el fondo del Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 -translate-x-1/2 w-[540px] h-[360px] sm:w-[720px] sm:h-[440px] rounded-full bg-indigo-400/20 dark:bg-indigo-600/20 blur-3xl animate-orb-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-0 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full blur-3xl opacity-75 dark:opacity-45 animate-orb-reverse"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(79, 70, 229, 0.28) 0%, rgba(244, 63, 94, 0.22) 48%, rgba(245, 158, 11, 0.18) 80%, transparent 100%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna izquierda: propuesta de valor */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/90 dark:bg-white/[0.06] border border-indigo-200/70 dark:border-white/10 shadow-xs mb-6 sm:mb-8 max-w-full"
            >
              <span className="h-2 w-2 rounded-full bg-primary-container dark:bg-[#bcc2ff] shrink-0" />
              <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-on-surface-variant dark:text-[#c2c2d1] leading-snug">
                {t.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: EDITORIAL_EASE }}
              className="font-display text-[34px] leading-[1.15] sm:text-[46px] lg:text-[54px] lg:leading-[1.1] font-bold tracking-[-0.025em] text-on-surface dark:text-[#f3f0f4] mb-5 sm:mb-6"
            >
              {t.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: EDITORIAL_EASE }}
              className="text-base sm:text-lg leading-7 text-on-surface-variant dark:text-[#c2c2d1] max-w-2xl mb-8 sm:mb-10"
            >
              {t.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 bg-primary-container text-on-primary text-[13px] font-medium px-6 py-3 rounded-lg hover:bg-primary transition-colors shadow-md shadow-indigo-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
              >
                <span>{t.ctaProjects}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/75 dark:bg-white/[0.06] text-on-surface dark:text-[#f3f0f4] text-[13px] font-medium px-6 py-3 rounded-lg border border-outline-variant/70 dark:border-white/15 hover:bg-surface-container-low dark:hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
              >
                <span>{t.ctaGithub}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Columna derecha: tarjeta resumen ("Ficha rápida") */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.14, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <aside
              aria-label={t.quickCard.ariaLabel}
              className="bg-white/75 dark:bg-[#1e1e24]/80 backdrop-blur-md border border-outline-variant/35 dark:border-white/10 rounded-2xl p-6 shadow-lg shadow-indigo-500/5 dark:shadow-none transition-colors duration-200"
            >
              <div className="flex items-center justify-between pb-4 mb-2 border-b border-outline-variant/25 dark:border-white/10">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-on-surface-variant dark:text-[#c2c2d1]">
                  {t.quickCard.header}
                </span>
                <Terminal
                  className="w-4 h-4 text-primary dark:text-[#bcc2ff]"
                  aria-hidden="true"
                />
              </div>

              <div className="divide-y divide-outline-variant/25 dark:divide-white/10">
                {t.quickCard.items.map((item) => {
                  const Icon = ITEM_ICONS[item.id];
                  return (
                    <div key={item.id} className="py-4 flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-full bg-primary-fixed/65 dark:bg-[#3b4cca]/25 text-primary dark:text-[#bcc2ff] flex items-center justify-center shrink-0">
                        <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-[15px] font-semibold text-on-surface dark:text-[#f3f0f4] leading-snug">
                          {item.title}
                        </p>
                        <p className="text-[13px] sm:text-sm text-on-surface-variant dark:text-[#c2c2d1] leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 mt-2 border-t border-outline-variant/25 dark:border-white/10 flex items-center justify-between gap-3">
                <span className="font-mono text-[12px] text-on-surface-variant dark:text-[#c2c2d1]">
                  {t.quickCard.location}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed/65 dark:bg-[#3b4cca]/25 text-primary dark:text-[#bcc2ff] font-mono text-[11px] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-container dark:bg-[#bcc2ff]" />
                  {t.quickCard.status}
                </span>
              </div>
            </aside>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
