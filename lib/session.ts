"use server";

import { cookies } from "next/headers";

const SESSION_COOKIE = "session";

export type Session = { user: { id: string } | null };

/**
 * Reads the current session from cookies.
 */
export async function readSession(): Promise<Session | null> {
  const cookieStore = cookies();
  const session = cookieStore.get(SESSION_COOKIE);
  return session ? { user: { id: session.value } } : null;
}

/**
 * Clears the session cookie (logs user out).
 */
export async function clearSessionCookie() {
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE, "", { maxAge: -1, path: "/" });
}

/**
 * Sets a session cookie (logs user in).
 */
export async function setSessionCookie(userId: string) {
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE, userId, {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });
}
