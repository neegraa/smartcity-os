'use client';

import { useEffect, useState } from 'react';
import { TrafficCard } from './traffic-card';
import { PollutionCard } from './pollution-card';
import { EnergyCard } from './energy-card';
import { MapCard } from './map-card';
import { SimulationPanel } from './simulation-panel';

interface TrafficHistoryPoint {
  timestamp: string;
  congestion: number;
}

interface PollutionHistoryPoint {
  timestamp: string;
  aqi: number;
}

interface EnergyHistoryPoint {
  timestamp: string;
  consumption: number;
  renewable: number;
}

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

interface OverviewData {
  traffic: {
    topCongestedZones: Array<{ id: string; zona: string; status: string; congestionRate: number }>;
    history: TrafficHistoryPoint[];
    updatedAt: string;
  };
  pollution: {
    aqi: number;
    series: Array<{ name: string; value: number }>;
    history: PollutionHistoryPoint[];
    updatedAt: string;
  };
  energy: {
    totalConsumptionMw: number;
    comparisonMonth: number;
    sectors: Record<string, number>;
    renewableShare: number;
    history: EnergyHistoryPoint[];
    updatedAt: string;
  };
  map: {
    sensors: SensorPoint[];
    energyZones: EnergyZone[];
  };
}

export function DashboardClient() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOverview = async () => {
    setLoading(true);
    setError(null);

    try {
      const [trafficRes, pollutionRes, energyRes, mapRes] = await Promise.all([
        fetch('/api/v1/trafico/overview').then((res) => res.json()),
        fetch('/api/v1/contaminacion/overview').then((res) => res.json()),
        fetch('/api/v1/energia/overview').then((res) => res.json()),
        fetch('/api/v1/sensores/map').then((res) => res.json())
      ]);

      if (trafficRes.error || pollutionRes.error || energyRes.error || mapRes.error) {
        setError(
          trafficRes.error || pollutionRes.error || energyRes.error || mapRes.error || 'Error loading overview'
        );
        return;
      }

      setData({
        traffic: trafficRes.data,
        pollution: pollutionRes.data,
        energy: energyRes.data,
        map: mapRes.data
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
    const interval = window.setInterval(fetchOverview, 30000);
    return () => window.clearInterval(interval);
  }, []);

  if (loading) {
    return <p className="text-slate-400">Cargando datos del dashboard…</p>;
  }

  if (error) {
    return <p className="text-rose-400">Error: {error}</p>;
  }

  if (!data) {
    return <p className="text-slate-400">No hay datos disponibles.</p>;
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-3">
        <TrafficCard data={data.traffic} />
        <PollutionCard data={data.pollution} />
        <EnergyCard data={data.energy} />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MapCard data={data.map} />
        </div>
        <SimulationPanel />
      </div>
    </div>
  );
}
