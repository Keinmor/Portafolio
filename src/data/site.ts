/**
 * Configuración centralizada de identidad, servicios y contacto.
 * Actualiza los campos marcados en `identity` y `contact` antes de desplegar a producción.
 */

export interface OperationalItem {
  label: string;
  value: string;
}

export interface CapabilityBlock {
  title: string;
  description: string;
  items: string[];
}

export interface ServiceItem {
  code: string;
  title: string;
  problem: string;
  deliverable: string;
  scopeLimit: string;
  stack: string[];
  mailtoSubject: string;
}

export interface SiteConfig {
  identity: {
    name: string;
    shortBrand: string;
    monogram: string;
    role: string;
    location: string;
    availability: string;
    siteUrl: string;
  };
  seo: {
    title: string;
    description: string;
    ogImagePath: string;
    locale: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    valueProposition: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    operationalProfileTitle: string;
    operationalProfile: OperationalItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
    capabilities: CapabilityBlock[];
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: ServiceItem[];
  };
  projects: {
    eyebrow: string;
    homeTitle: string;
    homeIntro: string;
    pageTitle: string;
    pageIntro: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    email: string;
    githubUrl: string;
    linkedinUrl: string;
    bookingUrl: string;
    guidanceTitle: string;
    guidanceItems: string[];
  };
}

