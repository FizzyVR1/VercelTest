import { NextRequest } from 'next/server';
import { readSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const session = readSession();
  if (!session) return new Response('Unauthorized', { status: 401 });
  return new Response(JSON.stringify({ email: session.email }));
}
