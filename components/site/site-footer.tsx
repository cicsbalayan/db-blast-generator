import type { Site } from "@/lib/config/schema"

export function SiteFooter({ site }: { site: Site }) {
  return (
    <footer className="mx-auto max-w-6xl px-4 pt-6 pb-10 text-center text-sm text-ink-soft sm:px-6">
      <p>{site.footer || site.campus}</p>
      <p className="mt-1 text-xs text-ink-faint">
        Your photo never leaves your device. It is framed right in your browser.
      </p>
    </footer>
  )
}
