import { ArrowDown, ArrowRight, BellRing, Database, Globe, Server, ShieldCheck } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

const DIAGRAM_COPY = {
  es: {
    ariaLabel:
      'Diagrama de arquitectura de SpendWise: Frontend SPA en Vercel conectado por REST JSON y JWT a un backend FastAPI, conectado por SQL y Alembic a PostgreSQL, con capas de autenticación y alertas de presupuesto.',
    headerLabel: 'Flujo de arquitectura',
    flowApi: 'REST JSON + JWT',
    flowDb: 'SQL · Alembic',
    frontend: {
      title: 'Frontend SPA',
      badge: 'Vercel',
      stack: 'React · TypeScript · Vite',
      libs: 'TanStack Query · Recharts',
      detail: 'Dashboard, filtros y caché de servidor',
    },
    backend: {
      title: 'API Backend',
      badge: 'FastAPI',
      stack: 'Routers · Services · Pydantic',
      libs: 'SQLAlchemy Async (asyncpg)',
      detail: 'Reglas de negocio, KPIs y alertas 80/100%',
    },
    database: {
      title: 'Base de Datos',
      badge: 'PostgreSQL',
      stack: 'Esquema normalizado',
      libs: 'Migraciones con Alembic',
      detail: 'Cuentas, transacciones, presupuestos, metas y recurrentes',
    },
    auth: {
      title: 'Auth & Seguridad',
      detail: 'JWT + Refresh Tokens persistidos · Google OAuth',
    },
    alerts: {
      title: 'Agregaciones & Alertas',
      detail: 'Consultas SQL multimoneda (ARS/USD) y alertas de presupuesto al 80% y 100%',
    },
  },
  en: {
    ariaLabel:
      'SpendWise architecture diagram: SPA frontend on Vercel connected via REST JSON and JWT to a FastAPI backend, connected via SQL and Alembic to PostgreSQL, with authentication and budget alert layers.',
    headerLabel: 'Architecture flow',
    flowApi: 'REST JSON + JWT',
    flowDb: 'SQL · Alembic',
    frontend: {
      title: 'Frontend SPA',
      badge: 'Vercel',
      stack: 'React · TypeScript · Vite',
      libs: 'TanStack Query · Recharts',
      detail: 'Dashboard, filters, and server caching',
    },
    backend: {
      title: 'API Backend',
      badge: 'FastAPI',
      stack: 'Routers · Services · Pydantic',
      libs: 'SQLAlchemy Async (asyncpg)',
      detail: 'Business rules, KPIs, and 80/100% alerts',
    },
    database: {
      title: 'Database',
      badge: 'PostgreSQL',
      stack: 'Normalized schema',
      libs: 'Alembic migrations',
      detail: 'Accounts, transactions, budgets, goals, and recurring items',
    },
    auth: {
      title: 'Auth & Security',
      detail: 'JWT + persisted Refresh Tokens · Google OAuth',
    },
    alerts: {
      title: 'Aggregations & Alerts',
      detail: 'Multi-currency SQL queries (ARS/USD) and 80% / 100% budget alerts',
    },
  },
} as const;

