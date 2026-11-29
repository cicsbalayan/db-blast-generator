"use client"

import * as React from "react"
import { RiImageAddLine, RiRefreshLine } from "@remixicon/react"

import { Sticker } from "@/components/ui/sticker"
import { cn } from "@/lib/utils"

export function PhotoStep({
  step,
  photoUrl,
  photoName,
  onFile,
}: {
  step: number
  photoUrl: string | null
  photoName: string | null
  onFile: (file: File | undefined | null) => void
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)
  const open = () => inputRef.current?.click()

  return (
    <Sticker
      step={step}
      title="Add your photo"
      hint="A clear photo of your face works best."
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        onChange={(event) => {
          onFile(event.target.files?.[0])
          event.target.value = ""
        }}
      />
      <button
        type="button"
        onClick={open}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          onFile(event.dataTransfer.files?.[0])
        }}
        className={cn(
          "flex w-full items-center gap-4 rounded-2xl border-2 border-dashed border-ink-faint bg-paper p-4 text-left transition-colors hover:border-ink hover:bg-dept-soft",
          dragging && "border-ink bg-dept-soft"
        )}
      >
        {photoUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoUrl}
              alt="Your photo"
              className="size-16 shrink-0 -rotate-3 rounded-xl border-2 border-ink object-cover"
            />
            <span className="min-w-0">
              <span className="block truncate font-display font-bold">
                {photoName}
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-soft">
                <RiRefreshLine className="size-4" />
                Tap to pick a different photo
              </span>
            </span>
          </>
        ) : (
          <>
            <span className="grid size-14 shrink-0 rotate-3 place-items-center rounded-2xl border-2 border-ink dept-gradient text-dept-ink shadow-sticker">
              <RiImageAddLine className="size-7" />
            </span>
            <span>
              <span className="block font-display text-lg font-bold">
                Choose a photo
              </span>
              <span className="block text-sm text-ink-soft">
                Or drop one here. It stays on your device.
              </span>
            </span>
          </>
        )}
      </button>
    </Sticker>
  )
}
