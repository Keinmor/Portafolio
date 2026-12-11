---
# Plantilla base de caso de estudio técnico (ignorado en build mientras empiece por `_`).
# Para publicar un caso nuevo:
# 1. Duplica este archivo sin guion bajo inicial, por ejemplo: `hardening-odoo-17-docker.md`.
# 2. Completa los metadatos y secciones obligatorias del cuerpo Markdown.
# 3. Cambia `published: true`.

title: "Título técnico del caso de estudio"
summary: "Resumen ejecutivo en 1 o 2 frases sobre el problema resuelto, la arquitectura implementada y el resultado verificable."
published: false
publishedAt: 2026-12-11
# updatedAt: 2026-12-12
featured: false
order: 1
odooVersion: "17.0 Community"
stack:
  - "Odoo 17"
  - "Docker Compose"
  - "PostgreSQL 16"
  - "Nginx"
  - "Python 3"
githubUrl: "https://github.com/Keinmor/repositorio-del-caso"
# demoVideoUrl: "https://youtu.be/id-del-video"
# reportPdfUrl: "/reportes/caso-de-estudio.pdf"
---

## Problema de negocio

Describe el contexto operativo, los riesgos técnicos o los cuellos de botella encontrados antes de la intervención.

## Objetivo

Define qué se buscaba lograr de forma medible y cuál fue el criterio de aceptación acordado.

## Arquitectura

Explica la topología del despliegue o del flujo de integración (servicios, red, almacenamiento, respaldos, entornos staging/producción).

## Decisiones técnicas

- **Decisión 1:** Qué se eligió, qué alternativa se descartó y por qué.
- **Decisión 2:** Compromisos de mantenibilidad, seguridad o rendimiento considerados.

## Validación

Detalla cómo se comprobó el funcionamiento antes de dar por cerrada la entrega (pruebas de restauración, tests funcionales, revisión de logs o carga).

## Limitaciones honestas

Indica con transparencia qué escenarios quedaron fuera de alcance, dependencias externas o supuestos bajo los que opera la solución.
