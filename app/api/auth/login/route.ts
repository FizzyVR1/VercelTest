import { NextRequest } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { LoginSchema } from '@/lib/validators';
import argon2 from 'argon2';
import { signSession, setSessionCookie } from '@/lib/auth';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = LoginSchema.safeParse(body);
  if (!parsed.success) return new Response('Bad Request', { status: 400 });
  const { email, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.active) return new Response('Invalid credentials', { status: 401 });

  if (user.accountType === 'TEMPORARY' && user.expiresAt && new Date() > user.expiresAt) {
    return new Response('Account expired', { status: 401 });
  }

  const ok = await argon2.verify(user.passwordHash, password);
  if (!ok) return new Response('Invalid credentials', { status: 401 });

  const token = signSession({ sub: user.id, email: user.email }, 60 * 60 * 8);
  setSessionCookie(token, 60 * 60 * 8);
  return Response.json({ ok: true });
}
