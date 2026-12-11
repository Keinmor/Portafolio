# Portafolio Profesional — Keiner Moran

Sitio web profesional enfocado en infraestructura Linux/Docker para Odoo, desarrollo en Python y automatización de procesos operativos.

**Sitio en producción:** [https://portafolio.keinermoran.workers.dev](https://portafolio.keinermoran.workers.dev)

## Stack técnico

- **Framework:** Astro (salida 100% estática, cero JavaScript innecesario en cliente)
- **Estilos y tipografía:** Tailwind CSS v4 (`@tailwindcss/vite`) y fuentes variables autoalojadas (`@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/jetbrains-mono`)
- **Validación de contenido:** Astro Content Layer API + Zod
- **Despliegue y seguridad:** Cloudflare Workers (Static Assets vía `wrangler.jsonc`) con cabeceras de seguridad en `public/_headers` (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`)

## Arquitectura del proyecto

- `src/data/site.ts`: configuración centralizada de identidad, propuesta de valor, servicios (entregables y límites de alcance) y enlaces de contacto.
- `src/content/projects/`: colección tipada de casos de estudio técnicos. Mientras no exista ningún archivo con `published: true`, las rutas `/proyectos` y `/proyectos/[slug]` no se generan en el build ni aparecen en el menú o sitemap.
- `src/components/` y `src/layouts/`: componentes modulares con enfoque en accesibilidad WCAG AA, foco visible y soporte para `prefers-reduced-motion`.
- `public/_headers`: cabeceras HTTP de seguridad y caché inmutable para activos compilados.

## Ejecución local

Requisitos: Node.js `>= 22.23.4` y npm.

```bash
git clone [https://github.com/Keinmor/Portafolio.git](https://github.com/Keinmor/Portafolio.git)
cd Portafolio
npm install
npm run dev