function FlowConnector({ label }: { label: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex md:flex-col items-center justify-center gap-1.5 py-1 md:py-0 md:px-1 text-primary dark:text-[#bcc2ff]"
    >
      <ArrowDown className="w-4 h-4 md:hidden" />
      <ArrowRight className="w-4 h-4 hidden md:block" />
      <span className="font-mono text-[10px] font-medium whitespace-nowrap text-on-surface-variant dark:text-[#c2c2d1] bg-surface-container-lowest dark:bg-[#1e1e24] border border-outline-variant/40 dark:border-white/10 rounded-full px-2 py-0.5">
        {label}
      </span>
    </div>
  );
}

export function SpendWiseArchitectureDiagram() {
  const { lang } = usePreferences();
  const c = DIAGRAM_COPY[lang];

  return (
    <div
      role="figure"
      aria-label={c.ariaLabel}
      className="rounded-xl bg-surface-container-low/80 dark:bg-white/[0.03] border border-outline-variant/35 dark:border-white/10 p-4 sm:p-5 mb-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-outline-variant/30 dark:border-white/10">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-on-surface-variant dark:text-[#c2c2d1]">
          {c.headerLabel}
        </span>
        <span className="font-mono text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-primary-fixed/65 dark:bg-[#3b4cca]/25 text-primary dark:text-[#bcc2ff]">
          Vercel · FastAPI · PostgreSQL
        </span>
      </div>

      {/* Flujo principal de 3 nodos */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-2 md:gap-1.5">
        {/* Frontend */}
        <div className="rounded-lg bg-surface-container-lowest dark:bg-[#1e1e24] border border-outline-variant/45 dark:border-white/10 p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="w-7 h-7 rounded-lg bg-primary-fixed/70 dark:bg-[#3b4cca]/25 text-primary dark:text-[#bcc2ff] flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-full bg-surface-container-low dark:bg-white/[0.06] text-on-surface-variant dark:text-[#c2c2d1] border border-outline-variant/30 dark:border-white/10">
                {c.frontend.badge}
              </span>
            </div>
            <p className="font-display text-[13px] font-bold text-on-surface dark:text-[#f3f0f4] leading-snug mb-1">
              {c.frontend.title}
            </p>
            <p className="font-mono text-[10.5px] text-primary dark:text-[#bcc2ff] leading-snug">
              {c.frontend.stack}
            </p>
            <p className="font-mono text-[10px] text-on-surface-variant dark:text-[#c2c2d1] leading-snug mt-0.5">
              {c.frontend.libs}
            </p>
          </div>
          <p className="text-[11.5px] leading-snug text-on-surface-variant dark:text-[#c2c2d1] mt-2.5 pt-2 border-t border-outline-variant/25 dark:border-white/10">
            {c.frontend.detail}
          </p>
        </div>

        <FlowConnector label={c.flowApi} />

        {/* Backend */}
        <div className="rounded-lg bg-surface-container-lowest dark:bg-[#1e1e24] border border-indigo-200/80 dark:border-[#bcc2ff]/25 p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="w-7 h-7 rounded-lg bg-primary-fixed/80 dark:bg-[#3b4cca]/30 text-primary dark:text-[#bcc2ff] flex items-center justify-center shrink-0">
                <Server className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary-fixed/55 dark:bg-[#3b4cca]/25 text-primary dark:text-[#bcc2ff]">
                {c.backend.badge}
              </span>
            </div>
            <p className="font-display text-[13px] font-bold text-on-surface dark:text-[#f3f0f4] leading-snug mb-1">
              {c.backend.title}
            </p>
            <p className="font-mono text-[10.5px] text-primary dark:text-[#bcc2ff] leading-snug">
              {c.backend.stack}
            </p>
            <p className="font-mono text-[10px] text-on-surface-variant dark:text-[#c2c2d1] leading-snug mt-0.5">
              {c.backend.libs}
            </p>
          </div>
          <p className="text-[11.5px] leading-snug text-on-surface-variant dark:text-[#c2c2d1] mt-2.5 pt-2 border-t border-outline-variant/25 dark:border-white/10">
            {c.backend.detail}
          </p>
        </div>

        <FlowConnector label={c.flowDb} />

        {/* Database */}
        <div className="rounded-lg bg-surface-container-lowest dark:bg-[#1e1e24] border border-outline-variant/45 dark:border-white/10 p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="w-7 h-7 rounded-lg bg-primary-fixed/70 dark:bg-[#3b4cca]/25 text-primary dark:text-[#bcc2ff] flex items-center justify-center shrink-0">
                <Database className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-full bg-surface-container-low dark:bg-white/[0.06] text-on-surface-variant dark:text-[#c2c2d1] border border-outline-variant/30 dark:border-white/10">
                {c.database.badge}
              </span>
            </div>
            <p className="font-display text-[13px] font-bold text-on-surface dark:text-[#f3f0f4] leading-snug mb-1">
              {c.database.title}
            </p>
            <p className="font-mono text-[10.5px] text-primary dark:text-[#bcc2ff] leading-snug">
              {c.database.stack}
            </p>
            <p className="font-mono text-[10px] text-on-surface-variant dark:text-[#c2c2d1] leading-snug mt-0.5">
              {c.database.libs}
            </p>
          </div>
          <p className="text-[11.5px] leading-snug text-on-surface-variant dark:text-[#c2c2d1] mt-2.5 pt-2 border-t border-outline-variant/25 dark:border-white/10">
            {c.database.detail}
          </p>
        </div>
      </div>

      {/* Capa transversal inferior */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
        <div className="rounded-lg bg-surface-container-lowest/85 dark:bg-[#1e1e24]/80 border border-outline-variant/35 dark:border-white/10 px-3.5 py-2.5 flex items-start gap-2.5">
          <ShieldCheck
            className="w-4 h-4 text-primary dark:text-[#bcc2ff] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="font-display text-[12px] font-semibold text-on-surface dark:text-[#f3f0f4] leading-snug">
              {c.auth.title}
            </p>
            <p className="text-[11.5px] leading-snug text-on-surface-variant dark:text-[#c2c2d1] mt-0.5">
              {c.auth.detail}
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-surface-container-lowest/85 dark:bg-[#1e1e24]/80 border border-outline-variant/35 dark:border-white/10 px-3.5 py-2.5 flex items-start gap-2.5">
          <BellRing
            className="w-4 h-4 text-primary dark:text-[#bcc2ff] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="font-display text-[12px] font-semibold text-on-surface dark:text-[#f3f0f4] leading-snug">
              {c.alerts.title}
            </p>
            <p className="text-[11.5px] leading-snug text-on-surface-variant dark:text-[#c2c2d1] mt-0.5">
              {c.alerts.detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
