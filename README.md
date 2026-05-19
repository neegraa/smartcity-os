# SmartCity OS - Sistema de Monitoreo y Control Urbano Bogotá

Sistema integral de monitoreo, análisis y simulación de dinámicas urbanas para Bogotá, Colombia. Integra datos en tiempo real de tráfico, calidad del aire, consumo energético y permite ejecutar escenarios predictivos para optimizar la gestión de la ciudad.

## 📋 Descripción del Proyecto

SmartCity OS es una plataforma de gestión urbana inteligente que centraliza información de múltiples dominios:

- **Tráfico**: Monitoreo de congestión en corredores principales (Autopista Norte, Calle 80, Caracas/TransMilenio, NQS, Av. El Dorado, Calle 26, Av. Ciudad de Cali)
- **Contaminación**: Calidad del aire según estándares RMCAB, considerando altitud (2600m) y fuentes principales (Fontibón, Suba, TransMilenio)
- **Energía**: Consumo y mix energético por Codensa (Enel Colombia) con >70% hidroeléctrica
- **Simulaciones**: Escenarios predictivos de intervención urbana
- **Mapas Interactivos**: Visualización geoespacial de sensores, localidades y zonas energéticas

La plataforma está contextualizada en **Bogotá** con sus 10 localidades (Usaquén, Chapinero, Santa Fe, Barrios Unidos, Teusaquillo, Engativá, Suba, Fontibón, Kennedy, Bosa) y horarios pico locales (6-9am y 5-8pm).

## 🛠️ Stack Tecnológico

| Capa | Tecnología | Versión |
|------|------------|---------|
| **Framework** | Next.js App Router | 14.2.5 |
| **Lenguaje** | TypeScript | 5.6.2 |
| **Estilo** | Tailwind CSS + shadcn/ui | 3.4.5 |
| **ORM** | Prisma | 5.10.0 |
| **Base de Datos** | SQLite (dev) / PostgreSQL (prod) | - |
| **Visualización** | Recharts | 2.7.2 |
| **Mapas** | Leaflet + React-Leaflet | 1.9.4 / 4.2.1 |
| **Estado Global** | Zustand | 4.5.2 |
| **Validación** | Zod | 3.23.2 |
| **Testing** | Jest + React Testing Library + Playwright | 29+ |
| **Linting** | ESLint | Next.js config |

## 📦 Módulos Principales

### 1. **Tráfico** (`/services/traffic-service.ts`)
Monitorea congestión vehicular en tiempo real:
- 8 sensores distribuidos en corredores principales
- Métricas: tasa de congestión (%), estado (Crítico/Alto/Fluido)
- Historial de 8 horas de congestion
- Ajuste dinámico según hora pico Bogotá

**Endpoints:**
- `GET /api/v1/trafico/overview` - Resumen de congestión actual

### 2. **Contaminación** (`/services/pollution-service.ts`)
Calidad del aire según Red de Monitoreo de Calidad del Aire de Bogotá (RMCAB):
- 5 sensores en zonas críticas (Fontibón, Suba, Santa Fe, Engativá, Usaquén)
- Pollutantes: PM2.5, PM10, NO₂, O₃
- AQI (Air Quality Index) 50-120 rango típico Bogotá
- Considera altitud 2600m

**Endpoints:**
- `GET /api/v1/contaminacion/overview` - Resumen de calidad del aire

### 3. **Energía** (`/services/energy-service.ts`)
Monitoreo de consumo y generación Codensa:
- 4 sensores en puntos de distribución
- Consumo: 1,300-1,820 MW según hora del día
- Mix: >70% hidroeléctrica (Enel Colombia)
- Sectores: residencial (35%), comercial (32%), industrial (28%), alumbrado (5%)

**Endpoints:**
- `GET /api/v1/energia/overview` - Resumen de consumo energético

### 4. **Sensores y Mapas** (`/services/sensor-service.ts`)
Visualización geoespacial de toda la infraestructura:
- 17 sensores activos distribuidos en 10 localidades
- Polígonos de localidades Bogotá
- Intensidad dinámica por tipo y zona

**Endpoints:**
- `GET /api/v1/sensores/map` - Datos geoespaciales para mapas interactivos

