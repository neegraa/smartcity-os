'use client';

import { useMemo, useState } from 'react';
import { Card } from '../ui/card';

const scenarioOptions = [
  'TransMilenio optimizado',
  'Restricción temporal vehicular',
  'Gestión de carga Codensa',
  'Respuesta a incidentes'
];

export function SimulationPanel() {
  const [scenario, setScenario] = useState(scenarioOptions[0]);
  const [trafficReduction, setTrafficReduction] = useState(16);
  const [energySavings, setEnergySavings] = useState(11);
  const [pollutionMitigation, setPollutionMitigation] = useState(13);

  const results = useMemo(() => {
    const congestion = Math.max(35, 72 - trafficReduction * 0.75);
    const consumption = Math.max(1350, 1680 - energySavings * 1.8);
    const aqi = Math.max(48, 78 - pollutionMitigation * 1.0);

    return {
      congestion: Math.round(congestion),
      consumption: consumption.toFixed(0),
      aqi: Math.round(aqi)
    };
  }, [trafficReduction, energySavings, pollutionMitigation]);

  return (
    <Card title="Escenarios Bogotá" accent="default">
      <p className="text-slate-400 text-sm">Configura un escenario de intervención y observa el impacto sobre congestión, consumo de Codensa y AQI (RMCAB).</p>

      <div className="space-y-4 mt-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">Intervención</label>
          <select
            value={scenario}
            onChange={(event) => setScenario(event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100"
          >
            {scenarioOptions.map((option) => (
              <option key={option} value={option} className="bg-slate-950 text-slate-100">
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-sm text-slate-400 mb-1">
              <span>Reducción de congestión</span>
              <span>{trafficReduction}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              value={trafficReduction}
              onChange={(event) => setTrafficReduction(Number(event.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm text-slate-400 mb-1">
              <span>Ahorros Codensa</span>
              <span>{energySavings}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="25"
              value={energySavings}
              onChange={(event) => setEnergySavings(Number(event.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm text-slate-400 mb-1">
              <span>Mitigación AQI</span>
              <span>{pollutionMitigation}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="25"
              value={pollutionMitigation}
              onChange={(event) => setPollutionMitigation(Number(event.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="rounded-3xl bg-slate-950 p-4 border border-slate-800">
          <p className="text-slate-400 text-sm mb-3">Resultados proyectados</p>
          <div className="grid gap-3">
            <div className="rounded-2xl bg-slate-900 p-3 border border-slate-800">
              <p className="text-slate-300 text-sm">Congestión estimada</p>
              <p className="text-xl font-semibold text-amber-400">{results.congestion}%</p>
            </div>
            <div className="rounded-2xl bg-slate-900 p-3 border border-slate-800">
              <p className="text-slate-300 text-sm">Consumo Codensa proyectado</p>
              <p className="text-xl font-semibold text-emerald-300">{results.consumption} MW</p>
            </div>
            <div className="rounded-2xl bg-slate-900 p-3 border border-slate-800">
              <p className="text-slate-300 text-sm">AQI objetivo (RMCAB)</p>
              <p className="text-xl font-semibold text-sky-300">{results.aqi}</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
