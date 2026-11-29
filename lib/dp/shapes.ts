import {
  drawPhotoInto,
  fillDot,
  frameGradient,
  hexPath,
  roundedRectPath,
  strokeFrame,
  type PathFn,
} from "@/lib/dp/canvas"
import type { ShapeKind } from "@/lib/dp/frames"
import type { FramePalette, ShapeDrawer } from "@/lib/dp/types"

const ACCENT = "#ffffff"

const circlePath: PathFn = (c, x, y, w) => {
  c.beginPath()
  c.arc(x + w / 2, y + w / 2, w / 2, 0, Math.PI * 2)
}

/** Soft department-tinted paper behind the code-drawn frames. */
function drawBackdrop(
  ctx: CanvasRenderingContext2D,
  size: number,
  palette: FramePalette
) {
  const [a, , c] = palette.gradient
  ctx.save()
  ctx.fillStyle = frameGradient(ctx, [a, c], 0, 0, size, size)
  ctx.globalAlpha = 0.28
  ctx.fillRect(0, 0, size, size)
  ctx.globalAlpha = 1
  ctx.fillStyle = "rgba(255, 255, 255, 0.55)"
  ctx.fillRect(0, 0, size, size)
  ctx.fillStyle = "rgba(255, 255, 255, 0.7)"
  const step = size / 14
  for (let gx = step / 2; gx < size; gx += step) {
    for (let gy = step / 2; gy < size; gy += step) {
      ctx.beginPath()
      ctx.arc(gx, gy, size * 0.006, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.restore()
}

function ring(
  ctx: CanvasRenderingContext2D,
  size: number,
  palette: FramePalette,
  radius: number,
  width: number
) {
  const cx = size / 2
  ctx.save()
  ctx.lineWidth = width
  ctx.strokeStyle = frameGradient(
    ctx,
    palette.gradient,
    cx - radius,
    cx - radius,
    cx + radius,
    cx + radius
  )
  ctx.shadowColor = palette.glow
  ctx.shadowBlur = size * 0.05
  ctx.beginPath()
  ctx.arc(cx, cx, radius, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
}

function dotsAround(
  ctx: CanvasRenderingContext2D,
  size: number,
  count: number,
  radius: number,
  dot: number
) {
  for (let i = 0; i < count; i++) {
    const angle = ((Math.PI * 2) / count) * i - Math.PI / 2
    fillDot(
      ctx,
      size / 2 + Math.cos(angle) * radius,
      size / 2 + Math.sin(angle) * radius,
      dot,
      ACCENT
    )
  }
}

const rounded: ShapeDrawer = (ctx, size, image, palette, transform) => {
  const inset = size * 0.13
  const bbox = { x: inset, y: inset, w: size - inset * 2, h: size - inset * 2 }
  const radius = bbox.w * 0.14
  const path: PathFn = (c, x, y, w, h) => roundedRectPath(c, x, y, w, h, radius)
  drawPhotoInto(ctx, bbox, image, transform, path)
  strokeFrame(ctx, bbox, palette, path, size * 0.05, size * 0.045)
  for (const [x, y] of [
    [bbox.x + radius, bbox.y + radius],
    [bbox.x + bbox.w - radius, bbox.y + radius],
    [bbox.x + radius, bbox.y + bbox.h - radius],
    [bbox.x + bbox.w - radius, bbox.y + bbox.h - radius],
  ]) {
    fillDot(ctx, x, y, size * 0.022, ACCENT)
  }
}

const circle: ShapeDrawer = (ctx, size, image, palette, transform) => {
  const radius = size * 0.42
  const c = size / 2
  const bbox = { x: c - radius, y: c - radius, w: radius * 2, h: radius * 2 }
  drawPhotoInto(ctx, bbox, image, transform, circlePath)
  ring(ctx, size, palette, radius, size * 0.05)
  dotsAround(ctx, size, 4, radius + size * 0.025, size * 0.028)
}

const hex: ShapeDrawer = (ctx, size, image, palette, transform) => {
  const side = size * 0.62
  const bbox = { x: (size - side) / 2, y: (size - side) / 2, w: side, h: side }
  drawPhotoInto(ctx, bbox, image, transform, hexPath)
  strokeFrame(ctx, bbox, palette, hexPath, size * 0.05, size * 0.05)
  dotsAround(ctx, size, 6, side / 2, size * 0.018)
}

const seal: ShapeDrawer = (ctx, size, image, palette, transform) => {
  const radius = size * 0.4
  const c = size / 2
  const bbox = { x: c - radius, y: c - radius, w: radius * 2, h: radius * 2 }
  drawPhotoInto(ctx, bbox, image, transform, circlePath)
  ctx.save()
  ctx.lineWidth = size * 0.016
  ctx.strokeStyle = "rgba(255, 255, 255, 0.6)"
  ctx.beginPath()
  ctx.arc(c, c, radius + size * 0.04, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
  ring(ctx, size, palette, radius, size * 0.06)
  dotsAround(ctx, size, 4, radius + size * 0.04, size * 0.02)
}

const SHAPES: Record<ShapeKind, ShapeDrawer> = { rounded, circle, hex, seal }

export function drawShapeFrame(
  ctx: CanvasRenderingContext2D,
  shape: ShapeKind,
  size: number,
  image: HTMLImageElement | null,
  palette: FramePalette,
  transform: Parameters<ShapeDrawer>[4]
) {
  drawBackdrop(ctx, size, palette)
  SHAPES[shape](ctx, size, image, palette, transform)
}
