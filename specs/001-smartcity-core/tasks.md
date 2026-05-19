# Tasks: SmartCity OS Monitoring y Control

**Input**: Design documents from `/specs/001-smartcity-core/`

**Prerequisites**: `plan.md`, `spec.md`

**Tests**: Jest unit tests, React Testing Library component tests, Playwright e2e tests

**Organization**: Tasks are grouped by user story so each story can be implemented and tested independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no direct dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish base project structure, tooling, and shared conventions.

- [ ] T001 [P] Setup `app/`, `components/`, `lib/`, `services/`, and `prisma/` directories in the repo root.
- [ ] T002 [P] Add or verify Next.js 14 App Router configuration files: `tsconfig.json`, `next.config.mjs`, `tailwind.config.ts`, `postcss.config.js`, `app/layout.tsx`, `app/globals.css`.
- [ ] T003 [P] Add shared UI and theme scaffolding with Tailwind CSS + shadcn/ui in `components/ui/`.
- [ ] T004 [P] Configure ESLint, Prettier, and TypeScript strict mode in repo root.
- [ ] T005 [P] Add `lib/prisma.ts` with Prisma client initialization.
- [ ] T006 [P] Add `lib/api-response.ts` with `{ data, error, meta }` response helper.
- [ ] T007 [P] Add `lib/zod-schemas.ts` with shared Zod schemas for API validation.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Implement platform-level infrastructure required by all user stories.

- [ ] T010 [P] Create Prisma schema in `prisma/schema.prisma` for `Sensor`, `Lectura`, `Zona`, `Usuario`, `Alerta`, `Escenario`.
- [ ] T011 [P] Create seed script `prisma/seed.ts` with realistic development data for traffic, pollution, energy, zones, sensors, and users.
- [ ] T012 [P] Implement database migrations and `npm run db:push` / `npm run db:seed` scripts in `package.json`.
- [ ] T013 [P] Implement API middleware in `lib/middleware.ts` for rate limiting and consistent response formatting.
- [ ] T014 [P] Implement authentication/authorization utilities in `lib/auth.ts` and `app/api/auth/` route stubs.
- [ ] T015 [P] Add shared type definitions in `lib/types.ts` for sensor, lectura, zona, usuario, alerta, escenario, y capa de mapa.
- [ ] T016 [P] Implement server-side utilities in `services/alert-service.ts` to evaluate thresholds by sensor type with optional zone overrides.
- [ ] T017 [P] Add `tests/unit/` scaffolding and baseline Jest configuration.
- [ ] T018 [P] Add `tests/e2e/` scaffolding and Playwright configuration for browser flows.

**Checkpoint**: Foundation complete; user stories can start independently.

---

## Phase 3: User Story 1 - Dashboard operativo unificado (Priority: P1)

**Goal**: Mostrar tráfico, calidad del aire y consumo energético en un panel unificado con actualizaciones cada 30 segundos.

**Independent Test**: El dashboard carga y actualiza los tres módulos sin recargar la página.

### Tests for User Story 1
- [ ] T020 [P] [US1] Add unit tests for traffic, pollution y energy services in `tests/unit/traffic-service.test.ts`, `tests/unit/pollution-service.test.ts`, `tests/unit/energy-service.test.ts`.
- [ ] T021 [P] [US1] Add integration tests for API routes `app/api/v1/trafico/overview/route.ts`, `app/api/v1/contaminacion/overview/route.ts`, `app/api/v1/energia/overview/route.ts`.

### Implementation for User Story 1
- [ ] T022 [P] [US1] Create `app/dashboard/page.tsx` and supporting server components under `components/dashboard/`.
- [ ] T023 [P] [US1] Implement `services/traffic-service.ts` to return congestion, intersection metrics, and top 5 congested zones.
- [ ] T024 [P] [US1] Implement `services/pollution-service.ts` to return AQI, 7-day series for CO₂/PM2.5/NOₓ, and zone summaries.
- [ ] T025 [P] [US1] Implement `services/energy-service.ts` to return current city load, month-over-month comparison, sector breakdown, hourly demand curve, and renewable mix.
- [ ] T026 [US1] Build dashboard widgets in `components/dashboard/traffic-card.tsx`, `components/dashboard/pollution-card.tsx`, `components/dashboard/energy-card.tsx`.
- [ ] T027 [US1] Add polling to dashboard data every 30 seconds in `app/dashboard/page.tsx` using a client component wrapper.
- [ ] T028 [US1] Implement `app/api/v1/trafico/overview/route.ts`, `app/api/v1/contaminacion/overview/route.ts`, `app/api/v1/energia/overview/route.ts`.
- [ ] T029 [US1] Add page-level error and loading states to `app/dashboard/page.tsx`.

