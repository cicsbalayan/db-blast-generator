"use client"

import * as React from "react"
import { RiFocus3Line } from "@remixicon/react"

import { useSamplePhoto } from "@/components/admin/sample-photo"
import { Button } from "@/components/ui/button"
import type { PhotoArea } from "@/lib/config/schema"
import { detectPhotoArea } from "@/lib/dp/detect-area"
import { drawDp } from "@/lib/dp/renderer"

const SIZE = 600
const PALETTE = {
  gradient: ["#9ad0ff", "#4b8cf5", "#5c4fd6"] as const,
  glow: "rgba(75, 140, 245, 0.5)",
}
const CENTERED = { rotation: 0, zoom: 1, x: 0, y: 0 }

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v))
const round = (v: number) => Math.round(v * 1000) / 1000

function tidy(a: PhotoArea): PhotoArea {
  const w = clamp(a.w, 0.05, 1.5)
  const h = clamp(a.h, 0.05, 1.5)
  return {
    x: round(clamp(a.x, -0.25, 1 - 0.05)),
    y: round(clamp(a.y, -0.25, 1 - 0.05)),
    w: round(w),
    h: round(h),
  }
}

/**
 * Shows a sample student behind the frame. Drag the dashed box (or use the
 * sliders) to set where the photo sits; the corner dot resizes it.
 */
export function AreaEditor({
  frameImage,
  area,
  onChange,
}: {
  frameImage: HTMLImageElement | null
  area: PhotoArea
  onChange: (area: PhotoArea) => void
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const boxRef = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{
    mode: "move" | "resize"
    x: number
    y: number
    start: PhotoArea
  } | null>(null)
  const photo = useSamplePhoto()

  React.useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d")
    if (!ctx) return
    drawDp(
      ctx,
      SIZE,
      { kind: "image", id: "preview", name: "", src: "/preview.png", area },
      photo,
      PALETTE,
      CENTERED,
      frameImage
    )
  }, [area, photo, frameImage])

  function start(mode: "move" | "resize", e: React.PointerEvent) {
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { mode, x: e.clientX, y: e.clientY, start: area }
  }

  function move(e: React.PointerEvent) {
    const d = drag.current
    const box = boxRef.current?.getBoundingClientRect()
    if (!d || !box) return
    const dx = (e.clientX - d.x) / box.width
    const dy = (e.clientY - d.y) / box.height
    onChange(
      tidy(
        d.mode === "move"
          ? { ...d.start, x: d.start.x + dx, y: d.start.y + dy }
          : { ...d.start, w: d.start.w + dx, h: d.start.h + dy }
      )
    )
  }

  const end = () => {
    drag.current = null
  }

  const slider = (
    key: keyof PhotoArea,
    label: string,
    min: number,
    max: number
  ) => (
    <label className="grid grid-cols-[4.5rem_1fr_3rem] items-center gap-2 text-sm">
      <span className="font-semibold">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={0.5}
        value={Math.round(area[key] * 1000) / 10}
        onChange={(e) =>
          onChange(tidy({ ...area, [key]: Number(e.target.value) / 100 }))
        }
        className="accent-ink"
      />
      <span className="text-right text-xs text-ink-soft tabular-nums">
        {Math.round(area[key] * 100)}%
      </span>
    </label>
  )

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,22rem)_1fr] md:items-start">
      <div
        ref={boxRef}
        className="relative aspect-square w-full touch-none overflow-hidden rounded-xl border-2 border-ink select-none"
      >
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          className="size-full bg-paper"
        />
        <div
          role="presentation"
          onPointerDown={(e) => start("move", e)}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          className="absolute cursor-move rounded-md border-2 border-dashed border-sky bg-sky/10"
          style={{
            left: `${area.x * 100}%`,
            top: `${area.y * 100}%`,
            width: `${area.w * 100}%`,
            height: `${area.h * 100}%`,
          }}
        >
          <span
            onPointerDown={(e) => start("resize", e)}
            onPointerMove={move}
            onPointerUp={end}
            onPointerCancel={end}
            className="absolute -right-3 -bottom-3 size-6 cursor-nwse-resize rounded-full border-2 border-ink bg-sun"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <p className="text-sm text-ink-soft">
          Drag the dashed box over the see-through part of the frame. The photo
          fills that box and hides behind the frame&apos;s edges.
        </p>
        {slider("x", "Left", -25, 95)}
        {slider("y", "Top", -25, 95)}
        {slider("w", "Width", 5, 150)}
        {slider("h", "Height", 5, 150)}
        <Button
          size="sm"
          className="self-start"
          disabled={!frameImage}
          onClick={() => {
            const found = frameImage && detectPhotoArea(frameImage)
            if (found) onChange(tidy(found))
          }}
        >
          <RiFocus3Line />
          Find the see-through area
        </Button>
      </div>
    </div>
  )
}
