# Feature Specification: Monitoreo y Control Inteligente de Ciudad

**Feature Branch**: `[###-smartcity-monitoring-control]`

**Created**: 2026-05-17

**Status**: Draft

**Input**: User description: "Construye un sistema de monitoreo y control inteligente para una ciudad moderna..."

## Clarifications

### Session 2026-05-17
- Q: ¿Cómo deben configurarse los umbrales de alerta? → A: Configure thresholds per sensor type with optional zone overrides.
- Q: ¿Cómo se genera el PDF de escenarios? → A: Generate scenario PDF on the server via an API route.
- Q: ¿Cómo deben mapearse los roles a vistas y permisos? → A: Operador: monitorización y mapas; Analista: monitorización, simulaciones y comparaciones; Administrador: todo + configuración.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Dashboard operativo unificado (Priority: P1)
El operador de sala de control supervisa tráfico, calidad de aire y consumo energético desde un único panel sin cambiar de sistema.

**Why this priority**: Es el valor central del producto: unificar variables urbanas para tomar decisiones rápidas.

**Independent Test**: Verificar que el dashboard carga los tres módulos principales y muestra datos simulados con actualizaciones cada 30 segundos.

**Acceptance Scenarios**:
1. **Given** el operador accede al dashboard, **When** el sistema carga, **Then** muestra tráfico, contaminación y energía en un mismo panel con semáforos visuales.
2. **Given** hay datos nuevos, **When** han pasado 30 segundos, **Then** los widgets se actualizan sin recargar la página.

---

### User Story 2 - Mapa interactivo con capas modulares (Priority: P1)
El usuario activa/desactiva capas de tráfico, contaminación, energía, sensores y zonas en el mapa base de la ciudad.

**Why this priority**: La capacidad de visualizar datos geoespaciales es esencial para correlacionar eventos urbanos.

**Independent Test**: Verificar que el mapa muestra capas correctas y permite búsqueda por zona o dirección.

**Acceptance Scenarios**:
1. **Given** el usuario abre el módulo Mapas, **When** activa la capa de contaminación, **Then** la superposición heatmap aparece en el mapa.
2. **Given** el usuario busca una zona, **When** ingresa el nombre o dirección, **Then** el mapa centra esa área.

---

### User Story 3 - Gestión de alertas y panel superior persistente (Priority: P1)
Cualquier alerta activa se muestra en una barra superior persistente con conteo y acceso rápido.

**Why this priority**: Las alertas son críticas para la toma de decisiones operativas en tiempo real.

**Independent Test**: Simular sensores fuera de umbral y confirmar que la barra superior se actualiza.

**Acceptance Scenarios**:
1. **Given** un sensor de AQI supera el umbral, **When** se genera la alerta, **Then** la barra superior muestra el nuevo conteo.
2. **Given** múltiples alertas activas, **When** el usuario revisa la barra, **Then** puede acceder a la lista de alertas.

---

### User Story 4 - Simulaciones de escenarios y reporte exportable (Priority: P2)
El analista configura un escenario, ejecuta la simulación y revisa el impacto proyectado en tráfico, contaminación y energía.

**Why this priority**: Generar escenarios permite evaluar decisiones antes de implementarlas.

**Independent Test**: Crear un escenario y validar que se guarda con parámetros y produce un reporte exportable.

**Acceptance Scenarios**:
1. **Given** el analista crea un escenario de evento masivo, **When** ejecuta la simulación, **Then** el sistema muestra impactos proyectados y guarda el escenario.
2. **Given** el escenario está guardado, **When** el usuario exporta el reporte, **Then** recibe un PDF con los resultados.

---

### User Story 5 - Comparación entre zonas y temporal (Priority: P2)
El analista compara datos entre dos zonas y usa el modo de comparación temporal para ver evolución de un mismo mapa en dos fechas.

**Why this priority**: El análisis comparativo mejora la identificación de tendencias y fuentes de problema.

**Independent Test**: Seleccionar dos zonas y un par de fechas, luego validar los gráficos comparativos.

**Acceptance Scenarios**:
1. **Given** el analista elige dos zonas, **When** solicita comparación, **Then** el sistema muestra ambos datos en el mismo gráfico.
2. **Given** el modo comparación temporal está activo, **When** selecciona dos fechas, **Then** visualiza mapas lado a lado.

---

### User Story 6 - Configuración de umbrales y roles (Priority: P3)
El administrador define umbrales de alerta, zonas y permisos de usuarios.

**Why this priority**: La administración del sistema es necesaria para mantener datos y reglas actualizadas.

**Independent Test**: Cambiar un umbral y verificar efecto en la lógica de alertas.

**Acceptance Scenarios**:
1. **Given** el administrador modifica un umbral de PM2.5, **When** la nueva configuración se guarda, **Then** futuras alertas usan el nuevo umbral.
2. **Given** el administrador configura permisos, **When** asigna un rol, **Then** el usuario recibe acceso acorde.

---

