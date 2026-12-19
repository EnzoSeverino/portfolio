import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SmoothScroll } from './components/SmoothScroll';
import { PreferencesProvider, usePreferences } from './context/PreferencesContext';
import { CONTENT } from './data/content';

function AppShell() {
  const { lang } = usePreferences();

  return (
    <div className="min-h-screen flex flex-col bg-surface dark:bg-[#141418] text-on-surface dark:text-[#f3f0f4] transition-colors duration-200">
      <SmoothScroll />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary-container focus:text-on-primary focus:text-sm focus:font-medium focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-primary dark:focus:outline-[#bcc2ff]"
      >
        {CONTENT[lang].a11y.skipToContent}
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <ProjectsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <PreferencesProvider>
          <AppShell />
          <Analytics />
        </PreferencesProvider>
      </LazyMotion>
    </MotionConfig>
  );
}
