import { prisma } from '../lib/prisma';

export async function getEnergyOverview() {
  const energySensors = await prisma.sensor.findMany({ where: { tipo: 'energia', estado: 'activo' } });
  
  // Bogotá consumption: ~8M population, mix of residential/commercial/industrial
  // Peak morning load: ~1850 MW, night minimum: ~1200 MW, evening peak: ~1900 MW
  const now = new Date();
  const hour = now.getHours();
  
  // Base consumption for 8M city with commercial peak 10am-2pm
  let baseConsumption = 1500;
  if (hour >= 6 && hour < 10) baseConsumption = 1650;   // Morning ramp-up
  if (hour >= 10 && hour < 14) baseConsumption = 1750;  // Commercial peak
  if (hour >= 14 && hour < 18) baseConsumption = 1700;  // Afternoon
  if (hour >= 18 && hour < 21) baseConsumption = 1820;  // Evening peak
  if (hour >= 21 || hour < 6) baseConsumption = 1300;   // Night
  
  const history = Array.from({ length: 7 }, (_, index) => {
    const timestamp = new Date(Date.now() - (6 - index) * 24 * 60 * 60 * 1000);
    const historicHour = timestamp.getHours();
    let historicConsumption = 1500;
    if (historicHour >= 6 && historicHour < 10) historicConsumption = 1650;
    if (historicHour >= 10 && historicHour < 14) historicConsumption = 1750;
    if (historicHour >= 18 && historicHour < 21) historicConsumption = 1820;
    if (historicHour >= 21 || historicHour < 6) historicConsumption = 1300;
    
    const consumption = Math.round(historicConsumption + Math.sin(index / 2) * 40);
    const renewable = Math.round(consumption * 0.72);  // >70% hydroelectric
    return {
      timestamp: timestamp.toLocaleDateString('es-CO', { day: '2-digit', month: '2-digit' }),
      consumption: Math.max(1200, consumption),
      renewable
    };
  });

  const totalConsumptionMw = Math.round(baseConsumption + Math.sin(Date.now() / 3600000) * 50);
  const renewableShare = 0.72; // >70% hydroelectric (Codensa network average)

  return {
    totalConsumptionMw,
    comparisonMonth: 0.94,  // Slight decrease month-over-month
    sectors: {
      residencial: Math.round(totalConsumptionMw * 0.35),
      comercial: Math.round(totalConsumptionMw * 0.32),
      industrial: Math.round(totalConsumptionMw * 0.28),
      alumbrado: Math.round(totalConsumptionMw * 0.05)
    },
    renewableShare,
    history,
    provider: 'Codensa (Enel Colombia)',
    mainSource: 'Hidroeléctrica (>70%)',
    updatedAt: new Date().toISOString(),
    sensorLocations: energySensors.map((sensor) => ({
      id: sensor.id,
      zona: sensor.zona,
      lat: sensor.lat,
      lng: sensor.lng
    }))
  };
}