### Edge Cases
- ¿Qué ocurre si un sensor está inactivo y no reporta datos durante 24h?
- ¿Cómo se comporta el dashboard cuando no hay datos históricos disponibles para un rango solicitado?
- ¿Qué sucede si la simulación no puede completarse por falta de datos de zona o periodo?
- ¿Cómo se manejan errores de mapa al cargar capas superpuestas?
- ¿Qué hacer si la exportación PNG/CSV falla por permisos o tamaño de archivo?

## Requirements *(mandatory)*

### Functional Requirements
- **FR-001**: El sistema MUST presentar un dashboard unificado de tráfico, contaminación y energía.
- **FR-002**: El dashboard MUST actualizar datos cada 30 segundos sin recargar la página.
- **FR-003**: El sistema MUST ofrecer un mapa interactivo con capas activables para tráfico, contaminación, energía, sensores y zonas.
- **FR-004**: El sistema MUST mostrar alertas activas en una barra superior persistente con conteo.
- **FR-005**: El sistema MUST permitir activar el modo semáforo coordinado en el módulo de tráfico.
- **FR-006**: El sistema MUST mostrar AQI global y por zonas, con evolución de CO₂, PM2.5 y NOₓ en los últimos 7 días.
- **FR-007**: El sistema MUST mostrar consumo energético total y comparación frente al mismo periodo del mes anterior.
- **FR-008**: El sistema MUST presentar mix energético actual con porcentaje renovable vs convencional.
- **FR-009**: El sistema MUST permitir ejecutar escenarios de simulación con tipo, zona afectada, duración y severidad.
- **FR-010**: El sistema MUST guardar escenarios con nombre, fecha y parámetros para comparación.
- **FR-011**: El sistema MUST exportar reportes de escenarios a PDF y gráficos a PNG o datos a CSV.
- **FR-012**: El sistema MUST permitir comparar datos entre dos zonas en un mismo gráfico.
- **FR-013**: El sistema MUST soportar datos históricos hasta 12 meses atrás.
- **FR-014**: El sistema MUST ser usable en pantalla grande 1920×1080 y en tablet.
- **FR-015**: Los datos MUST ser simulados para desarrollo; no se requiere integración IoT real en v1.
- **FR-016**: El sistema MUST respetar roles de usuario: operador, analista, administrador.
- **FR-017**: Las API deben devolver `{ data, error, meta }` y usar paginación por cursor en lecturas históricas.
- **FR-018**: Todas las rutas públicas MUST incluir rate limiting.
- **FR-019**: El sistema MUST permitir configurar umbrales por tipo de sensor con overrides opcionales por zona.
- **FR-020**: La exportación de escenarios a PDF MUST generarse en el servidor vía una API route.
- **FR-021**: El sistema MUST asignar vistas y permisos por rol: operador, analista y administrador.

### Key Entities
- **Sensor**: dispositivo/ fuente con `id`, `tipo`, `zona`, `coordenadas`, `estado`, `timestampUltimaDato`.
- **Lectura**: registro de medición con `sensorId`, `valor`, `unidad`, `timestamp`, `calidad`.
- **Zona**: área urbana con `id`, `nombre`, `tipo`, `polígono GeoJSON`.
- **Usuario**: cuenta del sistema con rol `operador`, `analista` o `administrador` y permisos asociados.
- **Alerta**: evento generado cuando una lectura supera un umbral configurado.
- **Escenario de Simulación**: objeto con `tipo`, `zonaAfectada`, `duración`, `severidad`, `resultadosProyectados`.
- **Capa de Mapa**: representación de una variable sobre el mapa (tráfico, contaminación, energía, sensores, zonas).

## Success Criteria *(mandatory)*

### Measurable Outcomes
- **SC-001**: El dashboard carga y actualiza los datos cada 30 segundos sin recargar el navegador.
- **SC-002**: Aplicar cobertura de tests mínima del 80% para servicios, API routes y componentes críticos.
- **SC-003**: Validar e2e los flujos de ver mapa, filtrar por módulo y ejecutar una simulación.
- **SC-004**: Verificar que al menos un módulo de cada tipo (tráfico, contaminación, energía, simulaciones, mapas) funciona en el dashboard.
- **SC-005**: Confirmar exportación de datos a CSV y gráficos a PNG funciona para al menos una vista del dashboard.
- **SC-006**: Verificar que las alertas se muestran en una barra superior persistente con conteo visible.

## Assumptions
- Los usuarios tienen autenticación y roles ya definidos; esta feature se enfoca en el dashboard y la lógica de monitoreo.
- No hay integración con IoT real en v1; los datos provienen de simulación y seeds de desarrollo.
- La solución es para una sola ciudad; multitenancy está fuera de alcance de v1.
- El proyecto usa Next.js App Router, TypeScript strict, Prisma, Tailwind, shadcn/ui, Zustand, Zod y React-Leaflet.
- El sistema debe priorizar uso en pantallas grandes y tablet, no dispositivo móvil pequeño.
- El backend puede simular datos históricos y de sensor con workers periódicos y seeds realistas.
- Las alertas deben ser configurables por administrador con umbrales editables.
