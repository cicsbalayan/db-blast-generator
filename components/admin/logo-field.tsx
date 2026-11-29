"use client"

import * as React from "react"
import { RiImageAddLine } from "@remixicon/react"

import type { ActionResult } from "@/lib/admin/result"
import { prepareLogo } from "@/lib/admin/client-images"
import { StatusNote } from "@/components/admin/status-note"
import { useAction } from "@/components/admin/use-action"
import { Button } from "@/components/ui/button"

/** Upload or remove a logo; the image is square-cropped in the browser first. */
export function LogoField({
  preview,
  hasLogo,
  onUpload,
  onRemove,
  onChanged,
}: {
  preview: React.ReactNode
  hasLogo: boolean
  onUpload: (form: FormData) => Promise<ActionResult<{ logo: string | null }>>
  onRemove: () => Promise<ActionResult<{ logo: string | null }>>
  onChanged: (logo: string | null) => void
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const { pending, status, run } = useAction()

  async function upload(file: File | undefined) {
    if (!file) return
    run(
      async () => {
        const form = new FormData()
        form.set("file", await prepareLogo(file), "logo.png")
        return onUpload(form)
      },
      { success: "Logo updated", onSuccess: (d) => onChanged(d?.logo ?? null) }
    )
  }

  return (
    <div>
      <span className="font-display text-sm font-semibold">Logo</span>
      <div className="mt-1.5 flex flex-wrap items-center gap-3">
        {preview}
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="sr-only"
          tabIndex={-1}
          onChange={(e) => {
            upload(e.target.files?.[0])
            e.target.value = ""
          }}
        />
        <Button
          size="sm"
          disabled={pending}
          onClick={() => inputRef.current?.click()}
        >
          <RiImageAddLine />
          {hasLogo ? "Replace logo" : "Upload logo"}
        </Button>
        {hasLogo && (
          <Button
            size="sm"
            variant="ghost"
            disabled={pending}
            onClick={() =>
              run(onRemove, {
                success: "Logo removed",
                onSuccess: () => onChanged(null),
              })
            }
          >
            Remove
          </Button>
        )}
      </div>
      <StatusNote status={status} className="mt-1.5" />
    </div>
  )
}
