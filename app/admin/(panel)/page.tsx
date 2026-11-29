import { DepartmentList } from "@/components/admin/department-list"
import { requireAdminPage } from "@/lib/admin/page-guard"
import { readConfig } from "@/lib/config/repository"

export default async function DepartmentsPage() {
  await requireAdminPage()
  const { config } = await readConfig()
  return (
    <>
      <h1 className="text-3xl font-extrabold">Departments</h1>
      <p className="mt-1 text-ink-soft">
        Each department gets its own tab on the site, with its frames, programs
        and captions.
      </p>
      <DepartmentList
        departments={config.departments.map((d) => ({
          id: d.id,
          label: d.label,
          name: d.name,
          logo: d.logo,
          colors: d.colors,
          frames: d.frameIds.length,
          programs: d.programs.filter((p) => p.visible).length,
          visible: d.visible,
        }))}
      />
    </>
  )
}
