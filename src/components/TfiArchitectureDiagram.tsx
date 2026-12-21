import { ArrowDown, ArrowRight, Activity, Database, Rss, ShieldCheck, Workflow } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

interface FlowNode {
  title: string;
  badge: string;
  stack: string;
  libs: string;
  detail: string;
}

const DIAGRAM_COPY = {
  es: {
    ariaLabel:
      'Diagrama de arquitectura de OSINT Threat Monitor: feeds RSS/Atom públicos de Reddit procesados por un pipeline ETL de 17 nodos en n8n y persistidos en PostgreSQL 18, con una capa de privacidad y seguridad y un motor de anomalías Poisson.',
    headerLabel: 'Flujo de arquitectura',
    headerBadge: 'RSS/Atom · n8n · PostgreSQL',
    flowExtract: 'Extracción',
    flowLoad: 'Carga idempotente',
    source: {
      title: 'Fuentes públicas',
      badge: 'Reddit RSS/Atom',
      stack: 'r/netsec · r/Malware · r/devsarg',
      libs: 'new/.rss?limit=100',
      detail: 'Sin endpoint JSON (403): se consume el feed público de cada comunidad',
    },
    etl: {
      title: 'Pipeline ETL',
      badge: 'n8n · 17 nodos',
      stack: 'Wait 60 s · Parse · HMAC',
      libs: 'Clasificador · Entidades',
      detail: 'Centinela _skip ante HTTP 429 para evitar fallos silenciosos',
    },
    db: {
      title: 'Base de datos',
      badge: 'PostgreSQL 18',
      stack: 'tesi_osint · 5 tablas · 5 índices',
      libs: 'ON CONFLICT DO UPDATE',
      detail: 'Carga idempotente: reejecutar el flujo no duplica publicaciones',
    },
    privacy: {
      title: 'Privacidad y seguridad',
      detail:
        'Autor seudonimizado con HMAC-SHA-256 y clave por entorno (Ley 25.326) · rol tfi_lectura solo SELECT para la API FastAPI de consulta',
    },
    anomalies: {
      title: 'Motor de anomalías y alertas',
      detail:
        'Umbral Poisson (ventana móvil de 11 días, piso 3) · 112 evaluaciones · alertas en estado PENDIENTE · Telegram implementado y deshabilitado por defecto',
    },
  },
  en: {
    ariaLabel:
      'OSINT Threat Monitor architecture diagram: public Reddit RSS/Atom feeds processed by a 17-node n8n ETL pipeline and stored in PostgreSQL 18, with a privacy and security layer and a Poisson anomaly engine.',
    headerLabel: 'Architecture flow',
    headerBadge: 'RSS/Atom · n8n · PostgreSQL',
    flowExtract: 'Extraction',
    flowLoad: 'Idempotent load',
    source: {
      title: 'Public sources',
      badge: 'Reddit RSS/Atom',
      stack: 'r/netsec · r/Malware · r/devsarg',
      libs: 'new/.rss?limit=100',
      detail: 'No JSON endpoint (403): the public feed of each community is consumed',
    },
    etl: {
      title: 'ETL pipeline',
      badge: 'n8n · 17 nodes',
      stack: 'Wait 60 s · Parse · HMAC',
      libs: 'Classifier · Entities',
      detail: '_skip sentinel on HTTP 429 to prevent silent failures',
    },
    db: {
      title: 'Database',
      badge: 'PostgreSQL 18',
      stack: 'tesi_osint · 5 tables · 5 indexes',
      libs: 'ON CONFLICT DO UPDATE',
      detail: 'Idempotent load: re-running the flow does not duplicate posts',
    },
    privacy: {
      title: 'Privacy & security',
      detail:
        'Author pseudonymized with HMAC-SHA-256 and a per-environment key (Law 25.326) · SELECT-only tfi_lectura role for the FastAPI query API',
    },
    anomalies: {
      title: 'Anomaly engine & alerts',
      detail:
        'Poisson threshold (11-day rolling window, floor of 3) · 112 evaluations · alerts stored as PENDIENTE · Telegram implemented and disabled by default',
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

function NodeCard({
  node,
  Icon,
  highlighted = false,
}: {
  node: FlowNode;
  Icon: LucideIcon;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-lg bg-surface-container-lowest dark:bg-[#1e1e24] border p-3.5 flex flex-col justify-between ${
        highlighted
          ? 'border-indigo-200/80 dark:border-[#bcc2ff]/25'
          : 'border-outline-variant/45 dark:border-white/10'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="w-7 h-7 rounded-lg bg-primary-fixed/70 dark:bg-[#3b4cca]/25 text-primary dark:text-[#bcc2ff] flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
          <span
            className={`font-mono text-[10px] font-medium px-2 py-0.5 rounded-full ${
              highlighted
                ? 'bg-primary-fixed/55 dark:bg-[#3b4cca]/25 text-primary dark:text-[#bcc2ff]'
                : 'bg-surface-container-low dark:bg-white/[0.06] text-on-surface-variant dark:text-[#c2c2d1] border border-outline-variant/30 dark:border-white/10'
            }`}
          >
            {node.badge}
          </span>
        </div>
        <p className="font-display text-[13px] font-bold text-on-surface dark:text-[#f3f0f4] leading-snug mb-1">
          {node.title}
        </p>
        <p className="font-mono text-[10.5px] text-primary dark:text-[#bcc2ff] leading-snug">
          {node.stack}
        </p>
        <p className="font-mono text-[10px] text-on-surface-variant dark:text-[#c2c2d1] leading-snug mt-0.5">
          {node.libs}
        </p>
      </div>
      <p className="text-[11.5px] leading-snug text-on-surface-variant dark:text-[#c2c2d1] mt-2.5 pt-2 border-t border-outline-variant/25 dark:border-white/10">
        {node.detail}
      </p>
    </div>
  );
}

function LayerCard({
  Icon,
  title,
  detail,
}: {
  Icon: LucideIcon;
  title: string;
  detail: string;
}) {
  return (
    <div className="rounded-lg bg-surface-container-lowest/85 dark:bg-[#1e1e24]/80 border border-outline-variant/35 dark:border-white/10 px-3.5 py-2.5 flex items-start gap-2.5">
      <Icon
        className="w-4 h-4 text-primary dark:text-[#bcc2ff] shrink-0 mt-0.5"
        aria-hidden="true"
      />
      <div className="min-w-0">
        <p className="font-display text-[12px] font-semibold text-on-surface dark:text-[#f3f0f4] leading-snug">
          {title}
        </p>
        <p className="text-[11.5px] leading-snug text-on-surface-variant dark:text-[#c2c2d1] mt-0.5">
          {detail}
        </p>
      </div>
    </div>
  );
}

export function TfiArchitectureDiagram() {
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
          {c.headerBadge}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-2 md:gap-1.5">
        <NodeCard node={c.source} Icon={Rss} />
        <FlowConnector label={c.flowExtract} />
        <NodeCard node={c.etl} Icon={Workflow} highlighted />
        <FlowConnector label={c.flowLoad} />
        <NodeCard node={c.db} Icon={Database} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
        <LayerCard Icon={ShieldCheck} title={c.privacy.title} detail={c.privacy.detail} />
        <LayerCard Icon={Activity} title={c.anomalies.title} detail={c.anomalies.detail} />
      </div>
    </div>
  );
}