### 5. **Simulaciones** (`/components/dashboard/simulation-panel.tsx`)
Escenarios predictivos de intervención urbana:
- TransMilenio optimizado
- Restricción temporal vehicular
- Gestión de carga Codensa
- Respuesta a incidentes

Proyecta impacto en: congestión, consumo energético, AQI

## 🏗️ Estructura del Proyecto

```
smartcity-os/
├── app/
│   ├── layout.tsx                 # Layout raíz
│   ├── page.tsx                   # Homepage
│   ├── dashboard/
│   │   └── page.tsx              # Página del dashboard
│   ├── globals.css               # Estilos globales + Leaflet CSS
│   └── api/
│       └── v1/
│           ├── trafico/
│           │   └── overview/route.ts
│           ├── contaminacion/
│           │   └── overview/route.ts
│           ├── energia/
│           │   └── overview/route.ts
│           ├── sensores/
│           │   └── map/route.ts
│           └── auth/
│               ├── login/route.ts
│               └── me/route.ts
├── components/
│   ├── ui/
│   │   ├── card.tsx              # Componente Card reutilizable
│   │   └── button.tsx            # Componente Button
│   └── dashboard/
│       ├── dashboard-client.tsx  # Contenedor principal del dashboard
│       ├── traffic-card.tsx      # Card tráfico + gráfico
│       ├── pollution-card.tsx    # Card contaminación + gráficos
│       ├── energy-card.tsx       # Card energía + gráficos
│       ├── map-card.tsx          # Mapa interactivo Leaflet
│       └── simulation-panel.tsx  # Panel de escenarios
├── services/
│   ├── traffic-service.ts        # Lógica de tráfico
│   ├── pollution-service.ts      # Lógica de contaminación
│   ├── energy-service.ts         # Lógica de energía
│   ├── sensor-service.ts         # Lógica de sensores/mapas
│   └── alert-service.ts          # Lógica de alertas
├── lib/
│   ├── prisma.ts                 # Cliente Prisma singleton
│   ├── api-response.ts           # Helpers de respuesta API
│   ├── middleware.ts             # Rate limiting, auth middleware
│   ├── auth.ts                   # Mock auth para desarrollo
│   ├── types.ts                  # Tipos TypeScript compartidos
│   └── zod-schemas.ts            # Esquemas Zod validación
├── prisma/
│   ├── schema.prisma             # Esquema de base de datos
│   └── seed.ts                   # Datos de Bogotá
├── tests/
│   └── unit/
│       ├── traffic-service.test.ts
│       ├── pollution-service.test.ts
│       └── energy-service.test.ts
├── .eslintrc.json                # Configuración ESLint
├── .prettierrc                   # Configuración Prettier
├── jest.config.js                # Configuración Jest
├── playwright.config.ts          # Configuración Playwright
├── tsconfig.json                 # Configuración TypeScript
├── tailwind.config.ts            # Configuración Tailwind
├── postcss.config.js             # Configuración PostCSS
├── next.config.mjs               # Configuración Next.js
├── package.json                  # Dependencias y scripts
└── README.md                     # Este archivo
```

## 🚀 Instalación y Ejecución Local

### Requisitos Previos
- **Node.js** 18.17+ 
- **npm** 9+
- **Git**

### 1. Clonar el Repositorio
```bash
git clone <url-del-repositorio>
cd smartcity-os
```

### 2. Instalar Dependencias
```bash
npm install
```

### 3. Configurar Variables de Entorno
Crear archivo `.env.local` en la raíz:
```env
# Database
DATABASE_URL="file:./dev.db"

# API
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

### 4. Configurar Base de Datos
```bash
# Generar cliente Prisma
npm run db:generate

# Crear/migrar esquema
npx prisma db push

