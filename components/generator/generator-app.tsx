"use client"

import * as React from "react"
import {
  RiCheckLine,
  RiDownload2Line,
  RiFileCopyLine,
  RiShareLine,
} from "@remixicon/react"

import { CaptionStep } from "@/components/generator/caption-step"
import { copyCaption } from "@/components/generator/copy-caption"
import {
  DepartmentPicker,
  DeptBadge,
} from "@/components/generator/department-picker"
import { DetailsStep } from "@/components/generator/details-step"
import {
  canShareFiles,
  downloadBlob,
  renderDpBlob,
} from "@/components/generator/export-dp"
import { FrameStep } from "@/components/generator/frame-step"
import { PhotoStep } from "@/components/generator/photo-step"
import { PolaroidPreview } from "@/components/generator/polaroid-preview"
import { useDepartmentParam } from "@/components/generator/use-department-param"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { Button } from "@/components/ui/button"
import { useImage } from "@/hooks/use-image"
import { usePhotoTransform } from "@/hooks/use-photo-transform"
import { usePhotoUpload } from "@/hooks/use-photo-upload"
import { buildCaption, programsForYear } from "@/lib/caption"
import { deptStyle, framePalette } from "@/lib/color"
import { YEAR_LABELS, type AppConfig, type Year } from "@/lib/config/schema"
import { PREVIEW_SIZE } from "@/lib/dp/config"
import { framesFor } from "@/lib/dp/frames"
import { drawDp } from "@/lib/dp/renderer"

const noSubscribe = () => () => {}

