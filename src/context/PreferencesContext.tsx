import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'es' | 'en';
export type Theme = 'light' | 'dark';

interface PreferencesContextValue {
  lang: Language;
  theme: Theme;
  toggleLang: () => void;
  toggleTheme: () => void;
}

const LANG_STORAGE_KEY = 'portfolio-lang';
const THEME_STORAGE_KEY = 'portfolio-theme';

const PAGE_TITLES: Record<Language, string> = {
  es: 'Enzo Severino — Full-Stack, Datos & Automatización con IA',
  en: 'Enzo Severino — Full-Stack, Data & AI Automation',
};

const PAGE_DESCRIPTIONS: Record<Language, string> = {
  es: 'Portfolio de Enzo Severino, Técnico Universitario en Programación (UTN Mendoza). Desarrollo web Full-Stack con React, TypeScript y FastAPI, análisis de datos con Python y SQL, y automatización con n8n y LLMs.',
  en: 'Portfolio of Enzo Severino, University Programming Technician (UTN Mendoza). Full-Stack web development with React, TypeScript, and FastAPI, data analytics with Python and SQL, and automation with n8n and LLMs.',
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function getInitialLang(): Language {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    return stored === 'en' ? 'en' : 'es';
  } catch {
    return 'es';
  }
}

function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage restrictions
    }
    document.documentElement.lang = lang;
    document.title = PAGE_TITLES[lang];

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', PAGE_DESCRIPTIONS[lang]);
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleLang = () => setLang((prev) => (prev === 'es' ? 'en' : 'es'));
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <PreferencesContext.Provider value={{ lang, theme, toggleLang, toggleTheme }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used inside PreferencesProvider');
  }
  return context;
}
