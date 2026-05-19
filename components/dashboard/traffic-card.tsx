import { Card } from '../ui/card';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface TrafficCardProps {
  data: {
    topCongestedZones: Array<{ id: string; zona: string; status: string; congestionRate: number }>;
    history: Array<{ timestamp: string; congestion: number }>;
    updatedAt: string;
  };
}

export function TrafficCard({ data }: TrafficCardProps) {
  return (
    <Card title="Tráfico" accent="warning">
      <div className="flex items-center justify-between gap-4">
        <p className="text-slate-400">Última actualización: {new Date(data.updatedAt).toLocaleTimeString()}</p>
        <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-slate-950">Activo</span>
      </div>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.history} margin={{ top: 8, right: 0, left: -14, bottom: 0 }}>
            <defs>
              <linearGradient id="trafficGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.75} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
            <Area type="monotone" dataKey="congestion" stroke="#f59e0b" fill="url(#trafficGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3">
        {data.topCongestedZones.map((zone) => (
          <div key={zone.id} className="rounded-2xl bg-slate-950 p-3 border border-slate-800">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase text-slate-500">Zona</p>
                <p className="font-medium">{zone.zona}</p>
              </div>
              <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-slate-950">{zone.status}</span>
            </div>
            <p className="text-slate-400 text-sm">Congestión: {zone.congestionRate}%</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