export const site: SiteConfig = {
  identity: {
    name: 'Keiner Moran',
    shortBrand: 'Keiner Moran',
    monogram: 'KM',
    role: 'Consultor técnico en infraestructura Odoo, Python y automatización',
    location: 'Caracas, Venezuela / Remoto',
    availability: 'Disponible para proyectos B2B y soporte técnico especializado',
    siteUrl: 'https://portafolio.keinermoran.workers.dev',
  },
  seo: {
    title: 'Infraestructura Odoo, Python y Automatización B2B',
    description:
      'Ayudo a empresas y equipos a desplegar, asegurar y personalizar Odoo mediante infraestructura robusta en Linux/Docker, desarrollo en Python y automatización de procesos operativos.',
    ogImagePath: '/og-image.png',
    locale: 'es_ES',
  },
  hero: {
    eyebrow: 'ODOO · LINUX / DOCKER · PYTHON · AUTOMATIZACIÓN',
    headline: 'Infraestructura Odoo estable, segura y lista para operar.',
    valueProposition:
      'Ayudo a empresas y equipos a desplegar, asegurar y personalizar Odoo mediante infraestructura robusta en Linux/Docker, desarrollo en Python y automatización de procesos operativos.',
    primaryCtaLabel: 'Solicitar diagnóstico técnico',
    secondaryCtaLabel: 'Ver servicios y alcance',
    operationalProfileTitle: 'Perfil operativo',
    operationalProfile: [
      {
        label: 'Especialidad',
        value: 'Odoo, Linux/Docker y desarrollo en Python',
      },
      {
        label: 'Entorno',
        value: 'Despliegues reproducibles, hardening y automatización',
      },
      {
        label: 'Modalidad',
        value: 'Caracas, Venezuela / Remoto',
      },
      {
        label: 'Criterio',
        value: 'Alcance acotado, validación previa y entrega documentada',
      },
    ],
  },
  about: {
    eyebrow: 'Sobre mí',
    title: 'Ingeniería aplicada a operación real, sin fricción innecesaria.',
    lead: 'Trabajo con empresas y equipos técnicos que necesitan que su ERP y sus integraciones funcionen de forma predecible en producción.',
    paragraphs: [
      'En lugar de parches rápidos o personalizaciones invasivas difíciles de mantener, priorizo despliegues limpios sobre Linux y contenedores Docker, configuraciones reproducibles y código Python claro que respete el núcleo de Odoo.',
      'Cada intervención se define con entregables verificables, separación entre entornos de pruebas y producción, y documentación operativa para que tu equipo mantenga el control técnico del sistema.',
    ],
    capabilities: [
      {
        title: 'Infraestructura Linux y Docker',
        description:
          'Aprovisionamiento de servidores, reverse proxy TLS, aislamiento de servicios, backups verificables y endurecimiento básico del sistema.',
        items: ['Ubuntu / Debian', 'Docker Compose', 'Nginx / Caddy', 'PostgreSQL'],
      },
      {
        title: 'Desarrollo y extensión en Odoo',
        description:
          'Módulos y ajustes acotados siguiendo buenas prácticas del ORM, vistas XML, seguridad por grupos y reportes listos para auditoría.',
        items: ['Python 3', 'Odoo ORM / XML', 'QWeb / Reportes', 'Git / Staging'],
      },
      {
        title: 'Automatización e integraciones',
        description:
          'Conexión confiable entre Odoo, servicios externos y flujos internos para reducir tareas manuales y errores de transcripción.',
        items: ['n8n', 'APIs REST / XML-RPC', 'Scripts Python', 'Webhooks'],
      },
    ],
  },
  services: {
    eyebrow: 'Servicios',
    title: 'Tres líneas de intervención con entregable y límite de alcance claros.',
    intro:
      'Cada bloque define qué problema resuelve, qué recibes al finalizar y qué queda fuera del alcance base para evitar ambigüedades antes de comenzar.',
    items: [
      {
        code: '01',
        title: 'Despliegue y Hardening de Odoo',
        problem:
          'Instancias montadas manualmente, sin HTTPS bien configurado, sin copias de seguridad probadas o expuestas en puertos inseguros.',
        deliverable:
          'Entorno containerizado (Odoo + PostgreSQL + reverse proxy TLS), política de backups automatizados, firewall básico y runbook de operación y restauración.',
        scopeLimit:
          'No incluye administración permanente 24/7 ni licenciamiento de Odoo Enterprise; la migración de bases de datos históricas corruptas se cotiza aparte.',
        stack: ['Linux', 'Docker Compose', 'PostgreSQL', 'Nginx', 'Odoo'],
        mailtoSubject: 'Consulta: Despliegue y Hardening de Odoo',
      },
      {
        code: '02',
        title: 'Ajustes y Módulos a medida',
        problem:
          'Flujos comerciales, de inventario o facturación que requieren reglas específicas sin romper futuras actualizaciones ni editar el core.',
        deliverable:
          'Módulo instalable bajo control de versiones, pruebas funcionales en entorno staging y guía técnica breve de instalación y configuración.',
        scopeLimit:
          'No incluye modificaciones directas al código fuente base de Odoo ni desarrollos de contabilidad fiscal completa desde cero fuera de requerimientos acotados.',
        stack: ['Python', 'Odoo ORM', 'XML / QWeb', 'Git'],
        mailtoSubject: 'Consulta: Ajustes y Módulos a medida en Odoo',
      },
      {
        code: '03',
        title: 'Automatización con Python / n8n',
        problem:
          'Procesos repetitivos entre Odoo, hojas de cálculo, notificaciones, APIs externas o CRM que consumen tiempo operativo y generan fallos.',
        deliverable:
          'Flujos automatizados en n8n o scripts Python idempotentes con manejo de errores, registro de ejecución y documentación de credenciales/variables.',
        scopeLimit:
          'No incluye la construcción de APIs en sistemas terceros cerrados ni soporte sobre integraciones externas sin documentación o acceso de pruebas.',
        stack: ['Python', 'n8n', 'REST / Webhooks', 'Odoo API'],
        mailtoSubject: 'Consulta: Automatización con Python / n8n',
      },
    ],
  },
  projects: {
    eyebrow: 'Casos de estudio',
    homeTitle: 'Implementaciones documentadas',
    homeIntro:
      'Casos técnicos reales con arquitectura, decisiones de diseño, validación y limitaciones honestas.',
    pageTitle: 'Proyectos y casos de estudio',
    pageIntro:
      'Documentación técnica de implementaciones en Odoo, infraestructura Linux/Docker y automatización operativa.',
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Conversemos sobre tu entorno u operación actual.',
    intro:
      'Si necesitas desplegar Odoo con orden, ajustar un módulo específico o automatizar flujos operativos, escríbeme directamente por correo o revisa mis perfiles técnicos.',
    email: 'keinermoran@gmail.com',
    githubUrl: 'https://github.com/Keinmor',
    linkedinUrl: 'https://linkedin.com/in/keiner-moran',
    // Dejar vacío ('') si no usas agenda externa; la interfaz oculta el botón automáticamente
    bookingUrl: '',
    guidanceTitle: 'Qué incluir en tu mensaje',
    guidanceItems: [
      'Versión de Odoo (si aplica) y cómo está alojado actualmente.',
      'Objetivo concreto o cuello de botella operativo que quieres resolver.',
      'Alcance esperado y ventana de tiempo estimada para implementarlo.',
    ],
  },
};
