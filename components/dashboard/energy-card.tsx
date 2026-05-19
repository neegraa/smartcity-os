import { Card } from '../ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from 'recharts';

interface EnergyCardProps {
  data: {
    totalConsumptionMw: number;
    comparisonMonth: number;
    sectors: Record<string, number>;
    renewableShare: number;
    history: Array<{ timestamp: string; consumption: number; renewable: number }>;
    updatedAt: string;
  };
}

export function EnergyCard({ data }: EnergyCardProps) {
  const sectorData = Object.entries(data.sectors).map(([sector, value]) => ({ sector, value }));

  return (
    <Card title="Energía" accent="success">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-slate-400">Consumo total</p>
          <p className="text-2xl font-semibold">{data.totalConsumptionMw.toFixed(1)} MW</p>
        </div>
        <div className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-200">
          Renovables {Math.round(data.renewableShare * 100)}%
        </div>
      </div>

      <div className="h-48 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.history} margin={{ top: 8, right: 0, left: -14, bottom: 0 }}>
            <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
            <Area type="monotone" dataKey="consumption" stroke="#22c55e" fill="#16a34a" fillOpacity={0.2} />
            <Area type="monotone" dataKey="renewable" stroke="#60a5fa" fill="#3b82f6" fillOpacity={0.2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        {sectorData.map((sector) => (
          <div key={sector.sector} className="rounded-2xl bg-slate-950 p-3 border border-slate-800">
            <p className="uppercase text-slate-500">{sector.sector}</p>
            <p className="font-medium">{sector.value.toFixed(1)} MW</p>
          </div>
        ))}
      </div>

      <p className="text-slate-400 mt-4">Actualizado: {new Date(data.updatedAt).toLocaleTimeString()}</p>
      <p className="text-slate-400 text-sm">Comparado con el mes anterior: {(data.comparisonMonth * 100).toFixed(0)}%</p>
    </Card>
  );
}
