import type { Language } from '../context/PreferencesContext';
import type { ProjectFilter } from './projects';

export const PROFILE_LINKS = {
  email: 'severinoenzo0@gmail.com',
  github: 'https://github.com/EnzoSeverino',
  linkedin: 'https://www.linkedin.com/in/enzoseverino',
  cvUrl: '/CV-Enzo-Severino.pdf',
  cvFileName: 'CV-Enzo-Severino.pdf',
} as const;

export type CapabilityId = 'fullstack' | 'data' | 'ai' | 'infra';

export type CredentialId = 'education' | 'certification' | 'languages';

export interface SiteContent {
  a11y: {
    skipToContent: string;
    emailCopiedAnnouncement: string;
    projectLinkCopiedAnnouncement: string;
  };
  nav: {
    ariaLabel: string;
    mobileAriaLabel: string;
    openMenuAria: string;
    closeMenuAria: string;
    projects: string;
    about: string;
    contact: string;
    cta: string;
    langToggleAria: string;
    themeToDarkAria: string;
    themeToLightAria: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaProjects: string;
    ctaGithub: string;
    quickCard: {
      ariaLabel: string;
      header: string;
      items: Array<{
        id: 'fullstack' | 'data' | 'ai';
        title: string;
        description: string;
      }>;
      location: string;
      status: string;
    };
  };
  projects: {
    eyebrow: string;
    title: string;
    featuredBadge: string;
    filtersAria: string;
    filters: Record<ProjectFilter, string>;
    actions: {
      demo: string;
      github: string;
      viewDetail: string;
      viewDemo: string;
      viewGithub: string;
      close: string;
    };
    card: {
      previewPending: string;
      viewDetailAriaPrefix: string;
      stackAriaPrefix: string;
    };
    modal: {
      stackLabel: string;
      problemTitle: string;
      solutionTitle: string;
      architectureTitle: string;
      learningsTitle: string;
      closeAria: string;
      copyLink: string;
      linkCopied: string;
      copyLinkAria: string;
      galleryAria: string;
      prevSlideAria: string;
      nextSlideAria: string;
      metricsTitle: string;
      openZoomAria: string;
      closeZoomAria: string;
    };
    empty: {
      titlePrefix: string;
      description: string;
      resetButton: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    credentials: Array<{
      id: CredentialId;
      label: string;
      detail: string;
    }>;
    capabilitiesEyebrow: string;
    capabilities: Array<{
      id: CapabilityId;
      title: string;
      description: string;
    }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    copyEmail: string;
    copiedEmail: string;
    downloadCv: string;
    linkedinAria: string;
    githubAria: string;
  };
  footer: {
    rights: string;
    projects: string;
    about: string;
    contact: string;
  };
}

export const CONTENT: Record<Language, SiteContent> = {
  es: {
    a11y: {
      skipToContent: 'Saltar al contenido principal',
      emailCopiedAnnouncement: 'Correo severinoenzo0@gmail.com copiado al portapapeles',
      projectLinkCopiedAnnouncement: 'Enlace del proyecto copiado al portapapeles',
    },
    nav: {
      ariaLabel: 'Navegación principal',
      mobileAriaLabel: 'Navegación móvil',
      openMenuAria: 'Abrir menú de navegación',
      closeMenuAria: 'Cerrar menú de navegación',
      projects: 'Proyectos',
      about: 'Sobre mí',
      contact: 'Contacto',
      cta: 'Hablemos',
      langToggleAria: 'Cambiar idioma a inglés',
      themeToDarkAria: 'Activar modo oscuro',
      themeToLightAria: 'Activar modo claro',
    },
    hero: {
      badge: 'Disponible para sumarme a un equipo',
      title: 'Construyo software Full-Stack, soluciones de Datos y Automatización con IA.',
      subtitle:
        'Soy Enzo Severino, Técnico Universitario en Programación (UTN Mendoza). Desarrollo aplicaciones web con React, TypeScript y FastAPI, analizo datos con SQL y Python y diseño flujos automatizados con n8n y LLMs.',
      ctaProjects: 'Explorar proyectos',
      ctaGithub: 'GitHub',
      quickCard: {
        ariaLabel: 'Ficha rápida de perfil',
        header: 'Ficha rápida',
        items: [
          {
            id: 'fullstack',
            title: 'Full-Stack Web',
            description: 'React, TypeScript, FastAPI, PostgreSQL',
          },
          {
            id: 'data',
            title: 'Datos & BI',
            description: 'Python, SQL, Pandas, EDA y KPIs',
          },
          {
            id: 'ai',
            title: 'Automatización & IA',
            description: 'n8n, integración de LLMs y agentes MCP',
          },
        ],
        location: 'Mendoza, AR · Remoto',
        status: 'Activo',
      },
    },
    projects: {
      eyebrow: 'Portafolio',
      title: 'Proyectos Seleccionados',
      featuredBadge: 'Proyecto destacado',
      filtersAria: 'Filtrar proyectos por categoría',
      filters: {
        Todos: 'Todos',
        'Full-Stack': 'Full-Stack',
        Datos: 'Datos',
        'Automatización / IA': 'Automatización / IA',
      },
      actions: {
        demo: 'Demo',
        github: 'GitHub',
        viewDetail: 'Ver detalle',
        viewDemo: 'Ver Demo',
        viewGithub: 'Ver en GitHub',
        close: 'Cerrar',
      },
      card: {
        previewPending: 'Vista previa en preparación',
        viewDetailAriaPrefix: 'Ver detalle de',
        stackAriaPrefix: 'Tecnologías de',
      },
      modal: {
        stackLabel: 'Stack tecnológico',
        problemTitle: 'El problema',
        solutionTitle: 'La solución',
        architectureTitle: 'Arquitectura técnica',
        learningsTitle: 'Aprendizajes clave',
        closeAria: 'Cerrar detalle',
        copyLink: 'Copiar link',
        linkCopied: 'Link copiado',
        copyLinkAria: 'Copiar enlace directo a este proyecto',
        galleryAria: 'Galería de capturas del proyecto',
        prevSlideAria: 'Captura anterior',
        nextSlideAria: 'Siguiente captura',
        metricsTitle: 'Métricas clave',
        openZoomAria: 'Ampliar imagen',
        closeZoomAria: 'Cerrar vista ampliada',
      },
      empty: {
        titlePrefix: 'Próximamente en',
        description:
          'Todavía no hay proyectos publicados en esta categoría. Mientras tanto, podés explorar el resto del portfolio.',
        resetButton: 'Ver todos los proyectos',
      },
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Código claro, datos ordenados y automatización con propósito.',
      paragraphs: [
        'Soy Técnico Universitario en Programación por la UTN Mendoza, enfocado en crear aplicaciones web full-stack mantenibles, analizar datos con criterio de negocio y automatizar procesos combinando APIs, n8n y modelos de lenguaje.',
        'Me interesa participar en todo el ciclo técnico —desde el modelado relacional en PostgreSQL y el diseño de APIs en FastAPI hasta interfaces limpias en React y TypeScript. Actualmente curso el Google Data Analytics Professional Certificate y busco mi primera experiencia profesional en un equipo de desarrollo o datos.',
      ],
      credentials: [
        {
          id: 'education',
          label: 'Tecnicatura Universitaria en Programación',
          detail: 'UTN Mendoza · Nov 2026 (Título en trámite)',
        },
        {
          id: 'certification',
          label: 'Google Data Analytics Professional Certificate',
          detail: 'Coursera · En curso',
        },
        {
          id: 'languages',
          label: 'Idiomas',
          detail: 'Español (Nativo) · Inglés (Técnico avanzado / B1+)',
        },
      ],
      capabilitiesEyebrow: 'Capacidades clave',
      capabilities: [
        {
          id: 'fullstack',
          title: 'Desarrollo Full-Stack',
          description:
            'TypeScript, React, Tailwind CSS, FastAPI, SQLModel, Zustand, TanStack Query y diseño de APIs REST.',
        },
        {
          id: 'data',
          title: 'Datos & Business Intelligence',
          description:
            'Python, SQL (PostgreSQL, MySQL, SQLite), Pandas, NumPy, Matplotlib, Seaborn y análisis exploratorio (EDA).',
        },
        {
          id: 'ai',
          title: 'IA & Automatización',
          description:
            'Orquestación en n8n, integración de APIs y LLMs, agentes de IA con MCP y pipelines de monitoreo con alertas.',
        },
        {
          id: 'infra',
          title: 'Infraestructura & Herramientas',
          description:
            'Git, GitHub, Docker, Docker Compose, Vite y despliegue multi-servicio limpio de desarrollo a producción.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Hablamos sobre tu equipo o un proyecto?',
      description:
        'Busco mi primera experiencia profesional en desarrollo Full-Stack, Datos o Automatización con IA. Escribime por correo, conectemos en LinkedIn o descargá mi CV.',
      copyEmail: 'Copiar email',
      copiedEmail: 'Copiado',
      downloadCv: 'Descargar CV',
      linkedinAria: 'Visitar perfil de LinkedIn de Enzo Severino',
      githubAria: 'Visitar perfil de GitHub de Enzo Severino',
    },
    footer: {
      rights: '© 2026 Enzo Severino · Mendoza, Argentina',
      projects: 'Proyectos',
      about: 'Sobre mí',
      contact: 'Contacto',
    },
  },
  en: {
    a11y: {
      skipToContent: 'Skip to main content',
      emailCopiedAnnouncement: 'Email severinoenzo0@gmail.com copied to clipboard',
      projectLinkCopiedAnnouncement: 'Project link copied to clipboard',
    },
    nav: {
      ariaLabel: 'Primary navigation',
      mobileAriaLabel: 'Mobile navigation',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
      cta: "Let's talk",
      langToggleAria: 'Switch language to Spanish',
      themeToDarkAria: 'Enable dark mode',
      themeToLightAria: 'Enable light mode',
    },
    hero: {
      badge: 'Available · Full-Stack, Data & AI',
      title: 'I build Full-Stack software, Data solutions, and AI Automation.',
      subtitle:
        'I am Enzo Severino, a University Programming Technician (UTN Mendoza). I build web applications with React, TypeScript, and FastAPI, analyze data with SQL and Python, and design automated workflows with n8n and LLMs.',
      ctaProjects: 'Explore projects',
      ctaGithub: 'GitHub',
      quickCard: {
        ariaLabel: 'Quick profile overview',
        header: 'Quick overview',
        items: [
          {
            id: 'fullstack',
            title: 'Full-Stack Web',
            description: 'React, TypeScript, FastAPI, PostgreSQL',
          },
          {
            id: 'data',
            title: 'Data & BI',
            description: 'Python, SQL, Pandas, EDA & KPIs',
          },
          {
            id: 'ai',
            title: 'Automation & AI',
            description: 'n8n, LLM integrations & MCP agents',
          },
        ],
        location: 'Mendoza, AR · Remote',
        status: 'Active',
      },
    },
    projects: {
      eyebrow: 'Portfolio',
      title: 'Selected Projects',
      featuredBadge: 'Featured project',
      filtersAria: 'Filter projects by category',
      filters: {
        Todos: 'All',
        'Full-Stack': 'Full-Stack',
        Datos: 'Data',
        'Automatización / IA': 'Automation / AI',
      },
      actions: {
        demo: 'Demo',
        github: 'GitHub',
        viewDetail: 'View details',
        viewDemo: 'Live Demo',
        viewGithub: 'View on GitHub',
        close: 'Close',
      },
      card: {
        previewPending: 'Preview coming soon',
        viewDetailAriaPrefix: 'View details for',
        stackAriaPrefix: 'Technologies used in',
      },
      modal: {
        stackLabel: 'Tech stack',
        problemTitle: 'The problem',
        solutionTitle: 'The solution',
        architectureTitle: 'Technical architecture',
        learningsTitle: 'Key learnings',
        closeAria: 'Close details',
        copyLink: 'Copy link',
        linkCopied: 'Link copied',
        copyLinkAria: 'Copy direct link to this project',
        galleryAria: 'Project screenshot gallery',
        prevSlideAria: 'Previous screenshot',
        nextSlideAria: 'Next screenshot',
        metricsTitle: 'Key metrics',
        openZoomAria: 'Enlarge image',
        closeZoomAria: 'Close enlarged view',
      },
      empty: {
        titlePrefix: 'Coming soon in',
        description:
          'There are no published projects in this category yet. In the meantime, feel free to explore the rest of the portfolio.',
        resetButton: 'View all projects',
      },
    },
    about: {
      eyebrow: 'About me',
      title: 'Clean code, structured data, and purposeful automation.',
      paragraphs: [
        'I am a University Programming Technician from UTN Mendoza focused on building maintainable full-stack web apps, turning raw data into business insights, and automating workflows with APIs, n8n, and LLMs.',
        'I enjoy working across the technical stack—from relational modeling in PostgreSQL and FastAPI services to clean React and TypeScript interfaces. I am currently completing the Google Data Analytics Professional Certificate and looking for my first professional role in a software or data team.',
      ],
      credentials: [
        {
          id: 'education',
          label: 'University Programming Technician',
          detail: 'UTN Mendoza · Nov 2026 (Degree in progress)',
        },
        {
          id: 'certification',
          label: 'Google Data Analytics Professional Certificate',
          detail: 'Coursera · In progress',
        },
        {
          id: 'languages',
          label: 'Languages',
          detail: 'Spanish (Native) · English (Advanced technical reading / B1+)',
        },
      ],
      capabilitiesEyebrow: 'Core capabilities',
      capabilities: [
        {
          id: 'fullstack',
          title: 'Full-Stack Development',
          description:
            'TypeScript, React, Tailwind CSS, FastAPI, SQLModel, Zustand, TanStack Query, and REST API design.',
        },
        {
          id: 'data',
          title: 'Data & Business Intelligence',
          description:
            'Python, SQL (PostgreSQL, MySQL, SQLite), Pandas, NumPy, Matplotlib, Seaborn, and exploratory data analysis (EDA).',
        },
        {
          id: 'ai',
          title: 'AI & Automation',
          description:
            'Workflow orchestration in n8n, API and LLM integrations, MCP-based AI agents, and monitoring pipelines with alerts.',
        },
        {
          id: 'infra',
          title: 'Infrastructure & Tooling',
          description:
            'Git, GitHub, Docker, Docker Compose, Vite, and clean multi-service deployments from dev to production.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Want to talk about your team or a project?',
      description:
        'I am looking for my first professional opportunity in Full-Stack development, Data, or AI Automation. Reach out by email, connect on LinkedIn, or download my CV.',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      downloadCv: 'Download CV',
      linkedinAria: "Visit Enzo Severino's LinkedIn profile",
      githubAria: "Visit Enzo Severino's GitHub profile",
    },
    footer: {
      rights: '© 2026 Enzo Severino · Mendoza, Argentina',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
    },
  },
};
