"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { RiImageAddLine, RiUploadCloud2Line } from "@remixicon/react"

import { uploadFrame } from "@/app/admin/actions/frames"
import { AreaEditor } from "@/components/admin/frames/area-editor"
import { StatusNote } from "@/components/admin/status-note"
import { useAction } from "@/components/admin/use-action"
import { Button } from "@/components/ui/button"
import { Field, TextInput } from "@/components/ui/field"
import { Sticker } from "@/components/ui/sticker"
import { loadImageFile, prepareFrame } from "@/lib/admin/client-images"
import type { PhotoArea } from "@/lib/config/schema"
import { detectPhotoArea } from "@/lib/dp/detect-area"

type Picked = { file: File; image: HTMLImageElement }

const FALLBACK_AREA: PhotoArea = { x: 0.2, y: 0.2, w: 0.6, h: 0.6 }

export function FrameUploader({
  departments,
  attachTo,
}: {
  departments: { id: string; label: string }[]
  attachTo: string | null
}) {
  const router = useRouter()
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [picked, setPicked] = React.useState<Picked | null>(null)
  const [problem, setProblem] = React.useState<string | null>(null)
  const [name, setName] = React.useState("")
  const [area, setArea] = React.useState<PhotoArea>(FALLBACK_AREA)
  const [department, setDepartment] = React.useState(attachTo ?? "")
  const { pending, status, run } = useAction()

  async function choose(file: File | undefined) {
    if (!file) return
    setProblem(null)
    try {
      const image = await loadImageFile(file)
      const { naturalWidth: w, naturalHeight: h } = image
      if (Math.abs(w - h) / Math.max(w, h) > 0.02) {
        setProblem(`Frames must be square. This image is ${w} by ${h} pixels.`)
        return
      }
      const found = detectPhotoArea(image)
      if (!found) {
        setProblem(
          "This image has no see-through area, so the photo would be hidden. Export it as a PNG with a transparent window."
        )
      }
      setArea(found ?? FALLBACK_AREA)
      setName(
        file.name
          .replace(/\.[a-z0-9]+$/i, "")
          .replace(/[-_]+/g, " ")
          .slice(0, 60)
      )
      setPicked({ file, image })
    } catch (error) {
      setProblem(
        error instanceof Error ? error.message : "Could not open that file."
      )
    }
  }

  function upload() {
    if (!picked) return
    run(
      async () => {
        const blob = await prepareFrame(picked.file, picked.image)
        const form = new FormData()
        form.set(
          "file",
          blob,
          blob.type === "image/webp" ? "frame.webp" : "frame.png"
        )
        form.set("name", name)
        form.set("area", JSON.stringify(area))
        if (department) form.set("department", department)
        return uploadFrame(form)
      },
      {
        success: "Frame uploaded",
        onSuccess: () => {
          setPicked(null)
          if (attachTo && department === attachTo) {
            router.push(`/admin/departments/${attachTo}`)
          }
        },
      }
    )
  }

  return (
    <Sticker
      title="Upload a frame"
      hint="A square PNG (1080 by 1080 works well) with a see-through hole for the photo."
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/webp"
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => {
          choose(e.target.files?.[0])
          e.target.value = ""
        }}
      />
      {!picked ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full items-center gap-4 rounded-2xl border-2 border-dashed border-ink-faint bg-paper p-4 text-left hover:border-ink"
        >
          <span className="grid size-12 shrink-0 rotate-3 place-items-center rounded-2xl border-2 border-ink bg-sun">
            <RiImageAddLine className="size-6" />
          </span>
          <span>
            <span className="block font-display text-lg font-bold">
              Choose a frame image
            </span>
            <span className="block text-sm text-ink-soft">
              PNG or WebP, up to 4 MB. Bigger files are shrunk for you.
            </span>
          </span>
        </button>
      ) : (
        <div className="flex flex-col gap-4">
          <AreaEditor
            frameImage={picked.image}
            area={area}
            onChange={setArea}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Frame name">
              <TextInput
                value={name}
                maxLength={60}
                onChange={(e) => setName(e.target.value)}
              />
            </Field>
            <Field
              label="Add it to"
              hint="You can add it to more departments later"
            >
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="h-11 w-full rounded-2xl border-2 border-line bg-card px-3 text-base"
              >
                <option value="">No department yet</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="ink"
              onClick={upload}
              disabled={pending || !name.trim()}
            >
              <RiUploadCloud2Line />
              {pending ? "Uploading" : "Upload frame"}
            </Button>
            <Button
              variant="ghost"
              onClick={() => setPicked(null)}
              disabled={pending}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
      {problem && (
        <p className="mt-3 rounded-2xl bg-danger-soft px-4 py-2.5 text-sm font-semibold text-danger">
          {problem}
        </p>
      )}
      <StatusNote status={status} className="mt-3" />
    </Sticker>
  )
}
