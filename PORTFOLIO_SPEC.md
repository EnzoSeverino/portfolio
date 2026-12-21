# PORTFOLIO_SPEC.md — Enzo Severino

## 1. Objetivo
Portfolio personal de desarrollador orientado a recruiters y líderes técnicos para roles Junior en **Desarrollo Full-Stack, Datos y Automatización con IA**. Prioriza claridad técnica, escaneabilidad rápida y facilidad para agregar nuevos proyectos sin tocar componentes.

## 2. Stack Tecnológico
- **Core:** React + Vite + TypeScript
- **Estilos:** Tailwind CSS (con soporte para `dark` mode vía clase)
- **Iconos:** `lucide-react`
- **Animaciones (Fase 3):** Framer Motion + Lenis (sutiles, sin bloquear la navegación ni afectar performance)
- **Internacionalización:** Diccionario liviano `ES` / `EN` en `src/data/content.ts` (idioma por defecto: `ES`)

## 3. Sistema Visual (Basado en referencia de Stitch)
- **Mantener del diseño base:**
  - Estética clara, limpia y aireada con degradado mesh suave (lila/azul/rosa pastel) únicamente en el fondo del Hero y del bloque CTA final.
  - Navbar flotante tipo pill centrado con enlaces (`Proyectos`, `Sobre mí`, `Contacto`), switch `ES/EN`, toggle de tema claro/oscuro y botón CTA principal.
  - Hero en 2 columnas: propuesta de valor a la izquierda + tarjeta resumen ("Ficha rápida") a la derecha.
  - Lista de proyectos en layout horizontal full-width unificado (12 columnas: 7 visual / 5 contenido), apilados verticalmente, con filtros por categoría que muestran contador (`Todos (2)`).
  - Sección "Sobre mí" en 2 columnas: bio breve a la izquierda + 4 tarjetas apiladas de "Capacidades Clave" a la derecha.
- **Ajustes obligatorios respecto a la imagen de referencia:**
  - **Tipografía:** Reemplazar la fuente serif editorial por **Plus Jakarta Sans** (títulos) + **Inter** (cuerpo) + **JetBrains Mono** (badges, años, etiquetas de stack y metadata).
  - **Tarjetas de proyectos:** Reemplazar los mockups fotográficos de escritorios por un contenedor limpio (fondo neutro suave + borde sutil) preparado para capturas reales de UI o diagramas de arquitectura.
  - **Contenido de tarjetas:** Incluir chips visibles del stack tecnológico (máx. 5) y botones directos a **Demo** (si existe), **GitHub** y **Ver detalle** (abre modal/drawer con arquitectura y aprendizajes).

## 4. Arquitectura de Datos (Regla Clave)
Todos los proyectos deben vivir exclusivamente en `src/data/projects.ts`.
Agregar un proyecto futuro solo debe requerir sumar un objeto al array, sin modificar JSX ni lógica de filtros.

Categorías de filtro:
- `Todos`
- `Full-Stack`
- `Datos`
- `Automatización / IA`

Campos de `Project` (resumen):
- `categories: ProjectCategory[]`: soporte multi-categoría; un proyecto aparece en todos los filtros que lo incluyan (ej. `OSINT Threat Monitor` en `Datos` y `Automatización / IA`). Las etiquetas se traducen con `t.filters[cat]`.
- `badge?: LocalizedText`: badge contextual corto en la tarjeta (ej. `Demo en vivo`, `TFI · UTN Mendoza`); si falta, se usa "Proyecto destacado".
- `metrics?: ProjectMetric[]`: tira de 4 KPIs en el modal.
- `gallery`, `architectureDiagram` (`'spendwise' | 'osint-threat-monitor'`), `repoUrl`, `liveUrl`.

Comportamiento del modal y la sección:
- Lightbox: clic en la imagen activa abre vista ampliada (flechas para navegar, `Esc` cierra solo el zoom).
- `document.title` cambia a `<Proyecto> — Enzo Severino` mientras el modal está abierto y se restaura al cerrar.
- Primera tarjeta con `loading="eager"`, el resto `lazy`.
- Deep-link: `/?proyecto=<id>` (incluido `osint-threat-monitor`, también listado en `sitemap.xml`).

## 5. Fases de Implementación (Para el Orchestrator)
- **Fase 1 (v0 Vertical):** Setup del proyecto, tokens visuales/fuentes, Navbar flotante, Hero + Ficha rápida, grilla de proyectos conectada a `projects.ts` con al menos 1 proyecto real (`SpendWise`) y su modal de detalle funcionando en desktop y mobile.
- **Fase 2 (Contenido Completo):** Cargar el resto de los proyectos, sección Sobre mí + 4 Capacidades Clave, bloque CTA de contacto (Email, GitHub, LinkedIn, botón Descargar CV), toggle `ES/EN` y modo oscuro.
- **Fase 3 (Pulido y Movimiento):** Animaciones de entrada y scroll, revisión responsive fina, accesibilidad básica (contraste, focus states) y meta tags SEO / OpenGraph.