**Checkpoint**: Dashboard P1 works with live simulated data and periodic refresh.

---

## Phase 4: User Story 2 - Mapa interactivo con capas modulares (Priority: P1)

**Goal**: Permitir activar/desactivar capas de tráfico, contaminación, energía, sensores y zonas en un mapa interactivo.

**Independent Test**: El usuario puede alternar capas y centrar el mapa por búsqueda de zona/dirección.

### Tests for User Story 2
- [ ] T030 [P] [US2] Add component render tests for `components/map/map-layer-toggle.tsx` and `components/map/compare-map.tsx`.
- [ ] T031 [P] [US2] Add integration test for `app/api/v1/mapas/layers/route.ts`.

### Implementation for User Story 2
- [ ] T032 [P] [US2] Create `app/mapa/page.tsx` with React-Leaflet map container and layer controls.
- [ ] T033 [P] [US2] Implement `components/map/traffic-layer.tsx`, `components/map/pollution-layer.tsx`, `components/map/energy-layer.tsx`, `components/map/sensors-layer.tsx`, `components/map/zones-layer.tsx`.
- [ ] T034 [US2] Implement `components/map/search-control.tsx` for zone/direction search.
- [ ] T035 [US2] Implement `services/map-service.ts` for geo layer data and heatmap coordinates.
- [ ] T036 [US2] Implement API route `app/api/v1/mapas/layers/route.ts` to return layer payloads.
- [ ] T037 [US2] Add `components/map/sensor-popup.tsx` to show last 24h history for a sensor.
- [ ] T038 [US2] Add `components/map/temporal-comparison.tsx` for side-by-side date comparison.

**Checkpoint**: Capa de mapas interactivos y búsqueda operativa.

---

## Phase 5: User Story 3 - Gestión de alertas y panel superior persistente (Priority: P1)

**Goal**: Mostrar todas las alertas activas en una barra superior persistente con conteo y detalles.

**Independent Test**: Generar una alerta y verificar que aparece en la barra superior.

### Tests for User Story 3
- [ ] T040 [P] [US3] Add unit tests for `services/alert-service.ts` threshold evaluation and active alert generation.
- [ ] T041 [P] [US3] Add integration test for `app/api/v1/alerts/active/route.ts`.

### Implementation for User Story 3
- [ ] T042 [P] [US3] Create `components/alerts/alert-bar.tsx` and `components/alerts/alert-list.tsx`.
- [ ] T043 [US3] Implement `app/api/v1/alerts/active/route.ts` and `app/api/v1/alerts/summary/route.ts`.
- [ ] T044 [US3] Implement `services/alert-service.ts` to evaluate sensor-type thresholds with optional zone overrides.
- [ ] T045 [US3] Add admin configuration pages for thresholds in `app/admin/thresholds/page.tsx`.
- [ ] T046 [US3] Connect alert polling to `app/dashboard/page.tsx` and `app/mapa/page.tsx`.

**Checkpoint**: Alertas persistentes y configuración de umbrales operativas.

---

## Phase 6: User Story 4 - Simulaciones de escenarios y reporte exportable (Priority: P2)

**Goal**: Configurar escenarios, ejecutar simulaciones y guardar resultados con exportación a PDF.

**Independent Test**: Crear y guardar un escenario, luego exportar su reporte.

### Tests for User Story 4
- [ ] T050 [P] [US4] Add unit tests for `services/simulation-service.ts` scenario projection logic.
- [ ] T051 [P] [US4] Add integration test for `app/api/v1/simulaciones/run/route.ts` and `app/api/v1/simulaciones/report/route.ts`.

### Implementation for User Story 4
- [ ] T052 [P] [US4] Create `app/simulaciones/page.tsx` with scenario form, results panel, and saved scenarios list.
- [ ] T053 [US4] Implement `services/simulation-service.ts` to generate projected impacts on tráfico, contaminación, and energía.
- [ ] T054 [US4] Implement `app/api/v1/simulaciones/run/route.ts` and `app/api/v1/simulaciones/scenarios/route.ts`.
- [ ] T055 [US4] Implement server-side `app/api/v1/simulaciones/report/route.ts` for PDF export.
- [ ] T056 [US4] Save scenario metadata and results to the database via Prisma.
- [ ] T057 [US4] Add UI to compare saved scenarios in `components/simulations/scenario-comparison.tsx`.

