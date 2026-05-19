import { NextRequest } from 'next/server';
import { withApiResponse } from '../../../../lib/middleware';
import { getCurrentUser } from '../../../../lib/auth';

export async function POST(request: NextRequest) {
  return withApiResponse(async () => {
    const body = await request.json();
    const user = getCurrentUser(body.correo);
    if (!user) {
      throw new Error('Credenciales inválidas');
    }

    return { user, token: 'mock-token' };
  });
}