export function GeneratorApp({ config }: { config: AppConfig }) {
  const { site } = config
  const departments = React.useMemo(
    () => config.departments.filter((d) => d.visible),
    [config]
  )
  const [deptId, setDeptId] = useDepartmentParam(departments)
  const dept = departments.find((d) => d.id === deptId) ?? departments[0]

  const [frameChoice, setFrameChoice] = React.useState<string | null>(null)
  const [name, setName] = React.useState("")
  const [year, setYear] = React.useState<Year>("1")
  const [programChoice, setProgramChoice] = React.useState<string | null>(null)
  const [copied, setCopied] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const canShare = React.useSyncExternalStore(
    noSubscribe,
    canShareFiles,
    () => false
  )

  const photo = usePhotoUpload()
  const transform = usePhotoTransform(PREVIEW_SIZE)

  const frames = React.useMemo(
    () => (dept ? framesFor(config, dept.frameIds) : []),
    [config, dept]
  )
  const frame = frames.find((f) => f.id === frameChoice) ?? frames[0]
  const frameImage = useImage(frame?.kind === "image" ? frame.src : null)
  const palette = React.useMemo(
    () => framePalette(dept?.colors ?? ["#78b9ff", "#4f7cf0", "#b9a2ff"]),
    [dept]
  )

  // Only what the department asks for counts; the rest stays out of captions.
  const ask = dept?.ask ?? { name: false, year: false, program: false }
  const levels = dept?.yearLevels ?? []
  const activeYear = ask.year
    ? levels.includes(year)
      ? year
      : levels[0]
    : null
  const programs =
    dept && ask.program ? programsForYear(dept, activeYear ?? null) : []
  const program =
    programs.find((p) => p.abbr === programChoice) ?? programs[0] ?? undefined
  const askedName = ask.name ? name : null

  const caption = React.useMemo(
    () =>
      dept
        ? buildCaption({
            site,
            department: dept,
            name: askedName,
            year: activeYear ?? null,
            program,
          })
        : null,
    [site, dept, askedName, activeYear, program]
  )

  React.useEffect(() => {
    const ctx = transform.previewRef.current?.getContext("2d")
    if (!ctx || !frame) return
    drawDp(
      ctx,
      PREVIEW_SIZE,
      frame,
      photo.image,
      palette,
      transform.transform,
      frameImage
    )
  }, [
    frame,
    photo.image,
    palette,
    transform.transform,
    transform.previewRef,
    frameImage,
  ])

  if (!dept || !frame || !caption) {
    return (
      <>
        <SiteHeader site={site} />
        <main className="mx-auto max-w-xl px-4 py-24 text-center">
          <h1 className="text-3xl font-bold">Nothing to make just yet</h1>
          <p className="mt-2 text-ink-soft">
            Frames and captions will show up here once they are ready. Check
            back soon.
          </p>
        </main>
      </>
    )
  }

  const polaroidTitle = ask.name ? name.trim() || "Your name here" : dept.name
  const subline = [
    activeYear && `${YEAR_LABELS[activeYear]} Year`,
    program?.abbr,
    ask.name && dept.label,
  ]
    .filter(Boolean)
    .join(", ")
  const askAnything = ask.name || ask.year || ask.program

  async function exportBlob() {
    if (!photo.image || !frame) return null
    setBusy(true)
    try {
      return await renderDpBlob(
        frame,
        photo.image,
        palette,
        transform.transform
      )
    } finally {
      setBusy(false)
    }
  }

  async function handleDownload() {
    const blob = await exportBlob()
    if (blob) downloadBlob(blob, `dp-${dept.id}-${frame.id}.png`)
  }

  async function handleShare() {
    const blob = await exportBlob()
    if (!blob) return
    const file = new File([blob], `dp-${dept.id}.png`, { type: "image/png" })
    try {
      await navigator.share({ files: [file], title: dept.title })
    } catch {
      // The student closed the share sheet.
    }
  }

  async function handleCopy() {
    if (caption && (await copyCaption(caption))) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
  }

  function changeDepartment(id: string) {
    setDeptId(id)
    setFrameChoice(null)
    setProgramChoice(null)
  }

  return (
    <div style={deptStyle(dept.colors)} className="min-h-svh">
      <SiteHeader site={site} />

      <main className="mx-auto max-w-6xl px-4 pb-32 sm:px-6 lg:pb-12">
        <section className="pt-6 pb-5 sm:pt-8">
          <DepartmentPicker
            departments={departments}
            activeId={dept.id}
            onChange={changeDepartment}
          />
          <div className="mt-3 flex items-start gap-3 sm:gap-4">
            <DeptBadge
              dept={dept}
              className="mt-1 size-12 shrink-0 rotate-3 text-xs sm:size-14"
            />
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold text-dept-deep">
                {dept.name}
              </p>
              <h1 className="text-3xl leading-[1.1] font-extrabold sm:text-5xl">
                {dept.title}
              </h1>
              {dept.description && (
                <p className="mt-2 max-w-2xl text-ink-soft sm:text-lg">
                  {dept.description}
                </p>
              )}
            </div>
          </div>
        </section>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-8">
          <div className="lg:col-start-1">
            <PhotoStep
              step={1}
              photoUrl={photo.url}
              photoName={photo.name}
              onFile={(file) => {
                photo.handleFile(file)
                transform.reset()
              }}
            />
          </div>

          <div className="lg:col-start-2 lg:row-span-4 lg:row-start-1">
            <div className="py-3 lg:sticky lg:top-6">
              <PolaroidPreview
                canvasRef={transform.previewRef}
                photoKey={photo.url ?? "empty"}
                hasPhoto={!!photo.image}
                title={polaroidTitle}
                subline={subline}
                zoom={transform.zoom}
                hasAdjustments={transform.hasAdjustments}
                handlers={transform.handlers}
                busy={busy}
                canShare={canShare}
                onRotate={transform.rotate}
                onZoomBy={transform.zoomBy}
                onReset={transform.reset}
                onDownload={handleDownload}
                onShare={handleShare}
              />
            </div>
          </div>

          <div className="lg:col-start-1">
            <FrameStep
              step={2}
              frames={frames}
              palette={palette}
              photo={photo.image}
              selectedId={frame.id}
              onSelect={setFrameChoice}
            />
          </div>
          {askAnything && (
            <div className="lg:col-start-1">
              <DetailsStep
                step={3}
                ask={ask}
                name={name}
                year={activeYear ?? "1"}
                yearLevels={levels}
                programs={programs}
                programAbbr={program?.abbr}
                onNameChange={setName}
                onYearChange={setYear}
                onProgramChange={setProgramChoice}
              />
            </div>
          )}
          <div className="lg:col-start-1">
            <CaptionStep
              step={askAnything ? 4 : 3}
              caption={caption}
              copied={copied}
              onCopy={handleCopy}
            />
          </div>
        </div>
      </main>

      <SiteFooter site={site} />

      <div className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-ink bg-card/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl gap-2">
          <Button
            variant="dept"
            className="flex-1"
            onClick={handleDownload}
            disabled={!photo.image || busy}
          >
            <RiDownload2Line />
            Download DP
          </Button>
          {canShare && (
            <Button
              size="icon"
              onClick={handleShare}
              disabled={!photo.image || busy}
              aria-label="Share DP"
            >
              <RiShareLine />
            </Button>
          )}
          <Button
            variant={copied ? "ink" : "paper"}
            onClick={handleCopy}
            aria-label="Copy caption"
          >
            {copied ? <RiCheckLine /> : <RiFileCopyLine />}
            {copied ? "Copied" : "Caption"}
          </Button>
        </div>
      </div>
    </div>
  )
}
