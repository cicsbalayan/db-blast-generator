import { cookies } from "next/headers"
import { connection } from "next/server"

import {
  adminPassword,
  createToken,
  safeEqual,
  SESSION_COOKIE,
  verifyToken,
} from "@/lib/auth/token"

/** One shared admin password (ADMIN_PASSWORD) and a signed session cookie. */

const SESSION_DAYS = 7

export function adminConfigured(): boolean {
  return adminPassword() !== null
}

export function checkPassword(input: string): boolean {
  const expected = adminPassword()
  return expected !== null && safeEqual(input, expected)
}

export async function isAdmin(): Promise<boolean> {
  // Session checks always happen per request, never in a prerender.
  await connection()
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  return verifyToken(token, Date.now())
}

/** Call at the top of every admin Server Action. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin()))
    throw new Error("Your session has ended. Sign in again.")
}

export async function startSession(): Promise<void> {
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000
  const token = createToken(expires)
  if (!token) throw new Error("ADMIN_PASSWORD is not set")
  ;(await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expires),
  })
}

export async function endSession(): Promise<void> {
  ;(await cookies()).delete(SESSION_COOKIE)
}
