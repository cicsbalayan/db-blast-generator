import { drawPhoto, drawPlaceholderFace } from "@/lib/dp/canvas"
import { PREVIEW_SIZE } from "@/lib/dp/config"
import type { FrameSpec } from "@/lib/dp/frames"
import { drawShapeFrame } from "@/lib/dp/shapes"
import type { FramePalette, PhotoTransform } from "@/lib/dp/types"

/**
 * Draw a finished DP at `size` pixels. Image frames put the photo under the
 * uploaded PNG, centred on its photo area; shape frames are drawn in code.
 * `transform` is in preview pixels and is scaled to `size`.
 */
export function drawDp(
  ctx: CanvasRenderingContext2D,
  size: number,
  frame: FrameSpec,
  image: HTMLImageElement | null,
  palette: FramePalette,
  transform: PhotoTransform,
  frameImage: HTMLImageElement | null
) {
  ctx.clearRect(0, 0, size, size)
  const ratio = size / PREVIEW_SIZE
  const scaled: PhotoTransform =
    ratio === 1
      ? transform
      : { ...transform, x: transform.x * ratio, y: transform.y * ratio }

  if (frame.kind === "shape") {
    drawShapeFrame(ctx, frame.shape, size, image, palette, scaled)
    return
  }

  const { x, y, w, h } = frame.area
  ctx.save()
  if (image) {
    drawPhoto(
      ctx,
      image,
      (x + w / 2) * size,
      (y + h / 2) * size,
      w * size,
      h * size,
      scaled
    )
  } else {
    drawPlaceholderFace(ctx, 0, 0, size, size)
  }
  ctx.restore()
  if (frameImage) ctx.drawImage(frameImage, 0, 0, size, size)
}
