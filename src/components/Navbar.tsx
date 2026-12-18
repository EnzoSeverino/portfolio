import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT } from '../data/content';

type SectionId = 'proyectos' | 'sobre-mi' | 'contacto';

const SECTION_IDS: SectionId[] = ['proyectos', 'sobre-mi', 'contacto'];

export function Navbar() {
  const { lang, theme, toggleLang, toggleTheme } = usePreferences();
  const t = CONTENT[lang].nav;
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          setActiveSection(id);
        } else if (window.scrollY < 200) {
          setActiveSection(null);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const navLinkClass = (sectionId: SectionId) => {
    const isActive = activeSection === sectionId;
    return `text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff] rounded-sm ${
      isActive
        ? 'text-primary dark:text-[#bcc2ff]'
        : 'text-on-surface-variant dark:text-[#c2c2d1] hover:text-on-surface dark:hover:text-white'
    }`;
  };

  return (
    <div className="sticky top-4 z-50 px-3 sm:px-6">
      <header className="max-w-4xl mx-auto px-3.5 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-2 sm:gap-4 bg-surface/85 dark:bg-[#1e1e24]/85 backdrop-blur-md rounded-full border border-outline-variant/40 dark:border-white/10 shadow-[0_4px_20px_-2px_rgba(24,24,27,0.06)] dark:shadow-none transition-colors duration-200">
        <a
          href="#"
          className="font-display font-bold text-[15px] sm:text-lg tracking-tight text-on-surface dark:text-[#f3f0f4] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff] rounded-sm"
        >
          Enzo Severino
        </a>

        <nav aria-label={t.ariaLabel} className="hidden md:flex items-center gap-7">
          <a
            href="#proyectos"
            aria-current={activeSection === 'proyectos' ? 'location' : undefined}
            className={navLinkClass('proyectos')}
          >
            {t.projects}
          </a>
          <a
            href="#sobre-mi"
            aria-current={activeSection === 'sobre-mi' ? 'location' : undefined}
            className={navLinkClass('sobre-mi')}
          >
            {t.about}
          </a>
          <a
            href="#contacto"
            aria-current={activeSection === 'contacto' ? 'location' : undefined}
            className={navLinkClass('contacto')}
          >
            {t.contact}
          </a>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.langToggleAria}
            className="inline-flex items-center justify-center font-mono text-[11px] sm:text-[12px] font-medium px-2 sm:px-2.5 py-1.5 rounded-full text-on-surface-variant dark:text-[#c2c2d1] hover:text-on-surface dark:hover:text-white hover:bg-surface-container-low dark:hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
          >
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.themeToLightAria : t.themeToDarkAria}
            className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full text-on-surface-variant dark:text-[#c2c2d1] hover:text-on-surface dark:hover:text-white hover:bg-surface-container-low dark:hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contacto"
            className="inline-flex items-center justify-center bg-primary-container text-on-primary text-[12px] sm:text-[13px] font-medium px-3 sm:px-5 py-1.5 sm:py-2 rounded-full hover:bg-primary transition-colors shadow-sm shadow-indigo-500/20 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff]"
          >
            {t.cta}
          </a>
        </div>
      </header>
    </div>
  );
}
