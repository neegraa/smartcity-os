import { getPollutionOverview } from '../../services/pollution-service';

describe('pollution-service', () => {
  it('returns pollution overview with expected properties', async () => {
    const result = await getPollutionOverview();

    expect(result).toHaveProperty('aqi');
    expect(result).toHaveProperty('series');
    expect(Array.isArray(result.series)).toBe(true);
    expect(result).toHaveProperty('updatedAt');
  });
});
