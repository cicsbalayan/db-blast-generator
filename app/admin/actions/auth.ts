"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"

import {
  adminConfigured,
  checkPassword,
  endSession,
  startSession,
} from "@/lib/auth/session"
import { clearFailures, lockedFor, recordFailure } from "@/lib/auth/throttle"

export type LoginState = { error: string | null }

export async function login(
  _prev: LoginState,
  formData: FormData
): Promise<LoginState> {
  if (!adminConfigured()) {
    return { error: "The admin password has not been set up yet." }
  }
  const h = await headers()
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  const wait = lockedFor(ip)
  if (wait > 0) {
    const minutes = Math.ceil(wait / 60000)
    return {
      error: `Too many wrong tries. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`,
    }
  }
  const password = String(formData.get("password") ?? "")
  if (!checkPassword(password)) {
    recordFailure(ip)
    return { error: "That password is not right." }
  }
  clearFailures(ip)
  await startSession()
  redirect("/admin")
}

export async function logout() {
  await endSession()
  redirect("/admin/login")
}
