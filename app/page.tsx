import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen p-6 bg-slate-950 text-slate-100">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-semibold mb-4">SmartCity OS</h1>
        <p className="text-slate-400 mb-8">
          Bienvenido al sistema de monitoreo inteligente para ciudades. Use el dashboard para ver tráfico, contaminación y energía.
        </p>
        <Link href="/dashboard" className="inline-flex items-center rounded-2xl bg-sky-600 px-5 py-3 font-medium text-slate-950 hover:bg-sky-500">
          Ir al Dashboard
        </Link>
      </div>
    </main>
  );
}
