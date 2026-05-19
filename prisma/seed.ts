import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Bogotá Localities (Localidades)
  await prisma.zona.createMany({
    data: [
      { id: 'localidad-usaquen', nombre: 'Usaquén', tipo: 'residencial', poligono: '{"center": [4.74, -74.02]}' },
      { id: 'localidad-chapinero', nombre: 'Chapinero', tipo: 'comercial', poligono: '{"center": [4.70, -74.05]}' },
      { id: 'localidad-santa-fe', nombre: 'Santa Fe', tipo: 'comercial', poligono: '{"center": [4.71, -74.08]}' },
      { id: 'localidad-barrios-unidos', nombre: 'Barrios Unidos', tipo: 'residencial', poligono: '{"center": [4.73, -74.06]}' },
      { id: 'localidad-teusaquillo', nombre: 'Teusaquillo', tipo: 'residencial', poligono: '{"center": [4.73, -74.12]}' },
      { id: 'localidad-engativa', nombre: 'Engativá', tipo: 'residencial', poligono: '{"center": [4.69, -74.18]}' },
      { id: 'localidad-suba', nombre: 'Suba', tipo: 'residencial', poligono: '{"center": [4.76, -74.09]}' },
      { id: 'localidad-fontibon', nombre: 'Fontibón', tipo: 'industrial', poligono: '{"center": [4.68, -74.25]}' },
      { id: 'localidad-kennedy', nombre: 'Kennedy', tipo: 'residencial', poligono: '{"center": [4.63, -74.15]}' },
      { id: 'localidad-bosa', nombre: 'Bosa', tipo: 'residencial', poligono: '{"center": [4.60, -74.15]}' }
    ]
  });

  // Traffic sensors along Bogotá main corridors
  await prisma.sensor.createMany({
    data: [
      // Autopista Norte corridor
      { id: 'sensor-trafico-autopista-norte-1', tipo: 'trafico', zona: 'Usaquén', lat: 4.78, lng: -74.04, estado: 'activo', timestampUltimaDato: new Date() },
      { id: 'sensor-trafico-autopista-norte-2', tipo: 'trafico', zona: 'Barrios Unidos', lat: 4.73, lng: -74.05, estado: 'activo', timestampUltimaDato: new Date() },
      // Calle 80 corridor (east-west)
      { id: 'sensor-trafico-calle80-1', tipo: 'trafico', zona: 'Suba', lat: 4.77, lng: -74.12, estado: 'activo', timestampUltimaDato: new Date() },
      { id: 'sensor-trafico-calle80-2', tipo: 'trafico', zona: 'Chapinero', lat: 4.77, lng: -74.02, estado: 'activo', timestampUltimaDato: new Date() },
      // Caracas/TransMilenio (north-south BRT)
      { id: 'sensor-trafico-caracas-1', tipo: 'trafico', zona: 'Teusaquillo', lat: 4.71, lng: -74.07, estado: 'activo', timestampUltimaDato: new Date() },
      // NQS corridor (east side)
      { id: 'sensor-trafico-nqs-1', tipo: 'trafico', zona: 'Santa Fe', lat: 4.68, lng: -73.92, estado: 'activo', timestampUltimaDato: new Date() },
      // Av. El Dorado (west, airport)
      { id: 'sensor-trafico-eldorado-1', tipo: 'trafico', zona: 'Fontibón', lat: 4.70, lng: -74.18, estado: 'activo', timestampUltimaDato: new Date() },
      // Calle 26 (east-west)
      { id: 'sensor-trafico-calle26-1', tipo: 'trafico', zona: 'Engativá', lat: 4.68, lng: -74.20, estado: 'activo', timestampUltimaDato: new Date() },
      // Av. Ciudad de Cali (south)
      { id: 'sensor-trafico-ciudad-cali-1', tipo: 'trafico', zona: 'Kennedy', lat: 4.62, lng: -74.12, estado: 'activo', timestampUltimaDato: new Date() },

      // Pollution sensors (air quality monitoring - RMCAB)
      // High pollution zones: industrial areas, main corridors
      { id: 'sensor-aire-fontibon-1', tipo: 'aire', zona: 'Fontibón', lat: 4.68, lng: -74.25, estado: 'activo', timestampUltimaDato: new Date() },
      { id: 'sensor-aire-suba-1', tipo: 'aire', zona: 'Suba', lat: 4.76, lng: -74.10, estado: 'activo', timestampUltimaDato: new Date() },
      { id: 'sensor-aire-santa-fe-1', tipo: 'aire', zona: 'Santa Fe', lat: 4.71, lng: -74.08, estado: 'activo', timestampUltimaDato: new Date() },
      { id: 'sensor-aire-engativa-1', tipo: 'aire', zona: 'Engativá', lat: 4.69, lng: -74.18, estado: 'activo', timestampUltimaDato: new Date() },
      { id: 'sensor-aire-usaquen-1', tipo: 'aire', zona: 'Usaquén', lat: 4.74, lng: -74.02, estado: 'activo', timestampUltimaDato: new Date() },

      // Energy monitoring sensors (Codensa distribution points)
      { id: 'sensor-energia-usaquen-1', tipo: 'energia', zona: 'Usaquén', lat: 4.74, lng: -74.03, estado: 'activo', timestampUltimaDato: new Date() },
      { id: 'sensor-energia-chapinero-1', tipo: 'energia', zona: 'Chapinero', lat: 4.70, lng: -74.06, estado: 'activo', timestampUltimaDato: new Date() },
      { id: 'sensor-energia-kennedy-1', tipo: 'energia', zona: 'Kennedy', lat: 4.63, lng: -74.14, estado: 'activo', timestampUltimaDato: new Date() },
      { id: 'sensor-energia-fontibon-1', tipo: 'energia', zona: 'Fontibón', lat: 4.68, lng: -74.26, estado: 'activo', timestampUltimaDato: new Date() }
    ]
  });

  await prisma.usuario.createMany({
    data: [
      { id: 'user-operador', nombre: 'Operador Control - IDIGER', correo: 'operador@smartcity.bogota.gov.co', rol: 'operador' },
      { id: 'user-analista', nombre: 'Analista Urbano - UAESP', correo: 'analista@smartcity.bogota.gov.co', rol: 'analista' },
      { id: 'user-admin', nombre: 'Administrador - SDA', correo: 'admin@smartcity.bogota.gov.co', rol: 'administrador' }
    ]
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
