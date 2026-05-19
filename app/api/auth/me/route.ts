import { NextRequest } from 'next/server';
import { withApiResponse } from '../../../../lib/middleware';
import { getCurrentUser } from '../../../../lib/auth';

export async function GET(request: NextRequest) {
  return withApiResponse(async () => {
    const correo = request.headers.get('x-user-email') ?? undefined;
    const user = getCurrentUser(correo);
    if (!user) {
      throw new Error('Usuario no autenticado');
    }
    return { user };
  });
}
