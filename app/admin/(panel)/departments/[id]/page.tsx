import { notFound } from "next/navigation"

import { DepartmentEditor } from "@/components/admin/department-editor/editor"
import { requireAdminPage } from "@/lib/admin/page-guard"
import { readConfig } from "@/lib/config/repository"
import { allFrames } from "@/lib/dp/frames"

export default async function DepartmentPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  await requireAdminPage()
  const { id } = await params
  const { config } = await readConfig()
  const dept = config.departments.find((d) => d.id === id)
  if (!dept) notFound()
  return (
    <DepartmentEditor
      key={dept.id}
      initial={dept}
      site={config.site}
      library={allFrames(config)}
    />
  )
}
