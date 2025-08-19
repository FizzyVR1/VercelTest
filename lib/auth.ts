import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const COOKIE_NAME = 'session';

export type Session = {
  sub: string;
  email: string;
  iat: number;
  exp: number;
};

export function signSession(payload: Omit<Session, 'iat' | 'exp'>, maxAgeSec: number) {
  const token = jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: maxAgeSec });
  return token;
}

export function setSessionCookie(token: string, maxAgeSec: number) {
  cookies().set({
    name: COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: maxAgeSec,
  });
}

export function clearSessionCookie() {
  cookies().set({ name: COOKIE_NAME, value: '', maxAge: 0, path: '/' });
}

export function readSession(): Session | null {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    return jwt.verify(token, process.env.JWT_SECRET!) as Session;
  } catch {
    return null;
  }
}

export function requireAuth(): Session {
  const s = readSession();
  if (!s) throw new Response('Unauthorized', { status: 401 });
  return s;
}

export function isAdmin(email: string) {
  const list = (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map(s => s.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(email.toLowerCase());
}
