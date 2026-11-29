import type { PhotoArea } from "@/lib/config/schema"

const GRID = 240
const SEE_THROUGH = 40

/**
 * Find the see-through window in a frame image: flood-fill the transparent
 * pixels connected to the middle (or the nearest transparent spot) and take
 * their bounding box. Returns null when the frame has no transparency.
 */
export function detectPhotoArea(image: CanvasImageSource): PhotoArea | null {
  const canvas = document.createElement("canvas")
  canvas.width = GRID
  canvas.height = GRID
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  if (!ctx) return null
  ctx.drawImage(image, 0, 0, GRID, GRID)
  const alpha = ctx.getImageData(0, 0, GRID, GRID).data
  const clear = (x: number, y: number) =>
    alpha[(y * GRID + x) * 4 + 3] < SEE_THROUGH

  let start: [number, number] | null = null
  const mid = GRID / 2
  for (let r = 0; r < GRID / 3 && !start; r += 2) {
    for (let a = 0; a < 16 && !start; a++) {
      const x = Math.round(mid + r * Math.cos((a / 16) * Math.PI * 2))
      const y = Math.round(mid + r * Math.sin((a / 16) * Math.PI * 2))
      if (clear(x, y)) start = [x, y]
    }
  }
  if (!start) return null

  const seen = new Uint8Array(GRID * GRID)
  const stack = [start]
  let [minX, minY] = start
  let [maxX, maxY] = start
  while (stack.length) {
    const [x, y] = stack.pop()!
    if (x < 0 || y < 0 || x >= GRID || y >= GRID) continue
    const i = y * GRID + x
    if (seen[i] || !clear(x, y)) continue
    seen[i] = 1
    minX = Math.min(minX, x)
    maxX = Math.max(maxX, x)
    minY = Math.min(minY, y)
    maxY = Math.max(maxY, y)
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1])
  }
  const round = (v: number) => Math.round(v * 1000) / 1000
  return {
    x: round(minX / GRID),
    y: round(minY / GRID),
    w: round((maxX - minX + 1) / GRID),
    h: round((maxY - minY + 1) / GRID),
  }
}
