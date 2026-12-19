import type { Language } from '../context/PreferencesContext';

export type ProjectCategory = 'Full-Stack' | 'Datos' | 'Automatización / IA';

export type ProjectFilter = 'Todos' | ProjectCategory;

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  'Todos',
  'Full-Stack',
  'Datos',
  'Automatización / IA',
] as const;

export type LocalizedText = string | { es: string; en: string };

export function resolveText(text: LocalizedText, lang: Language): string {
  return typeof text === 'string' ? text : text[lang];
}

export interface ProjectMediaItem {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  label: LocalizedText;
}

export type ProjectArchitectureDiagramId = 'spendwise';

export interface Project {
  id: string;
  title: string;
  subtitle: LocalizedText;
  year: number;
  category: ProjectCategory;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  stack: string[];
  image?: string;
  imageAlt?: LocalizedText;
  gallery?: ProjectMediaItem[];
  architectureDiagram?: ProjectArchitectureDiagramId;
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
  architecture?: LocalizedText[];
  learnings?: LocalizedText[];
}

export const PROJECTS: Project[] = [
  {
    id: 'spendwise',
    title: 'SpendWise',
    subtitle: {
      es: 'Gestión de finanzas personales multimoneda y presupuestos',
      en: 'Multi-currency personal finance and budgeting app',
    },
    year: 2026,
    category: 'Full-Stack',
    summary: {
      es: 'Aplicación web full-stack para registrar ingresos y gastos por billetera o banco, controlar presupuestos mensuales con alertas proactivas y analizar la evolución financiera.',
      en: 'Full-stack web application to track income and expenses by wallet or bank, monitor monthly budgets with proactive alerts, and analyze financial trends.',
    },
    problem: {
      es: 'El seguimiento de finanzas personales suele fragmentarse entre planillas y múltiples billeteras o bancos (Mercado Pago, Ualá, cuentas bancarias y efectivo), dificultando ver el balance consolidado, controlar límites mensuales y distinguir movimientos en ARS y USD.',
      en: 'Personal finance tracking is often scattered across spreadsheets and multiple wallets or banks (Mercado Pago, Ualá, bank accounts, and cash), making it hard to see a consolidated balance, track monthly limits, and separate ARS and USD transactions.',
    },
    solution: {
      es: 'Desarrollé una plataforma full-stack con FastAPI, PostgreSQL y React + TypeScript que centraliza cuentas, categorías, transacciones recurrentes, cuotas y metas de ahorro. Incluye dashboard analítico con KPIs y gráficos interactivos, alertas automáticas al 80% y 100% del presupuesto, autenticación JWT + Google OAuth y acceso de un clic a una cuenta demo precargada.',
      en: 'I built a full-stack platform with FastAPI, PostgreSQL, and React + TypeScript that centralizes accounts, categories, recurring transactions, installments, and savings goals. It includes an analytics dashboard with KPIs and interactive charts, automated 80% and 100% budget alerts, JWT + Google OAuth authentication, and one-click access to a preloaded demo account.',
    },
    stack: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Google OAuth'],
    image: '/images/spendwise-dashboard.webp',
    imageAlt: {
      es: 'Dashboard de SpendWise mostrando balance total, KPIs mensuales, evolución de ingresos y gastos, distribución por categoría y alertas de presupuesto',
      en: 'SpendWise dashboard showing total balance, monthly KPIs, income and expense trends, category breakdown, and budget alerts',
    },
    gallery: [
      {
        src: '/images/spendwise-dashboard.webp',
        label: { es: 'Dashboard', en: 'Dashboard' },
        caption: {
          es: 'Balance total, KPIs mensuales, evolución de ingresos/gastos y alertas de presupuesto.',
          en: 'Total balance, monthly KPIs, income/expense trends, and budget alerts.',
        },
        alt: {
          es: 'Dashboard de SpendWise mostrando balance total, KPIs mensuales, evolución de ingresos y gastos, distribución por categoría y alertas de presupuesto',
          en: 'SpendWise dashboard showing total balance, monthly KPIs, income and expense trends, category breakdown, and budget alerts',
        },
      },
      {
        src: '/images/spendwise-transactions.webp',
        label: { es: 'Transacciones', en: 'Transactions' },
        caption: {
          es: 'Historial completo de movimientos con filtros por tipo, categoría, cuenta y mes.',
          en: 'Complete transaction history with filters by type, category, account, and month.',
        },
        alt: {
          es: 'Vista de transacciones de SpendWise con tarjetas de cuentas, barra de búsqueda, filtros avanzados y tabla paginada de movimientos',
          en: 'SpendWise transactions view with account summary cards, search bar, advanced filters, and paginated ledger table',
        },
      },
    ],
    architectureDiagram: 'spendwise',
    repoUrl: 'https://github.com/EnzoSeverino/spendwise',
    liveUrl: 'https://spendwise-alpha-orcin.vercel.app',
    featured: true,
    architecture: [
      {
        es: 'Frontend SPA en React + Vite + TypeScript + Tailwind CSS con TanStack Query para caché de servidor y Recharts para visualización financiera, desplegado en Vercel.',
        en: 'SPA frontend built with React + Vite + TypeScript + Tailwind CSS using TanStack Query for server caching and Recharts for financial visualization, deployed on Vercel.',
      },
      {
        es: 'Backend REST asíncrono en FastAPI con Pydantic, SQLAlchemy async (asyncpg) y migraciones versionadas con Alembic sobre PostgreSQL.',
        en: 'Async REST backend in FastAPI with Pydantic, SQLAlchemy async (asyncpg), and versioned Alembic migrations on PostgreSQL.',
      },
      {
        es: 'Autenticación con JWT, refresh tokens persistidos, Google OAuth y cuenta demo precargada para evaluación inmediata sin fricción.',
        en: 'Authentication with JWT, persisted refresh tokens, Google OAuth, and a preloaded demo account for instant frictionless evaluation.',
      },
      {
        es: 'Modelado relacional normalizado: usuarios, cuentas/billeteras, categorías, transacciones, presupuestos, metas de ahorro y movimientos recurrentes.',
        en: 'Normalized relational schema: users, accounts/wallets, categories, transactions, budgets, savings goals, and recurring transactions.',
      },
    ],
    learnings: [
      {
        es: 'Diseño de agregaciones SQL eficientes para KPIs mensuales, comparativas intermensuales y alertas de presupuesto al 80% y 100% sin sobrecargar el cliente.',
        en: 'Designing efficient SQL aggregations for monthly KPIs, month-over-month comparisons, and 80%/100% budget alerts without overloading the client.',
      },
      {
        es: 'Arquitectura en capas limpia (routers, schemas, services y models) y configuración desacoplada por variables de entorno para deploy multi-servicio.',
        en: 'Clean layered architecture (routers, schemas, services, and models) and environment-driven configuration for multi-service deployment.',
      },
      {
        es: 'Decisiones orientadas al uso real cotidiano: modo privacidad para ocultar montos, presets de billeteras locales y onboarding inmediato con cuenta demo.',
        en: 'Decisions tailored to everyday use: privacy mode to mask amounts, local wallet presets, and instant onboarding via a demo account.',
      },
    ],
  },
];
