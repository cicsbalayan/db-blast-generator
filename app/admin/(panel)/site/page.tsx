import { SiteForm } from "@/components/admin/site-form"
import { requireAdminPage } from "@/lib/admin/page-guard"
import { readConfig } from "@/lib/config/repository"

export default async function SitePage() {
  await requireAdminPage()
  const { config } = await readConfig()
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-extrabold">Site settings</h1>
        <p className="mt-1 text-ink-soft">
          The name, event and campus shown across the site and in captions.
        </p>
      </div>
      <SiteForm initial={config.site} />
    </div>
  )
}
