import { prisma } from '../lib/prisma';

export async function getTrafficOverview() {
  const sensors = await prisma.sensor.findMany({ where: { tipo: 'trafico', estado: 'activo' } });
  const now = new Date();
  const hour = now.getHours();
  
  // Bogotá peak hours: 6-9am y 5-8pm
  const isPeakHour = (hour >= 6 && hour < 9) || (hour >= 17 && hour < 20);
  const peakMultiplier = isPeakHour ? 1.4 : 0.7;
  
  const history = Array.from({ length: 8 }, (_, index) => {
    const timestamp = new Date(Date.now() - (7 - index) * 60 * 60 * 1000);
    const baseHour = timestamp.getHours();
    const isHistoricPeak = (baseHour >= 6 && baseHour < 9) || (baseHour >= 17 && baseHour < 20);
    const baseCongestion = isHistoricPeak ? 72 : 48;
    const congestion = Math.round(baseCongestion + Math.sin(index / 1.5) * 8 + index * 1);
    return {
      timestamp: timestamp.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
      congestion: Math.min(95, Math.max(22, congestion))
    };
  });

  return {
    topCongestedZones: sensors.map((sensor, index) => {
      const baseRate = 65 + index * 6;
      return {
        id: sensor.id,
        zona: sensor.zona,
        status: isPeakHour ? 'Crítico' : 'Alto',
        congestionRate: Math.round(baseRate * peakMultiplier)
      };
    }),
    history,
    peakHour: isPeakHour ? `${hour}:00 - Hora pico Bogotá` : 'Flujo normal',
    updatedAt: new Date().toISOString()
  };
}