**Checkpoint**: Simulaciones guardadas y exportables en PDF.

---

## Phase 7: User Story 5 - Comparación entre zonas y temporal (Priority: P2)

**Goal**: Comparar dos zonas en el mismo gráfico y mostrar el mismo mapa para dos fechas.

**Independent Test**: Seleccionar dos zonas y dos fechas, luego validar la comparativa.

### Tests for User Story 5
- [ ] T060 [P] [US5] Add unit tests for `services/comparison-service.ts` data aggregation.
- [ ] T061 [P] [US5] Add integration test for `app/api/v1/zonas/comparar/route.ts`.

### Implementation for User Story 5
- [ ] T062 [P] [US5] Create `components/comparison/zone-comparison-chart.tsx`.
- [ ] T063 [US5] Implement `components/map/temporal-comparison.tsx` to render side-by-side maps.
- [ ] T064 [US5] Implement `app/api/v1/zonas/comparar/route.ts` for zone comparison data.
- [ ] T065 [US5] Implement `app/api/v1/mapas/temporal/route.ts` for date-based map snapshots.
- [ ] T066 [US5] Add UI controls to compare zones and switch temporal comparison dates.

**Checkpoint**: Comparaciones entre zonas y fechas funcionando.

---

## Phase 8: User Story 6 - Configuración de umbrales y roles (Priority: P3)

**Goal**: Permitir al administrador ajustar umbrales, zonas, sensores y permisos de usuario.

**Independent Test**: Cambiar un umbral o permiso y verificar el comportamiento en la app.

### Tests for User Story 6
- [ ] T070 [P] [US6] Add unit tests for role-based authorization helpers in `lib/auth.ts`.
- [ ] T071 [P] [US6] Add integration test for `app/api/v1/admin/thresholds/route.ts` and `app/api/v1/admin/users/route.ts`.

### Implementation for User Story 6
- [ ] T072 [P] [US6] Create `app/admin/page.tsx` and `app/admin/thresholds/page.tsx`.
- [ ] T073 [US6] Implement `app/api/v1/admin/thresholds/route.ts` and `app/api/v1/admin/users/route.ts`.
- [ ] T074 [US6] Implement role-based UI gating in `components/auth/role-guard.tsx`.
- [ ] T075 [US6] Implement `services/admin-service.ts` for zone, sensor, and threshold configuration.
- [ ] T076 [US6] Add user management UI for roles and permissions in `app/admin/users/page.tsx`.

**Checkpoint**: Administración de roles y umbrales completa.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Ensure quality, consistency, and readiness for demo or handoff.

- [ ] T080 [P] Add responsive support for tablet in `app/dashboard/page.tsx`, `app/mapa/page.tsx`, and admin pages.
- [ ] T081 [P] Add dark mode styling as the default theme for the control room experience.
- [ ] T082 Add CSV export support in `services/export-service.ts` and `components/export/export-controls.tsx`.
- [ ] T083 Add PNG export support for charts in `components/chart/export-button.tsx`.
- [ ] T084 Audit API routes to ensure every response uses `{ data, error, meta }`.
- [ ] T085 Add Playwright e2e scenarios for: ver mapa, filtrar por módulo, ejecutar simulación.
- [ ] T086 Run coverage report and bring coverage to ≥ 80%.
- [ ] T087 Add documentation for `specs/001-smartcity-core/quickstart.md` if needed.

---

## Dependencies & Execution Order

### Phase Dependencies
- Setup (Phase 1) must complete before Foundational work begins.
- Foundational phase must complete before any User Story phase begins.
- User Story phases can proceed in parallel after foundation is complete.
- Polish phase depends on the completion of all targeted user stories.

### User Story Dependencies
- **US1 (Dashboard)**: depends on foundational APIs and services.
- **US2 (Mapas)**: depends on foundational map service and shared data models.
- **US3 (Alertas)**: depends on threshold service and alert evaluation utilities.
- **US4 (Simulaciones)**: depends on historical data models and scenario storage.
- **US5 (Comparación)**: depends on zone data and map snapshot endpoints.
- **US6 (Admin)**: depends on auth/role framework and threshold configuration APIs.

### Parallel Opportunities
- Phase 1 and Phase 2 tasks marked [P] can run in parallel.
- After foundation, user stories can be developed concurrently by separate team members.
- Test tasks marked [P] can be executed in parallel.

---

## Notes
- Each story is designed to be independently testable.
- All API routes should follow `/api/v1/{modulo}/{recurso}`.
- All tests should be created before implementation wherever practical.
- Sensitive configuration and environment values must remain in `.env`.
