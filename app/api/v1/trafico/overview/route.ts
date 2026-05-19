import { withApiResponse, checkRateLimit } from '../../../../../lib/middleware';
import { getTrafficOverview } from '../../../../../services/traffic-service';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const rateLimitResponse = checkRateLimit(request);
  if (rateLimitResponse) return rateLimitResponse;

  return withApiResponse(() => getTrafficOverview());
}
