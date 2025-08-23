import { NextRequest } from 'next/server';
import { RegisterSchema } from '@/lib/validators';
import { isAdmin, requireAuth } from '@/lib/auth';
import { PrismaClient } from '@prisma/client';
import argon2 from 'argon2';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const session = requireAuth();
  if (!isAdmin(session.email)) return new Response('Forbidden', { status: 403 });

  const body = await req.json();
  console.log('Incoming body:', body);
  const parsed = RegisterSchema.safeParse(body);
  if (!parsed.success) {
    console.error('Validation failed:', parsed.error.flatten());
    return new Response('Bad Request', { status: 400 });
  }
  const { email, password, accountType, expiresAt } = parsed.data;

  const passwordHash = await argon2.hash(password);

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      accountType,
      expiresAt: accountType === 'TEMPORARY' ? new Date(expiresAt!) : null,
    }
  });
  return Response.json({ id: user.id, email: user.email });
}
