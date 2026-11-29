import { loadFrameImage } from "@/lib/dp/image"
import { DOWNLOAD_SIZE } from "@/lib/dp/config"
import type { FrameSpec } from "@/lib/dp/frames"
import { drawDp } from "@/lib/dp/renderer"
import type { FramePalette, PhotoTransform } from "@/lib/dp/types"

/** Render the full-size DP to a PNG blob. */
export async function renderDpBlob(
  frame: FrameSpec,
  photo: HTMLImageElement,
  palette: FramePalette,
  transform: PhotoTransform
): Promise<Blob | null> {
  const frameImage =
    frame.kind === "image" ? await loadFrameImage(frame.src) : null
  const canvas = document.createElement("canvas")
  canvas.width = DOWNLOAD_SIZE
  canvas.height = DOWNLOAD_SIZE
  const ctx = canvas.getContext("2d")
  if (!ctx) return null
  drawDp(ctx, DOWNLOAD_SIZE, frame, photo, palette, transform, frameImage)
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"))
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** Whether this browser can share image files (most phones can). */
export function canShareFiles(): boolean {
  if (typeof navigator === "undefined" || !navigator.canShare) return false
  try {
    const probe = new File([new Uint8Array([0])], "dp.png", {
      type: "image/png",
    })
    return navigator.canShare({ files: [probe] })
  } catch {
    return false
  }
}
