import { NextRequest } from 'next/server';
import { isAdmin, requireAuth } from '@/lib/auth';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = requireAuth();
  if (!isAdmin(session.email)) return new Response('Forbidden', { status: 403 });

  try {
    await prisma.user.delete({ where: { id: params.id } });
    return new Response('Deleted', { status: 200 });
  } catch {
    return new Response('User not found', { status: 404 });
  }
}
