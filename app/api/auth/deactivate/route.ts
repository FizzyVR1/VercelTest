import { NextRequest } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { isAdmin, requireAuth } from '@/lib/auth';

const prisma = new PrismaClient();

export async function PATCH(req: NextRequest) {
  const session = requireAuth();
  if (!isAdmin(session.email)) return new Response('Forbidden', { status: 403 });
  const { userId, active } = await req.json();
  const user = await prisma.user.update({ where: { id: userId }, data: { active: !!active } });
  return Response.json({ id: user.id, active: user.active });
}
