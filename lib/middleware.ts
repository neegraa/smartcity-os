import { NextRequest } from 'next/server';
import { errorResponse } from './api-response';

const rateLimitStore = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 120;

export function checkRateLimit(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') ?? 'unknown';
  const now = Date.now();
  const current = rateLimitStore.get(ip) ?? { count: 0, reset: now + WINDOW_MS };

  if (now > current.reset) {
    current.count = 0;
    current.reset = now + WINDOW_MS;
  }

  current.count += 1;
  rateLimitStore.set(ip, current);

  if (current.count > MAX_REQUESTS) {
    return new Response(JSON.stringify(errorResponse('Rate limit exceeded')), { status: 429 });
  }

  return null;
}

export async function withApiResponse<T>(handler: () => Promise<T>) {
  try {
    const data = await handler();
    return new Response(JSON.stringify({ data, error: null, meta: { timestamp: new Date().toISOString(), version: '1.0.0' } }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify(errorResponse(message)), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
