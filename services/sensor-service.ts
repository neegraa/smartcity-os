import { prisma } from '../lib/prisma';

export async function getMapOverview() {
  const sensors = await prisma.sensor.findMany({ where: { estado: 'activo' } });
  const zones = await prisma.zona.findMany();

  // Bogotá locality polygons (approximate bounds)
  const localityPolygons: Record<string, Array<[number, number]>> = {
    'localidad-usaquen': [
      [4.70, -74.06],
      [4.70, -73.98],
      [4.78, -73.98],
      [4.78, -74.06]
    ],
    'localidad-chapinero': [
      [4.68, -74.08],
      [4.68, -74.02],
      [4.72, -74.02],
      [4.72, -74.08]
    ],
    'localidad-santa-fe': [
      [4.68, -74.12],
      [4.68, -74.06],
      [4.74, -74.06],
      [4.74, -74.12]
    ],
    'localidad-barrios-unidos': [
      [4.71, -74.08],
      [4.71, -74.04],
      [4.75, -74.04],
      [4.75, -74.08]
    ],
    'localidad-teusaquillo': [
      [4.70, -74.15],
      [4.70, -74.09],
      [4.76, -74.09],
      [4.76, -74.15]
    ],
    'localidad-engativa': [
      [4.66, -74.24],
      [4.66, -74.12],
      [4.72, -74.12],
      [4.72, -74.24]
    ],
    'localidad-suba': [
      [4.73, -74.14],
      [4.73, -74.04],
      [4.79, -74.04],
      [4.79, -74.14]
    ],
    'localidad-fontibon': [
      [4.65, -74.28],
      [4.65, -74.20],
      [4.71, -74.20],
      [4.71, -74.28]
    ],
    'localidad-kennedy': [
      [4.59, -74.20],
      [4.59, -74.08],
      [4.67, -74.08],
      [4.67, -74.20]
    ],
    'localidad-bosa': [
      [4.56, -74.20],
      [4.56, -74.08],
      [4.64, -74.08],
      [4.64, -74.20]
    ]
  };

  return {
    sensors: sensors.map((sensor) => ({
      id: sensor.id,
      tipo: sensor.tipo,
      zona: sensor.zona,
      lat: sensor.lat,
      lng: sensor.lng,
      intensity: sensor.tipo === 'trafico' ? 88 : sensor.tipo === 'aire' ? 54 : 62
    })),
    energyZones: zones.map((zone) => ({
      id: zone.id,
      nombre: zone.nombre,
      tipo: zone.tipo,
      polygon: localityPolygons[zone.id] || [
        [4.7, -74.1],
        [4.7, -74.0],
        [4.8, -74.0],
        [4.8, -74.1]
      ]
    }))
  };
}
