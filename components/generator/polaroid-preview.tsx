"use client"

import {
  RiClockwise2Line,
  RiDownload2Line,
  RiRestartLine,
  RiShareLine,
  RiZoomInLine,
  RiZoomOutLine,
} from "@remixicon/react"

import { Button } from "@/components/ui/button"
import type { PointerHandlers } from "@/hooks/use-photo-transform"
import { DOWNLOAD_SIZE, PREVIEW_SIZE } from "@/lib/dp/config"

export function PolaroidPreview({
  canvasRef,
  photoKey,
  hasPhoto,
  name,
  subline,
  zoom,
  hasAdjustments,
  handlers,
  busy,
  canShare,
  onRotate,
  onZoomBy,
  onReset,
  onDownload,
  onShare,
}: {
  canvasRef: React.RefObject<HTMLCanvasElement | null>
  photoKey: string
  hasPhoto: boolean
  name: string
  subline: string
  zoom: number
  hasAdjustments: boolean
  handlers: PointerHandlers
  busy: boolean
  canShare: boolean
  onRotate: () => void
  onZoomBy: (delta: number) => void
  onReset: () => void
  onDownload: () => void
  onShare: () => void
}) {
  return (
    <div className="flex flex-col items-center gap-4">
      <figure
        key={photoKey}
        className="relative w-full max-w-[26rem] animate-drop-in [--tilt:-1.2deg]"
      >
        <span
          aria-hidden
          className="absolute -top-3.5 left-1/2 z-10 h-8 w-32 -translate-x-1/2 -rotate-3 washi"
        />
        <div className="rounded-md border-2 border-ink bg-card p-3 pb-4 shadow-lift sm:p-3.5">
          <canvas
            ref={canvasRef}
            width={PREVIEW_SIZE}
            height={PREVIEW_SIZE}
            onPointerDown={handlers.onPointerDown}
            onPointerMove={handlers.onPointerMove}
            onPointerUp={handlers.onPointerUp}
            onPointerCancel={handlers.onPointerCancel}
            onLostPointerCapture={handlers.onPointerCancel}
            className="aspect-square w-full cursor-grab touch-none rounded-sm bg-paper select-none active:cursor-grabbing"
            aria-label="Your DP preview. Drag to move your photo, pinch to zoom."
          />
          <figcaption className="mt-3 text-center">
            <span className="block truncate font-display text-xl leading-tight font-bold">
              {name || "Your name here"}
            </span>
            <span className="block truncate text-sm text-ink-soft">
              {subline}
            </span>
          </figcaption>
        </div>
      </figure>

      <p className="text-center text-sm text-ink-soft">
        {hasPhoto
          ? "Drag the photo to move it. Pinch or use the buttons to zoom."
          : "Add a photo to see your DP here."}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          size="icon"
          aria-label="Rotate photo"
          onClick={onRotate}
          disabled={!hasPhoto}
        >
          <RiClockwise2Line />
        </Button>
        <div className="flex items-center gap-1 rounded-full border-2 border-ink bg-card p-0.5 shadow-sticker">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Zoom out"
            onClick={() => onZoomBy(-0.1)}
            disabled={!hasPhoto}
          >
            <RiZoomOutLine />
          </Button>
          <span className="w-12 text-center font-display text-sm font-semibold tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Zoom in"
            onClick={() => onZoomBy(0.1)}
            disabled={!hasPhoto}
          >
            <RiZoomInLine />
          </Button>
        </div>
        <Button
          size="icon"
          aria-label="Reset photo position"
          onClick={onReset}
          disabled={!hasAdjustments}
        >
          <RiRestartLine />
        </Button>
      </div>

      <div className="hidden w-full max-w-[26rem] gap-2 lg:flex">
        <Button
          variant="dept"
          size="lg"
          className="flex-1"
          onClick={onDownload}
          disabled={!hasPhoto || busy}
        >
          <RiDownload2Line />
          Download DP
        </Button>
        {canShare && (
          <Button
            size="lg"
            onClick={onShare}
            disabled={!hasPhoto || busy}
            aria-label="Share DP"
          >
            <RiShareLine />
          </Button>
        )}
      </div>
      <p className="hidden text-xs text-ink-faint lg:block">
        Square PNG, {DOWNLOAD_SIZE} by {DOWNLOAD_SIZE} pixels
      </p>
    </div>
  )
}
