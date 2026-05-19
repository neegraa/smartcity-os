import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SmartCity OS',
  description: 'Sistema de monitoreo y control inteligente para ciudades.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="dark">
      <body>{children}</body>
    </html>
  );
}
