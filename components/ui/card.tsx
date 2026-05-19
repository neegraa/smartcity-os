import { ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;
  accent?: 'default' | 'warning' | 'success';
}

export function Card({ title, children, accent = 'default' }: CardProps) {
  const accentClass = accent === 'warning' ? 'border-amber-500' : accent === 'success' ? 'border-emerald-500' : 'border-slate-700';

  return (
    <div className={`rounded-3xl bg-slate-900 p-6 shadow-lg border ${accentClass}`}>
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
