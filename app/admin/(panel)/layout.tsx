import { Suspense } from "react"
import type { Metadata } from "next"

import { AdminShell } from "@/components/admin/admin-shell"
import { requireAdminPage } from "@/lib/admin/page-guard"
import { getStore } from "@/lib/storage"

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
}

async function Gate({ children }: { children: React.ReactNode }) {
  await requireAdminPage()
  return <AdminShell storage={getStore().kind}>{children}</AdminShell>
}

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl animate-pulse px-4 pt-6 sm:px-6">
          <div className="h-12 w-60 rounded-2xl bg-card" />
          <div className="mt-6 h-64 rounded-3xl bg-card" />
        </div>
      }
    >
      <Gate>{children}</Gate>
    </Suspense>
  )
}
