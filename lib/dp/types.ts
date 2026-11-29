export type FramePalette = {
  gradient: readonly [string, string, string]
  glow: string
}

/** How the student moved their photo; x/y are in preview-canvas pixels. */
export type PhotoTransform = {
  rotation: number
  zoom: number
  x: number
  y: number
}

export type ShapeDrawer = (
  ctx: CanvasRenderingContext2D,
  size: number,
  image: HTMLImageElement | null,
  palette: FramePalette,
  transform: PhotoTransform
) => void
