"use client"

import Link from "next/link"
import {
  RiAddLine,
  RiArrowLeftLine,
  RiArrowRightLine,
  RiCloseLine,
  RiUploadCloud2Line,
} from "@remixicon/react"

import { useSamplePhoto } from "@/components/admin/sample-photo"
import { FrameThumb } from "@/components/generator/frame-thumb"
import { Button, buttonVariants } from "@/components/ui/button"
import { Sticker } from "@/components/ui/sticker"
import type { FrameSpec } from "@/lib/dp/frames"
import type { FramePalette } from "@/lib/dp/types"
import { cn } from "@/lib/utils"

export function FramesSection({
  deptId,
  frameIds,
  library,
  palette,
  onChange,
}: {
  deptId: string
  frameIds: string[]
  library: FrameSpec[]
  palette: FramePalette
  onChange: (frameIds: string[]) => void
}) {
  const photo = useSamplePhoto()
  const byId = new Map(library.map((f) => [f.id, f]))
  const chosen = frameIds.map((id) => byId.get(id)).filter((f) => !!f)
  const others = library.filter((f) => !frameIds.includes(f.id))

  const move = (i: number, by: number) => {
    const next = [...frameIds]
    const j = i + by
    if (j < 0 || j >= next.length) return
    ;[next[i], next[j]] = [next[j], next[i]]
    onChange(next)
  }

  return (
    <Sticker
      title="Frames"
      hint="Students choose from these, in this order. The first is picked by default."
      action={
        <Link
          href={`/admin/frames?attach=${deptId}`}
          className={cn(
            buttonVariants({ size: "sm" }),
            "hidden sm:inline-flex"
          )}
        >
          <RiUploadCloud2Line />
          Upload new
        </Link>
      }
    >
      {chosen.length === 0 ? (
        <p className="rounded-2xl bg-sun-soft px-4 py-3 text-sm">
          No frames picked, so students get the Rounded card frame.
        </p>
      ) : (
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {chosen.map((frame, i) => (
            <li
              key={frame.id}
              className="rounded-2xl border-2 border-ink bg-card p-1.5"
            >
              <FrameThumb
                frame={frame}
                palette={palette}
                photo={photo}
                className="rounded-xl"
              />
              <p className="mt-1 truncate px-1 font-display text-sm font-semibold">
                {i + 1}. {frame.name}
              </p>
              <div className="mt-1 flex items-center justify-between">
                <span className="flex">
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    aria-label="Move earlier"
                    disabled={i === 0}
                    onClick={() => move(i, -1)}
                  >
                    <RiArrowLeftLine />
                  </Button>
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    aria-label="Move later"
                    disabled={i === chosen.length - 1}
                    onClick={() => move(i, 1)}
                  >
                    <RiArrowRightLine />
                  </Button>
                </span>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label={`Remove ${frame.name}`}
                  onClick={() =>
                    onChange(frameIds.filter((id) => id !== frame.id))
                  }
                >
                  <RiCloseLine />
                </Button>
              </div>
            </li>
          ))}
        </ol>
      )}

      {others.length > 0 && (
        <>
          <h3 className="mt-5 mb-2 font-display text-base font-bold">
            Add from the library
          </h3>
          <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
            {others.map((frame) => (
              <li key={frame.id}>
                <button
                  type="button"
                  onClick={() => onChange([...frameIds, frame.id])}
                  className="group w-full rounded-2xl border-2 border-dashed border-line bg-card p-1 text-left hover:border-ink"
                >
                  <FrameThumb
                    frame={frame}
                    palette={palette}
                    photo={photo}
                    className="rounded-xl opacity-80 group-hover:opacity-100"
                  />
                  <span className="mt-1 flex items-center gap-1 px-0.5 text-xs font-semibold">
                    <RiAddLine className="size-3.5 shrink-0" />
                    <span className="truncate">{frame.name}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <Link
        href={`/admin/frames?attach=${deptId}`}
        className={cn(buttonVariants({ size: "sm" }), "mt-4 sm:hidden")}
      >
        <RiUploadCloud2Line />
        Upload a new frame
      </Link>
    </Sticker>
  )
}
