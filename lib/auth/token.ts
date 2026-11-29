import { createHash, createHmac, timingSafeEqual } from "node:crypto"

/**
 * Admin session tokens: "v1.<expiry ms>.<HMAC>". The key comes from
 * SESSION_SECRET, or else from ADMIN_PASSWORD, so changing the password
 * signs everyone out. Shared by proxy.ts and the session helpers.
 */

export const SESSION_COOKIE = "dpb_admin"

export function adminPassword(): string | null {
  const value = process.env.ADMIN_PASSWORD
  return value && value.length >= 8 ? value : null
}

function signingKey(): Buffer | null {
  const secret = process.env.SESSION_SECRET || adminPassword()
  if (!secret) return null
  return createHash("sha256").update(`dp-blast-session:${secret}`).digest()
}

function hmac(payload: string, key: Buffer): string {
  return createHmac("sha256", key).update(payload).digest("base64url")
}

export function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest()
  const hb = createHash("sha256").update(b).digest()
  return timingSafeEqual(ha, hb)
}

export function createToken(expires: number): string | null {
  const key = signingKey()
  if (!key) return null
  const payload = `v1.${expires}`
  return `${payload}.${hmac(payload, key)}`
}

export function verifyToken(token: string | undefined, now: number): boolean {
  const key = signingKey()
  if (!token || !key) return false
  const [version, expires, signature] = token.split(".")
  if (version !== "v1" || !expires || !signature) return false
  if (!/^\d+$/.test(expires) || Number(expires) < now) return false
  return safeEqual(signature, hmac(`v1.${expires}`, key))
}
