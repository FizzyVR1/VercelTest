import { NextRequest } from 'next/server';
import { isAdmin, requireAuth } from '@/lib/auth';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const session = requireAuth();
  if (!isAdmin(session.email)) return new Response('Forbidden', { status: 403 });

  const users = await prisma.user.findMany({
    select: { id: true, email: true, accountType: true, expiresAt: true },
    orderBy: { createdAt: 'desc' }
  });

  return Response.json(users);
}
