"use client"

/** Browser-side helpers for admin uploads and previews. */

export const FRAME_LIMIT = 4 * 1024 * 1024

export function loadImageFile(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error("That file could not be opened as an image."))
    }
    image.src = url
  })
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality?: number) {
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Encoding failed"))),
      type,
      quality
    )
  )
}

/** Square-crop and shrink a logo to 512px so uploads stay small. */
export async function prepareLogo(file: File): Promise<Blob> {
  const image = await loadImageFile(file)
  const side = Math.min(image.naturalWidth, image.naturalHeight)
  const out = Math.min(512, side)
  const canvas = document.createElement("canvas")
  canvas.width = out
  canvas.height = out
  canvas
    .getContext("2d")!
    .drawImage(
      image,
      (image.naturalWidth - side) / 2,
      (image.naturalHeight - side) / 2,
      side,
      side,
      0,
      0,
      out,
      out
    )
  return toBlob(canvas, "image/png")
}

/**
 * Keep a frame as uploaded when it fits; otherwise resize it to 1080px and
 * re-encode as WebP (which keeps transparency) until it is under the limit.
 */
export async function prepareFrame(
  file: File,
  image: HTMLImageElement
): Promise<Blob> {
  if (
    file.size <= FRAME_LIMIT &&
    (file.type === "image/png" || file.type === "image/webp")
  ) {
    return file
  }
  const canvas = document.createElement("canvas")
  canvas.width = 1080
  canvas.height = 1080
  canvas.getContext("2d")!.drawImage(image, 0, 0, 1080, 1080)
  for (const quality of [0.95, 0.88, 0.8]) {
    const blob = await toBlob(canvas, "image/webp", quality)
    if (blob.size <= FRAME_LIMIT) return blob
  }
  throw new Error("This frame is too detailed to fit under 4 MB.")
}

let avatar: Promise<HTMLImageElement> | null = null

/** A cartoon student used to preview frames in the admin. */
export function sampleAvatar(): Promise<HTMLImageElement> {
  avatar ??= new Promise((resolve) => {
    const c = document.createElement("canvas")
    c.width = 600
    c.height = 600
    const x = c.getContext("2d")!
    const bg = x.createLinearGradient(0, 0, 600, 600)
    bg.addColorStop(0, "#bfe3ff")
    bg.addColorStop(1, "#ffd9ec")
    x.fillStyle = bg
    x.fillRect(0, 0, 600, 600)
    x.fillStyle = "#4b8cf5"
    x.beginPath()
    x.ellipse(300, 640, 250, 200, 0, 0, Math.PI * 2)
    x.fill()
    x.fillStyle = "#f4cfa8"
    x.fillRect(265, 380, 70, 80)
    x.beginPath()
    x.ellipse(300, 300, 125, 150, 0, 0, Math.PI * 2)
    x.fill()
    x.fillStyle = "#3a2a22"
    x.beginPath()
    x.ellipse(300, 205, 140, 95, 0, Math.PI, 0)
    x.fill()
    for (const ex of [255, 345]) {
      x.beginPath()
      x.ellipse(ex, 300, 12, 16, 0, 0, Math.PI * 2)
      x.fill()
    }
    x.strokeStyle = "#b3584a"
    x.lineWidth = 7
    x.lineCap = "round"
    x.beginPath()
    x.arc(300, 340, 45, 0.15 * Math.PI, 0.85 * Math.PI)
    x.stroke()
    const image = new Image()
    image.onload = () => resolve(image)
    image.src = c.toDataURL("image/png")
  })
  return avatar
}
