import { redirect } from "next/navigation"

import { isAdmin } from "@/lib/auth/session"

/** For admin pages: send signed-out visitors to the sign-in page. */
export async function requireAdminPage(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login")
}
