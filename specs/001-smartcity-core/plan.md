# Implementation Plan: SmartCity OS Monitoring y Control

**Branch**: `001-smartcity-core` | **Date**: 2026-05-17 | **Spec**: `specs/001-smartcity-core/spec.md`

**Input**: Feature specification from the SmartCity OS monitoring and control system.

## Summary

Construir un dashboard operativo unificado para una ciudad única que combine tráfico, contaminación, consumo energético, simulaciones y mapas interactivos. La solución usa Next.js App Router con componentes del servidor por defecto para una interfaz de sala de control, Prisma para acceso a datos, y datos simulados para v1. El objetivo es ofrecer monitoreo en tiempo real, alertas persistentes, comparaciones históricas de hasta 12 meses y escenarios de simulación exportables.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 20+ (compatible con Next.js 14)

**Primary Dependencies**: Next.js 14, React 18, Prisma, PostgreSQL, SQLite, Tailwind CSS, shadcn/ui, Recharts, Leaflet, React-Leaflet, Zustand, Zod, Jest, React Testing Library, Playwright.

**Storage**: PostgreSQL en producción, SQLite en desarrollo, Prisma ORM para esquema y acceso.

**Testing**: Jest para servicios y lógica, React Testing Library para componentes críticos, Playwright para flujos e2e.

**Target Platform**: Aplicación web optimizada para sala de control 1920×1080 y tablet.

**Project Type**: Web application con frontend + fullstack API backend.

**Performance Goals**: Actualizar el dashboard cada 30 segundos sin recargar; mantener interactividad fluida en mapas y gráficos en pantallas grandes.

**Constraints**: TypeScript estricto, `no any`; variables de entorno en `.env`; usar Server Components por defecto; separar lógica de dominio en `/lib` o `/services`; APIs con respuesta `{ data, error, meta }`.

**Scale/Scope**: Una sola ciudad, datos históricos hasta 12 meses, sin multitenancy, datos simulados para v1.

## Constitution Check

- Stack definido: Next.js 14, TypeScript strict, Prisma, PostgreSQL/SQLite, Tailwind CSS, shadcn/ui, Recharts, Leaflet/React-Leaflet, Zustand, Zod.
- No `any` en TypeScript, tipado explícito y props con interfaces.
- Toda lógica de dominio en `/lib` o `/services`, UI en componentes ligeros.
- API routes REST bajo `/api/v1/{modulo}/{recurso}` con `data/error/meta` y cursor pagination para lecturas históricas.
- Rate limiting requerido para rutas públicas.
- Testing obligatorio: unit, integración y e2e con cobertura mínima del 80%.
- Alcance v1: dashboard operativo de ciudad única con datos simulados y sin IoT real.

## Project Structure

```text
app/
├── api/
│   └── v1/
│       ├── trafico/
│       ├── contaminacion/
│       ├── energia/
│       ├── simulaciones/
│       └── mapas/
├── dashboard/
│   ├── page.tsx
│   └── components/
├── mapa/
│   └── page.tsx
└── layout.tsx

components/
├── dashboard-card/
├── map-layer-toggle/
├── modal/
└── chart/

lib/
├── prisma.ts
├── schemas/
│   └── api.ts
├── model/
│   ├── sensor.ts
│   ├── lectura.ts
│   ├── zona.ts
│   └── escenario.ts
└── utils/

services/
├── traffic-service.ts
├── pollution-service.ts
├── energy-service.ts
├── simulation-service.ts
└── alert-service.ts

prisma/
├── schema.prisma
└── seed.ts

tests/
├── unit/
├── integration/
└── e2e/
```

**Structure Decision**: Usar una aplicación Next.js monorepo-like donde el backend y la UI conviven en el mismo proyecto. La capa de API se gestiona en `app/api/v1/...`, mientras que la lógica de dominio vive en `lib/` y `services/`, con componentes reutilizables en `components/`.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | N/A | N/A |

> No constitucional violations identificadas en esta etapa; la solución propuesta sigue el stack y las reglas establecidas.
