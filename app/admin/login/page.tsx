import type { Metadata } from "next"

import { LoginForm } from "@/components/admin/login-form"
import { SiteLogo } from "@/components/site/logo"
import { adminConfigured } from "@/lib/auth/session"

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
}

export default function LoginPage() {
  return (
    <main className="grid min-h-svh place-items-center px-4 py-10">
      <div className="w-full max-w-sm sticker p-6 sm:p-7">
        <SiteLogo src={null} className="mx-auto size-14 -rotate-3" />
        <h1 className="mt-3 text-center text-2xl font-bold">DP Blast admin</h1>
        <p className="mt-1 mb-5 text-center text-sm text-ink-soft">
          Manage departments, frames and captions.
        </p>
        {adminConfigured() ? (
          <LoginForm />
        ) : (
          <p className="rounded-2xl bg-sun-soft px-4 py-3 text-sm">
            Set an <code>ADMIN_PASSWORD</code> (at least 8 characters) in the
            environment, then reload this page.
          </p>
        )}
      </div>
    </main>
  )
}
