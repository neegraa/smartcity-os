import { Card } from '../ui/card';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from 'recharts';

interface PollutionCardProps {
  data: {
    aqi: number;
    series: Array<{ name: string; value: number }>;
    history: Array<{ timestamp: string; aqi: number }>;
    updatedAt: string;
  };
}

export function PollutionCard({ data }: PollutionCardProps) {
  return (
    <Card title="Contaminación" accent="default">
      <div className="flex items-center justify-between gap-4">
        <p className="text-slate-400">AQI global: <span className="font-semibold">{data.aqi}</span></p>
        <span className="rounded-full bg-slate-700 px-3 py-1 text-xs font-semibold text-slate-100">Estable</span>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.history} margin={{ top: 8, right: 0, left: -14, bottom: 0 }}>
            <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
            <Line type="monotone" dataKey="aqi" stroke="#38bdf8" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4">
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={data.series} margin={{ top: 8, right: 0, left: -14, bottom: 0 }}>
            <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
            <Bar dataKey="value" fill="#38bdf8" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="text-slate-400 mt-4">Última actualización: {new Date(data.updatedAt).toLocaleTimeString()}</p>
    </Card>
  );
}
