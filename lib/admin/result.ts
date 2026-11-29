import { ZodError } from "zod"

import { ConfigConflictError } from "@/lib/config/repository"
import { StorageNotConfiguredError } from "@/lib/storage"

export type ActionResult<T = void> =
  { ok: true; data?: T } | { ok: false; error: string }

/** A problem the admin can fix; its message is shown as is. */
export class UserError extends Error {}

function describe(error: unknown): string {
  if (error instanceof ZodError) {
    const issue = error.issues[0]
    const where = issue?.path.filter((p) => typeof p === "string").join(" ")
    return where
      ? `${where}: ${issue.message}`
      : (issue?.message ?? "Invalid input")
  }
  if (
    error instanceof UserError ||
    error instanceof StorageNotConfiguredError ||
    error instanceof ConfigConflictError
  ) {
    return error.message
  }
  if (error instanceof Error && error.message.startsWith("Your session")) {
    return error.message
  }
  console.error(error)
  return "Something went wrong while saving. Please try again."
}

/** Run an admin action and turn failures into a message for the form. */
export async function attempt<T>(
  fn: () => Promise<T>
): Promise<ActionResult<T>> {
  try {
    const data = await fn()
    return { ok: true, data }
  } catch (error) {
    return { ok: false, error: describe(error) }
  }
}
