import type { ThresholdOverride } from '../lib/types';

export function evaluateAlertThreshold(
  tipoSensor: string,
  valor: number,
  zona: string,
  overrides: ThresholdOverride[] = []
) {
  const defaultLimits: Record<string, number> = {
    trafico: 80,
    aire: 100,
    energia: 85
  };

  const zoneOverride = overrides.find((threshold) => threshold.tipoSensor === tipoSensor && threshold.zona === zona);
  const typeOverride = overrides.find((threshold) => threshold.tipoSensor === tipoSensor && !threshold.zona);
  const limite = zoneOverride?.limite ?? typeOverride?.limite ?? defaultLimits[tipoSensor] ?? 100;

  return {
    nivel: valor > limite ? 'alerta' : 'normal',
    limite,
    valor
  };
}
