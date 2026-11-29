import { SiteLogo } from "@/components/site/logo"
import type { Site } from "@/lib/config/schema"

export function SiteHeader({
  site,
  children,
}: {
  site: Site
  children?: React.ReactNode
}) {
  return (
    <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 pt-4 sm:px-6 sm:pt-6">
      <SiteLogo src={site.logo} className="size-11 shrink-0 sm:size-12" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-lg leading-tight font-bold sm:text-xl">
          {site.name}
        </p>
        {site.event && (
          <p className="truncate text-sm text-ink-soft">{site.event}</p>
        )}
      </div>
      {children}
    </header>
  )
}
