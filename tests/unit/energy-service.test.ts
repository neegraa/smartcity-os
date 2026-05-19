import { getEnergyOverview } from '../../services/energy-service';

describe('energy-service', () => {
  it('returns energy overview including renewable share', async () => {
    const result = await getEnergyOverview();

    expect(result).toHaveProperty('totalConsumption');
    expect(result).toHaveProperty('renewableShare');
    expect(result.renewableShare).toBeGreaterThanOrEqual(0);
    expect(result.renewableShare).toBeLessThanOrEqual(1);
    expect(result).toHaveProperty('updatedAt');
  });
});
