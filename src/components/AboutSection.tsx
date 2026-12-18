import { Award, Bot, Code2, Database, GraduationCap, Languages, Layers } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT, type CapabilityId, type CredentialId } from '../data/content';
import { Reveal } from './MotionPrimitives';

const CREDENTIAL_ICONS: Record<CredentialId, typeof GraduationCap> = {
  education: GraduationCap,
  certification: Award,
  languages: Languages,
};

const CAPABILITY_ICONS: Record<CapabilityId, typeof Code2> = {
  fullstack: Code2,
  data: Database,
  ai: Bot,
  infra: Layers,
};

export function AboutSection() {
  const { lang } = usePreferences();
  const t = CONTENT[lang].about;

  return (
    <section
      id="sobre-mi"
      className="scroll-mt-24 py-16 md:py-24 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 border-t border-outline-variant/30 dark:border-white/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Columna izquierda: bio breve + credenciales */}
        <Reveal className="lg:col-span-5">
          <span className="font-mono text-[11px] font-medium text-primary dark:text-[#bcc2ff] uppercase tracking-[0.06em] block mb-2">
            {t.eyebrow}
          </span>
          <h2 className="font-display text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-on-surface dark:text-[#f3f0f4] leading-tight mb-5">
            {t.title}
          </h2>

          <div className="space-y-4 mb-7">
            {t.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-[15px] sm:text-base leading-relaxed text-on-surface-variant dark:text-[#c2c2d1]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="space-y-3 pt-5 border-t border-outline-variant/30 dark:border-white/10">
            {t.credentials.map((credential) => {
              const Icon = CREDENTIAL_ICONS[credential.id];
              return (
                <li key={credential.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary-fixed/60 dark:bg-[#3b4cca]/25 text-primary dark:text-[#bcc2ff] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-[14px] font-semibold text-on-surface dark:text-[#f3f0f4] leading-snug">
                      {credential.label}
                    </p>
                    <p className="font-mono text-[11px] text-on-surface-variant dark:text-[#c2c2d1] leading-snug mt-0.5">
                      {credential.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Columna derecha: 4 tarjetas apiladas de Capacidades clave */}
        <div className="lg:col-span-7">
          <Reveal>
            <span className="font-mono text-[11px] font-medium text-on-surface-variant dark:text-[#c2c2d1] uppercase tracking-[0.06em] block mb-4">
              {t.capabilitiesEyebrow}
            </span>
          </Reveal>

          <div className="flex flex-col gap-3">
            {t.capabilities.map((capability, index) => {
              const Icon = CAPABILITY_ICONS[capability.id];
              return (
                <Reveal key={capability.id} delay={index * 0.06} y={14}>
                  <div className="bg-surface-container-low/80 dark:bg-white/[0.04] rounded-xl px-5 py-4 border border-outline-variant/25 dark:border-white/10 hover:border-primary/25 dark:hover:border-[#bcc2ff]/25 transition-colors flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-display text-[16px] font-bold text-on-surface dark:text-[#f3f0f4] mb-1">
                        {capability.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-on-surface-variant dark:text-[#c2c2d1]">
                        {capability.description}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary-fixed/65 dark:bg-[#3b4cca]/25 text-primary dark:text-[#bcc2ff] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
