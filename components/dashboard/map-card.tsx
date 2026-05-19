'use client';

import { Card } from '../ui/card';
import { MapContainer, TileLayer, CircleMarker, Popup, Polygon } from 'react-leaflet';

interface SensorPoint {
  id: string;
  tipo: string;
  zona: string;
  lat: number;
  lng: number;
  intensity: number;
}

interface EnergyZone {
  id: string;
  nombre: string;
  tipo: string;
  polygon: Array<[number, number]>;
}

interface MapCardProps {
  data: {
    sensors: SensorPoint[];
    energyZones: EnergyZone[];
  };
}

const typeColors: Record<string, string> = {
  trafico: '#f59e0b',
  aire: '#22c55e',
  energia: '#38bdf8'
};

const typeLabels: Record<string, string> = {
  trafico: 'Tráfico',
  aire: 'Contaminación',
  energia: 'Energía'
};

export function MapCard({ data }: MapCardProps) {
  const center = data.sensors.length
    ? [
        data.sensors.reduce((sum, point) => sum + point.lat, 0) / data.sensors.length,
        data.sensors.reduce((sum, point) => sum + point.lng, 0) / data.sensors.length
      ]
    : [4.7110, -74.0721];  // Bogotá center coordinates

  return (
    <Card title="Mapa de sensores y zonas" accent="default">
      <div className="text-slate-400 mb-4 text-sm">
        Visualización geoespacial de sensores activos en Bogotá, gravedad de congestión en corredores principales y áreas energéticas de Codensa.
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">
        <MapContainer center={center as [number, number]} zoom={12} scrollWheelZoom={false} className="h-[420px] w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {data.energyZones.map((zone) => (
            <Polygon
              key={zone.id}
              pathOptions={{ color: '#60a5fa', fillColor: '#93c5fd', fillOpacity: 0.15, weight: 2 }}
              positions={zone.polygon}
            >
              <Popup>
                <div className="text-slate-950">
                  <strong>{zone.nombre}</strong>
                  <p className="text-xs">Localidad: {zone.tipo}</p>
                </div>
              </Popup>
            </Polygon>
          ))}
          {data.sensors.map((sensor) => (
            <CircleMarker
              key={sensor.id}
              center={[sensor.lat, sensor.lng]}
              radius={Math.max(8, Math.min(18, sensor.intensity / 5))}
              pathOptions={{ color: typeColors[sensor.tipo] ?? '#f8fafc', fillColor: typeColors[sensor.tipo] ?? '#f8fafc', fillOpacity: 0.65 }}
            >
              <Popup>
                <div className="space-y-1 text-slate-950">
                  <strong>{typeLabels[sensor.tipo] ?? sensor.tipo}</strong>
                  <p className="text-xs">Localidad: {sensor.zona}</p>
                  <p className="text-xs">Intensidad: {sensor.intensity}%</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-slate-400">
        <div className="rounded-2xl bg-slate-950 p-3 border border-slate-800">
          <span className="block mb-2 text-slate-300">Tráfico</span>
          <span className="text-emerald-200">Corredores: Autopista N, Calle 80, NQS</span>
        </div>
        <div className="rounded-2xl bg-slate-950 p-3 border border-slate-800">
          <span className="block mb-2 text-slate-300">Contaminación (RMCAB)</span>
          <span className="text-emerald-200">PM2.5, PM10, NO₂, O₃ | Alt: 2600m</span>
        </div>
        <div className="rounded-2xl bg-slate-950 p-3 border border-slate-800">
          <span className="block mb-2 text-slate-300">Energía (Codensa)</span>
          <span className="text-emerald-200">Hidroeléctrica {'>'}70%, 8M habitantes</span>
        </div>
      </div>
    </Card>
  );
}
