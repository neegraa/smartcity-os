import { getTrafficOverview } from '../../services/traffic-service';

describe('traffic-service', () => {
  it('returns traffic overview shape', async () => {
    const result = await getTrafficOverview();

    expect(result).toHaveProperty('topCongestedZones');
    expect(Array.isArray(result.topCongestedZones)).toBe(true);
    expect(result).toHaveProperty('updatedAt');
  });
});
