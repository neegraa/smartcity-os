# SmartCity OS Constitution

## Core Principles

### I. Plataforma de datos y componentes explícitos
- Next.js App Router con TypeScript estricto debe ser la base de todo desarrollo frontend.
- No usar `any`; los tipos deben ser explícitos y documentados.
- Propiedades de componentes deben declararse con interfaces y tipado completo.
- Separación estricta entre lógica de dominio y presentación: la lógica va en `/lib` o `/services`, nunca en los componentes.
- Usar Server Components por defecto; solo emplear Client Components cuando la interactividad lo requiera.

### II. Tecnología y módulo obligatorio
- Stack fijo: Next.js 14, TypeScript strict, Prisma, PostgreSQL en producción, SQLite en desarrollo.
- UI con Tailwind CSS y shadcn/ui; visualizaciones con Recharts; mapas con Leaflet + React-Leaflet; estado global con Zustand.
- Validación de esquemas con Zod para APIs y formularios.

### III. Diseño de datos y API consistente
- Modelo de datos base obligatorio para sensores, lecturas, zonas y usuarios.
- Rutas REST estándar: `/api/v1/{modulo}/{recurso}`.
- Respuesta estándar: `{ data: T | null, error: string | null, meta: { timestamp: string; version: string } }`.
- Paginación con cursor para lecturas históricas.
- Todas las rutas públicas deben soportar rate limiting.

### IV. Modularidad y alcance de v1.0
- Mantener los módulos principales sin reducir el alcance sin aprobación:
  1. Tráfico
  2. Contaminación
  3. Energía
  4. Simulaciones
  5. Mapas
- Alcance v1.0: dashboard operativo para una sola ciudad.
- No multitenancy en esta versión.
- No hay integración con IoT real; los datos se simulan mediante workers periódicos y seeds realistas.

### V. Testing obligatorio y calidad
- Frameworks: Jest, React Testing Library y Playwright.
- Cada función de servicio debe tener tests unitarios.
- Cada API Route debe tener tests de integración.
- Componentes críticos de dashboard deben probarse en renderizado.
- Cobertura mínima requerida: 80%.
- Flujos e2e obligatorios: ver mapa, filtrar por módulo, ejecutar simulación.

## Arquitectura y dominio
- Lógica de dominio en `/lib` o `/services`, con separación clara de la capa de datos y la de presentación.
- Componentes de UI deben ser ligeros, centrados en renderizado y delegar lógica a hooks, servicios y utilidades.
- Todo acceso a datos debe pasar por Prisma y respetar los modelos `sensor`, `lectura`, `zona`, `usuario`.
- Variables de entorno solo en `.env`; nunca hardcodear credenciales o URLs en el código.

## Reglas de desarrollo y revisión
- Mantener nombres de archivos: `kebab-case` para rutas/pages, `PascalCase` para componentes.
- Documentar decisiones de arquitectura importantes en PRs.
- Revisiones de código deben verificar:
  - cumplimiento del stack definido
  - separación de lógica y presentación
  - consistencia de tipos y esquemas Zod
  - cobertura de tests y flujos críticos

## Gobernanza
- Esta constitución prevalece sobre prácticas locales no documentadas.
- Cualquier cambio al stack, alcance o modelo de datos debe ser aprobado y documentado.
- Las decisiones de arquitectura deben estar justificadas en PRs y respaldadas con tests.
- Usar esta constitución como guía para diseño, desarrollo y revisión de cada módulo.

**Version**: 1.0.0 | **Ratified**: 2026-05-17 | **Last Amended**: 2026-05-17
