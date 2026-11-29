import type { AppConfig, ImageFrame } from "@/lib/config/schema"

export type ShapeKind = "rounded" | "circle" | "hex" | "seal"

/** A frame drawn in code and coloured with the department's colours. */
export type ShapeFrame = {
  kind: "shape"
  id: string
  name: string
  shape: ShapeKind
}

export type FrameSpec = ({ kind: "image" } & ImageFrame) | ShapeFrame

/** Always available, so a new department can make DPs before any upload. */
export const BUILTIN_FRAMES: readonly ShapeFrame[] = [
  {
    kind: "shape",
    id: "shape-rounded",
    name: "Rounded card",
    shape: "rounded",
  },
  { kind: "shape", id: "shape-circle", name: "Circle", shape: "circle" },
  { kind: "shape", id: "shape-hex", name: "Hexagon", shape: "hex" },
  { kind: "shape", id: "shape-seal", name: "Seal", shape: "seal" },
]

export const BUILTIN_PREFIX = "shape-"

export function allFrames(config: AppConfig): FrameSpec[] {
  return [
    ...config.frames.map((f) => ({ kind: "image" as const, ...f })),
    ...BUILTIN_FRAMES,
  ]
}

/** The frames a department offers, in its order; never empty. */
export function framesFor(config: AppConfig, frameIds: readonly string[]) {
  const byId = new Map(allFrames(config).map((f) => [f.id, f]))
  const frames = frameIds
    .map((id) => byId.get(id))
    .filter((f): f is FrameSpec => !!f)
  return frames.length > 0 ? frames : [BUILTIN_FRAMES[0]]
}
