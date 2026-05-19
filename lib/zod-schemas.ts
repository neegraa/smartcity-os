import { z } from 'zod';

export const sensorSchema = z.object({
  id: z.string(),
  tipo: z.string(),
  zona: z.string(),
  coordenadas: z.object({
    lat: z.number(),
    lng: z.number()
  }),
  estado: z.enum(['activo', 'inactivo']),
  timestampUltimaDato: z.string()
});

export const lecturaSchema = z.object({
  sensorId: z.string(),
  valor: z.number(),
  unidad: z.string(),
  timestamp: z.string(),
  calidad: z.enum(['buena', 'degradada', 'fallo'])
});

export const zonaSchema = z.object({
  id: z.string(),
  nombre: z.string(),
  tipo: z.enum(['residencial', 'comercial', 'industrial', 'verde']),
  poligono: z.string()
});
