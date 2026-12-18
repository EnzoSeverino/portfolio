import { usePreferences } from '../context/PreferencesContext';
import { CONTENT } from '../data/content';

export function Footer() {
  const { lang } = usePreferences();
  const t = CONTENT[lang].footer;

  return (
    <footer className="border-t border-outline-variant/30 dark:border-white/10 bg-surface dark:bg-[#141418] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[12px] text-on-surface-variant dark:text-[#c2c2d1] text-center sm:text-left">
          {t.rights}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href="#proyectos"
            className="text-[13px] font-medium text-on-surface-variant dark:text-[#c2c2d1] hover:text-on-surface dark:hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff] rounded-sm"
          >
            {t.projects}
          </a>
          <a
            href="#sobre-mi"
            className="text-[13px] font-medium text-on-surface-variant dark:text-[#c2c2d1] hover:text-on-surface dark:hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff] rounded-sm"
          >
            {t.about}
          </a>
          <a
            href="#contacto"
            className="text-[13px] font-medium text-on-surface-variant dark:text-[#c2c2d1] hover:text-on-surface dark:hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:focus-visible:outline-[#bcc2ff] rounded-sm"
          >
            {t.contact}
          </a>
        </div>
      </div>
    </footer>
  );
}
