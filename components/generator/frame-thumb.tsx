"use client"

import * as React from "react"

import { useImage } from "@/hooks/use-image"
import type { FrameSpec } from "@/lib/dp/frames"
import { drawDp } from "@/lib/dp/renderer"
import type { FramePalette, PhotoTransform } from "@/lib/dp/types"
import { cn } from "@/lib/utils"

const CENTERED: PhotoTransform = { rotation: 0, zoom: 1, x: 0, y: 0 }
const THUMB = 240

/** A small render of `frame`, with the student's photo when there is one. */
export function FrameThumb({
  frame,
  palette,
  photo,
  className,
}: {
  frame: FrameSpec
  palette: FramePalette
  photo: HTMLImageElement | null
  className?: string
}) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  const frameImage = useImage(frame.kind === "image" ? frame.src : null)

  React.useEffect(() => {
    const ctx = ref.current?.getContext("2d")
    if (!ctx) return
    drawDp(ctx, THUMB, frame, photo, palette, CENTERED, frameImage)
  }, [frame, palette, photo, frameImage])

  return (
    <canvas
      ref={ref}
      width={THUMB}
      height={THUMB}
      aria-hidden
      className={cn("aspect-square w-full bg-paper", className)}
    />
  )
}