# Poblar datos iniciales (Bogotá)
npm run db:seed
```

### 5. Ejecutar en Desarrollo
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia servidor desarrollo (Next.js) |
| `npm run build` | Build para producción |
| `npm run start` | Inicia servidor producción |
| `npm run lint` | Ejecuta ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Ejecuta Jest |
| `npm run test:watch` | Jest en modo watch |
| `npm run db:generate` | Regenera cliente Prisma |
| `npm run db:seed` | Ejecuta script seed |

## 🗄️ Modelo de Datos

### Entidades Principales

**Sensor**
- ID único, tipo (trafico/aire/energia), zona
- Ubicación (lat, lng), estado (activo/inactivo)
- Timestamp última lectura

**Lectura**
- Valor, unidad, timestamp
- Calidad, referencia a sensor

**Zona / Localidad**
- Nombre, tipo (residencial/comercial/industrial)
- Polígono geométrico

**Usuario**
- Nombre, correo (único), rol (operador/analista/administrador)

**Alerta**
- Descripción, nivel, sensor asociado, estado (activo)

**Escenario**
- Nombre, tipo de intervención, zona afectada
- Duración, severidad, resultados proyectados

## 📊 API REST

Todos los endpoints retornan formato estándar:
```json
{
  "data": { /* payload */ },
  "error": null,
  "meta": {
    "timestamp": "2026-05-19T...",
    "version": "1.0.0"
  }
}
```

### Rate Limiting
- 120 requests/minuto por IP
- Headers: `x-forwarded-for` para proxy

### Autenticación (Mock)
- Desarrollo: Mock auth, usuario por defecto `OPERADOR`
- Producción: Implementar OAuth2/JWT

## 🗺️ Contexto Bogotá

### Localidades Monitoreadas
1. Usaquén (residencial, norte)
2. Chapinero (comercial, centro)
3. Santa Fe (comercial/histórica, centro)
4. Barrios Unidos (residencial, centro)
5. Teusaquillo (residencial, occidente)
6. Engativá (residencial, occidente)
7. Suba (residencial, norte)
8. Fontibón (industrial, occidente)
9. Kennedy (residencial, sur)
10. Bosa (residencial, sur)

### Horarios Pico
- **Mañana**: 6:00-9:00 AM
- **Tarde**: 5:00-8:00 PM

### Parámetros Técnicos
- **Altitud**: 2,600 m (impacta calidad del aire)
- **Población**: ~8 millones
- **Consumo energético**: 1,300-1,820 MW
- **Proveedor energía**: Codensa (Enel Colombia)
- **Renovables**: >70% (hidroeléctrica)

## 🔐 Seguridad

- **CORS**: Configurado en Next.js
- **Rate limiting**: Middleware en `/lib/middleware.ts`
- **Validación**: Zod schemas en endpoints
- **SQL Injection**: Prisma ORM previene ataques
- **HTTPS**: Recomendado en producción

## 🧪 Testing

### Unit Tests
```bash
npm test
```

Cubre:
- Services: traffic, pollution, energy
- Validación de propiedades y formatos

### E2E Tests (Playwright)
```bash
npx playwright test
```

## 📈 Monitoreo y Observabilidad

Datos disponibles:
- Histórico de 8 horas para tráfico y contaminación
- Histórico de 7 días para energía
- Timestamps en zona horaria local Colombia (UTC-5)
- Fuentes de datos: RMCAB (contaminación), Codensa (energía), sensores internos (tráfico)

## 🌐 Despliegue

### Producción (Recomendado)
- **Host**: Vercel, AWS, Google Cloud, Azure
- **Base de datos**: PostgreSQL (sustitir SQLite)
- **Caché**: Redis (para rate limiting)
- **Storage**: S3/GCS para archivos
- **CDN**: Cloudflare/CloudFront

### Variables de Entorno Producción
```env
DATABASE_URL="postgresql://user:pass@host/db"
NEXT_PUBLIC_API_URL="https://smartcity.bogota.gov.co"
NODE_ENV="production"
```

## 📝 Licencia

Propiedad del Distrito Capital de Bogotá, Colombia

## 👥 Contacto y Contribuciones

Para reportar problemas o contribuir:
1. Fork el repositorio
2. Crea rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a rama (`git push origin feature/AmazingFeature`)
5. Abre Pull Request

## 📚 Documentación Adicional

- [Especificación técnica](./specs/001-smartcity-core/spec.md)
- [Plan de implementación](./specs/001-smartcity-core/plan.md)
- [Tareas de desarrollo](./specs/001-smartcity-core/tasks.md)

---

**Última actualización**: Mayo 19, 2026  
**Versión**: 0.1.0 - MVP Bogotá
