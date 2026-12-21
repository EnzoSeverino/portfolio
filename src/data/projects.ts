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

export type ProjectArchitectureDiagramId = 'spendwise' | 'osint-threat-monitor';

export interface ProjectMetric {
  value: LocalizedText;
  label: LocalizedText;
}

export interface Project {
  id: string;
  title: string;
  subtitle: LocalizedText;
  year: number;
  categories: ProjectCategory[];
  badge?: LocalizedText;
  metrics?: ProjectMetric[];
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
    categories: ['Full-Stack'],
    badge: { es: 'Demo en vivo', en: 'Live Demo' },
    metrics: [
      { value: 'ARS / USD', label: { es: 'Multimoneda', en: 'Multi-currency' } },
      {
        value: '80% / 100%',
        label: { es: 'Alertas de presupuesto', en: 'Budget alerts' },
      },
      { value: 'JWT + OAuth', label: { es: 'Autenticación', en: 'Authentication' } },
      { value: { es: '1 clic', en: '1 click' }, label: { es: 'Cuenta demo', en: 'Demo account' } },
    ],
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
  {
    id: 'osint-threat-monitor',
    title: 'OSINT Threat Monitor',
    subtitle: {
      es: 'Monitoreo automatizado de amenazas de ciberseguridad en Reddit · Trabajo Final Integrador — UTN Mendoza',
      en: 'Automated cybersecurity threat monitoring on Reddit · Capstone Project — UTN Mendoza',
    },
    year: 2026,
    categories: ['Automatización / IA', 'Datos'],
    badge: 'TFI · UTN Mendoza',
    metrics: [
      {
        value: '724',
        label: { es: 'Posts ingeridos', en: 'Posts ingested' },
      },
      {
        value: { es: '84,7%', en: '84.7%' },
        label: { es: 'Precisión validada (n=352)', en: 'Validated precision (n=352)' },
      },
      { value: '17', label: { es: 'Nodos n8n', en: 'n8n nodes' } },
      { value: '352', label: { es: 'Casos etiquetados', en: 'Labeled cases' } },
    ],
    summary: {
      es: 'Pipeline ETL automatizado en n8n que recolecta publicaciones de comunidades técnicas de Reddit, las seudonimiza, las clasifica por tipo de amenaza, extrae entidades (CVE, dominios, IP, correos, productos) y las persiste en PostgreSQL para su análisis.',
      en: 'Automated n8n ETL pipeline that collects posts from technical Reddit communities, pseudonymizes them, classifies them by threat type, extracts entities (CVEs, domains, IPs, emails, products), and stores them in PostgreSQL for analysis.',
    },
    problem: {
      es: 'Las comunidades técnicas generan un volumen enorme de ruido, el acceso programático está restringido (endpoint JSON con 403 y límites de tasa en RSS) y los datos de autores deben protegerse conforme a la Ley 25.326 de protección de datos personales.',
      en: 'Technical communities generate massive noise, programmatic access is restricted (JSON endpoint returning 403 and RSS rate limits), and author data must be protected under Argentina’s Law 25.326 on personal data protection.',
    },
    solution: {
      es: 'Diseñé un pipeline idempotente en n8n (17 nodos) sobre PostgreSQL 18 (5 tablas) con un clasificador heurístico bilingüe ES/EN (9 categorías, 201 términos), extracción de entidades, un motor de umbrales Poisson para anomalías, seudonimización de autores con HMAC-SHA-256 y una API de consulta de solo lectura en FastAPI. Sobre un corpus de 724 publicaciones, el clasificador asignó 170 a 8 categorías de amenaza y alcanzó 84,7% de precisión en una validación manual de 352 casos.',
      en: 'I designed an idempotent n8n pipeline (17 nodes) on PostgreSQL 18 (5 tables) with a bilingual ES/EN heuristic classifier (9 categories, 201 terms), entity extraction, a Poisson threshold engine for anomalies, HMAC-SHA-256 author pseudonymization, and a read-only FastAPI query API. On a corpus of 724 posts, the classifier assigned 170 to 8 threat categories and reached 84.7% precision in a manual validation of 352 cases.',
    },
    stack: [
      'n8n',
      'PostgreSQL',
      'Docker',
      'Python',
      'FastAPI',
      'JavaScript',
      'HMAC-SHA-256',
      'RSS/Atom',
      'Pytest',
      'Poisson',
    ],
    image: '/images/osint-overview.webp',
    imageAlt: {
      es: 'Resumen ejecutivo del OSINT Threat Monitor con 724 publicaciones ingeridas, 170 amenazas, 84,7% de precisión y 400 entidades extraídas',
      en: 'OSINT Threat Monitor executive overview with 724 ingested posts, 170 threats, 84.7% precision, and 400 extracted entities',
    },
    gallery: [
      {
        src: '/images/osint-overview.webp',
        label: { es: 'Resumen', en: 'Overview' },
        caption: {
          es: 'KPIs del corpus, flujo ETL y distribución de publicaciones por comunidad.',
          en: 'Corpus KPIs, ETL flow, and post distribution by community.',
        },
        alt: {
          es: 'Resumen ejecutivo del OSINT Threat Monitor con 724 publicaciones ingeridas, 170 amenazas, 84,7% de precisión y 400 entidades extraídas',
          en: 'OSINT Threat Monitor executive overview with 724 ingested posts, 170 threats, 84.7% precision, and 400 extracted entities',
        },
      },
      {
        src: '/images/osint-ingestion-categories.webp',
        label: { es: 'Ingesta y categorías', en: 'Ingestion & categories' },
        caption: {
          es: 'Serie diaria de ingesta (con backfill inicial y hueco operativo) y categorías de amenaza detectadas.',
          en: 'Daily ingestion series (with initial backfill and operational gap) and detected threat categories.',
        },
        alt: {
          es: 'Gráfico de barras de publicaciones ingeridas por día del 01 al 17 de octubre y barras horizontales con las 8 categorías de amenaza, lideradas por Malware y Vulnerabilidades',
          en: 'Bar chart of posts ingested per day from October 1 to 17 and horizontal bars for the 8 threat categories, led by Malware and Vulnerabilities',
        },
      },
      {
        src: '/images/osint-validation-entities.webp',
        label: { es: 'Validación', en: 'Validation' },
        caption: {
          es: 'Métricas sobre 352 casos etiquetados, precisión por comunidad y entidades extraídas.',
          en: 'Metrics on 352 labeled cases, precision by community, and extracted entities.',
        },
        alt: {
          es: 'Panel de validación con precisión 84,7%, recall ponderado 61,2%, F1 0,711, precisión por comunidad y tabla de entidades extraídas',
          en: 'Validation panel with 84.7% precision, 61.2% weighted recall, 0.711 F1, precision by community, and an extracted entities table',
        },
      },
    ],
    architectureDiagram: 'osint-threat-monitor',
    repoUrl: 'https://github.com/Valentino-24/tfi-osint-n8n',
    featured: true,
    architecture: [
      {
        es: 'Extracción desde RSS/Atom públicos (new/.rss) de r/netsec, r/Malware y r/devsarg, con espera de 60 s entre solicitudes y un centinela que evita fallos silenciosos ante HTTP 429.',
        en: 'Extraction from public RSS/Atom feeds (new/.rss) of r/netsec, r/Malware, and r/devsarg, with a 60 s wait between requests and a sentinel that prevents silent failures on HTTP 429.',
      },
      {
        es: 'Carga idempotente en PostgreSQL 18 (5 tablas, 5 índices) mediante ON CONFLICT DO UPDATE, con integridad referencial.',
        en: 'Idempotent loading into PostgreSQL 18 (5 tables, 5 indexes) via ON CONFLICT DO UPDATE, with referential integrity.',
      },
      {
        es: 'Seudonimización del autor con HMAC-SHA-256 y clave por entorno (sin persistir el autor original) y rol de base de datos de solo lectura (SELECT) para la API de consulta en FastAPI.',
        en: 'Author pseudonymization with HMAC-SHA-256 and a per-environment key (the original author is never stored), plus a read-only (SELECT) database role for the FastAPI query API.',
      },
      {
        es: 'Motor de umbrales Poisson (ventana móvil de 11 días, piso de 3) que registró 112 evaluaciones en una tabla de alertas; el envío por Telegram está implementado y deshabilitado por defecto.',
        en: 'Poisson threshold engine (11-day rolling window, floor of 3) that logged 112 evaluations in an alerts table; Telegram delivery is implemented and disabled by default.',
      },
    ],
    learnings: [
      {
        es: 'Detección de fallos silenciosos: un centinela ante HTTP 429 dentro del loop y la corrección de un bug de recurrencia en el cálculo de Poisson.',
        en: 'Detecting silent failures: a sentinel for HTTP 429 inside the loop and a fix for a recurrence bug in the Poisson calculation.',
      },
      {
        es: 'Rigor estadístico en la validación: recall ponderado de 61,2% reportado sin maquillaje y separación entre el backfill inicial de 287 publicaciones y el régimen operativo.',
        en: 'Statistical rigor in validation: weighted recall of 61.2% reported as-is, and separation between the initial 287-post backfill and the operating regime.',
      },
      {
        es: 'Seguridad en la capa de datos: seudonimización con HMAC-SHA-256 sin persistir al autor y principio de mínimo privilegio con un rol de solo SELECT.',
        en: 'Security at the data layer: HMAC-SHA-256 pseudonymization without storing the author, and least privilege with a SELECT-only role.',
      },
    ],
  },
];
