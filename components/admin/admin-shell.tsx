import Link from "next/link"
import { RiExternalLinkLine, RiLogoutBoxRLine } from "@remixicon/react"

import { logout } from "@/app/admin/actions/auth"
import { AdminNav } from "@/components/admin/admin-nav"
import { SiteLogo } from "@/components/site/logo"
import { Button } from "@/components/ui/button"
import type { Store } from "@/lib/storage"

export function AdminShell({
  storage,
  children,
}: {
  storage: Store["kind"]
  children: React.ReactNode
}) {
  return (
    <div className="min-h-svh">
      <header className="mx-auto max-w-5xl px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="flex items-center gap-3">
          <SiteLogo src={null} className="size-10 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg leading-tight font-bold">
              DP Blast admin
            </p>
            <p className="text-sm text-ink-soft">
              Departments, frames and captions
            </p>
          </div>
          <Link
            href="/"
            target="_blank"
            className="hidden items-center gap-1 font-display text-sm font-semibold text-ink-soft hover:text-ink sm:flex"
          >
            View site
            <RiExternalLinkLine className="size-4" />
          </Link>
          <form action={logout}>
            <Button type="submit" size="sm" variant="ghost">
              <RiLogoutBoxRLine />
              <span className="hidden sm:inline">Sign out</span>
            </Button>
          </form>
        </div>
        <div className="mt-4">
          <AdminNav />
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 pb-28 sm:px-6">
        <div className="-mt-0.5 border-t-2 border-ink pt-5">
          {storage === "none" && (
            <p className="mb-4 rounded-2xl border-2 border-ink bg-sun-soft px-4 py-3 text-sm">
              <strong>Saving is off.</strong> No database is connected, so
              changes cannot be stored. Add a <code>DATABASE_URL</code> to the
              environment and redeploy.
            </p>
          )}
          {storage === "file" && (
            <p className="mb-4 text-xs text-ink-faint">
              Local mode: changes are saved in the <code>.data</code> folder.
            </p>
          )}
          {children}
        </div>
      </main>
    </div>
  )
}
