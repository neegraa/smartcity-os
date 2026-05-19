export type UserRole = 'operador' | 'analista' | 'administrador';

export interface ApiMeta {
  timestamp: string;
  version: string;
}

export interface TrafficZoneSummary {
  id: string;
  zona: string;
  status: 'verde' | 'amarillo' | 'rojo' | 'desconocido';
  congestionRate: number;
}

export interface TrafficOverview {
  topCongestedZones: TrafficZoneSummary[];
  updatedAt: string;
}

export interface PollutionSeriesPoint {
  name: string;
  value: number;
}

export interface PollutionOverview {
  aqi: number;
  series: PollutionSeriesPoint[];
  updatedAt: string;
}

export interface EnergyOverview {
  totalConsumptionMw: number;
  comparisonMonth: number;
  sectors: {
    residencial: number;
    comercial: number;
    industrial: number;
    alumbrado: number;
  };
  renewableShare: number;
  updatedAt: string;
}

export interface ThresholdOverride {
  tipoSensor: string;
  zona?: string;
  limite: number;
}
