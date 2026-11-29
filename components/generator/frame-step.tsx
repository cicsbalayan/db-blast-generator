"use client"

import { RiCheckLine } from "@remixicon/react"

import { FrameThumb } from "@/components/generator/frame-thumb"
import { Sticker } from "@/components/ui/sticker"
import type { FrameSpec } from "@/lib/dp/frames"
import type { FramePalette } from "@/lib/dp/types"
import { cn } from "@/lib/utils"

export function FrameStep({
  step,
  frames,
  palette,
  photo,
  selectedId,
  onSelect,
}: {
  step: number
  frames: readonly FrameSpec[]
  palette: FramePalette
  photo: HTMLImageElement | null
  selectedId: string
  onSelect: (id: string) => void
}) {
  return (
    <Sticker
      step={step}
      title="Pick a frame"
      hint={frames.length > 1 ? "Your photo is shown in each one." : undefined}
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
        {frames.map((frame, i) => {
          const selected = frame.id === selectedId
          return (
            <button
              key={frame.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(frame.id)}
              className={cn(
                "group relative rounded-2xl border-2 bg-card p-1.5 text-left transition-[transform,box-shadow,border-color]",
                i % 2 === 0 ? "hover:-rotate-1" : "hover:rotate-1",
                selected
                  ? "border-ink shadow-lift"
                  : "border-line hover:border-ink-faint"
              )}
            >
              <FrameThumb
                frame={frame}
                palette={palette}
                photo={photo}
                className="rounded-xl"
              />
              <span className="mt-1.5 flex items-center gap-1 px-1 pb-0.5 font-display text-sm leading-tight font-semibold">
                {frame.name}
              </span>
              {selected && (
                <span className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full border-2 border-ink bg-mint">
                  <RiCheckLine className="size-4" />
                  <span className="sr-only">Selected</span>
                </span>
              )}
            </button>
          )
        })}
      </div>
    </Sticker>
  )
}
