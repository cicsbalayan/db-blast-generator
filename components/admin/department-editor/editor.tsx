"use client"

import * as React from "react"
import Link from "next/link"
import {
  RiArrowLeftLine,
  RiCheckLine,
  RiFileCopyLine,
  RiSave3Line,
} from "@remixicon/react"

import { saveDepartment } from "@/app/admin/actions/departments"
import { BasicsSection } from "@/components/admin/department-editor/basics-section"
import { CaptionSection } from "@/components/admin/department-editor/caption-section"
import { FramesSection } from "@/components/admin/department-editor/frames-section"
import { ProgramsSection } from "@/components/admin/department-editor/programs-section"
import { QuestionsSection } from "@/components/admin/department-editor/questions-section"
import { StatusNote } from "@/components/admin/status-note"
import { useAction } from "@/components/admin/use-action"
import { DeptBadge } from "@/components/generator/department-picker"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { deptStyle, framePalette } from "@/lib/color"
import type { Department, Site } from "@/lib/config/schema"
import type { FrameSpec } from "@/lib/dp/frames"

export function DepartmentEditor({
  initial,
  site,
  library,
}: {
  initial: Department
  site: Site
  library: FrameSpec[]
}) {
  const [dept, setDept] = React.useState(initial)
  const [saved, setSaved] = React.useState(initial)
  const [linkCopied, setLinkCopied] = React.useState(false)
  // Bumped on undo so inputs with their own text state start over.
  const [revision, setRevision] = React.useState(0)
  const { pending, status, run, clear } = useAction()
  const dirty = JSON.stringify(dept) !== JSON.stringify(saved)

  React.useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [dirty])

  const update = (patch: Partial<Department>) => {
    clear()
    setDept((d) => ({ ...d, ...patch }))
  }
  const palette = React.useMemo(() => framePalette(dept.colors), [dept.colors])

  const save = () =>
    run(() => saveDepartment(dept), {
      success: "Saved. The site now shows these changes.",
      onSuccess: () => setSaved(dept),
    })

  async function copyLink() {
    await navigator.clipboard.writeText(
      `${window.location.origin}/?d=${dept.id}`
    )
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2000)
  }

  return (
    <div style={deptStyle(dept.colors)} className="flex flex-col gap-5">
      <div>
        <Link
          href="/admin"
          className="inline-flex items-center gap-1 font-display text-sm font-semibold text-ink-soft hover:text-ink"
        >
          <RiArrowLeftLine className="size-4" />
          All departments
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <DeptBadge dept={dept} className="size-14 rotate-3 text-xs" />
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl leading-tight font-extrabold">
              {dept.label || "Untitled"}
            </h1>
            <p className="truncate text-ink-soft">{dept.name}</p>
          </div>
          <Button size="sm" onClick={copyLink} disabled={!dept.visible}>
            {linkCopied ? <RiCheckLine /> : <RiFileCopyLine />}
            {linkCopied ? "Link copied" : "Copy student link"}
          </Button>
        </div>
        <Switch
          className="mt-4 rounded-2xl border-2 border-ink bg-card p-3 shadow-sticker"
          checked={dept.visible}
          onChange={(visible) => update({ visible })}
          label="Show on the site"
          hint={
            dept.visible
              ? "Students can pick this department."
              : "Hidden: it keeps its frames, programs and captions, but students can't see it."
          }
        />
      </div>

      <BasicsSection
        dept={dept}
        update={update}
        onLogo={(logo) => {
          setDept((d) => ({ ...d, logo }))
          setSaved((s) => ({ ...s, logo }))
        }}
      />
      <QuestionsSection dept={dept} update={update} />
      <ProgramsSection
        programs={dept.programs}
        asked={dept.ask.program}
        onChange={(programs) => update({ programs })}
      />
      <FramesSection
        deptId={dept.id}
        frameIds={dept.frameIds}
        library={library}
        palette={palette}
        onChange={(frameIds) => update({ frameIds })}
      />
      <CaptionSection key={revision} dept={dept} site={site} update={update} />

      <div className="sticky bottom-0 z-10 -mx-4 border-t-2 border-ink bg-card/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:mx-0 sm:rounded-t-2xl sm:border-x-2">
        <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-2">
          <div className="min-w-0 basis-full sm:flex-1 sm:basis-0">
            {status.kind === "idle" ? (
              <p className="text-sm text-ink-soft">
                {dirty ? "You have unsaved changes." : "Everything is saved."}
              </p>
            ) : (
              <StatusNote status={status} />
            )}
          </div>
          {dirty && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setDept(saved)
                setRevision((r) => r + 1)
              }}
            >
              Undo changes
            </Button>
          )}
          <Button variant="dept" onClick={save} disabled={!dirty || pending}>
            <RiSave3Line />
            {pending ? "Saving" : "Save changes"}
          </Button>
        </div>
      </div>
    </div>
  )
}
