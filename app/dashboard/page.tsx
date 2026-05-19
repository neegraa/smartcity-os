import { DashboardClient } from '../../components/dashboard/dashboard-client';

export default function DashboardPage() {
  return (
    <main className="min-h-screen p-6 bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Sala de control</p>
          <h1 className="text-5xl font-semibold mt-2">SmartCity OS</h1>
          <p className="text-slate-400 mt-3 max-w-2xl">
            Monitoriza tráfico, calidad del aire y consumo energético con actualizaciones en vivo y alertas persistentes.
          </p>
        </header>
        <DashboardClient />
      </div>
    </main>
  );
}
