import { FrameLibrary } from "@/components/admin/frames/frame-library"
import { FrameUploader } from "@/components/admin/frames/frame-uploader"
import { requireAdminPage } from "@/lib/admin/page-guard"
import { readConfig } from "@/lib/config/repository"

export default async function FramesPage({
  searchParams,
}: {
  searchParams: Promise<{ attach?: string }>
}) {
  await requireAdminPage()
  const [{ config }, { attach }] = await Promise.all([
    readConfig(),
    searchParams,
  ])
  const attachTo = config.departments.some((d) => d.id === attach)
    ? (attach ?? null)
    : null

  const usage: Record<string, string[]> = {}
  for (const d of config.departments) {
    for (const id of d.frameIds) (usage[id] ??= []).push(d.label)
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-extrabold">Frames</h1>
        <p className="mt-1 text-ink-soft">
          Upload frame images once, then pick which departments use them.
        </p>
      </div>
      <FrameUploader
        departments={config.departments.map((d) => ({
          id: d.id,
          label: d.label,
        }))}
        attachTo={attachTo}
      />
      <FrameLibrary frames={config.frames} usage={usage} />
    </div>
  )
}
