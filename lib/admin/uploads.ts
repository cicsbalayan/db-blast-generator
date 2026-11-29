import { randomUUID } from "node:crypto"

import { UserError } from "@/lib/admin/result"
import { getStore } from "@/lib/storage"

export const FRAME_MAX_BYTES = 4 * 1024 * 1024
export const LOGO_MAX_BYTES = 1024 * 1024

type Kind = "frame" | "logo"

/** Identify an image by its first bytes rather than trusting its name. */
function sniff(bytes: Uint8Array): string | null {
  const b = bytes
  if (
    b.length > 8 &&
    b[0] === 0x89 &&
    b[1] === 0x50 &&
    b[2] === 0x4e &&
    b[3] === 0x47
  )
    return "image/png"
  if (
    b.length > 12 &&
    String.fromCharCode(...b.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...b.slice(8, 12)) === "WEBP"
  )
    return "image/webp"
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff)
    return "image/jpeg"
  return null
}

/**
 * Validate an uploaded image and store it. Frames must keep transparency
 * (PNG or WebP); logos may also be JPEG. Returns the URL to reference it by.
 */
export async function storeUpload(
  value: FormDataEntryValue | null,
  kind: Kind
) {
  if (!(value instanceof File) || value.size === 0) {
    throw new UserError("Choose an image to upload.")
  }
  const max = kind === "frame" ? FRAME_MAX_BYTES : LOGO_MAX_BYTES
  if (value.size > max) {
    throw new UserError(
      `That image is too big. The limit is ${max / 1024 / 1024} MB.`
    )
  }
  const bytes = new Uint8Array(await value.arrayBuffer())
  const mime = sniff(bytes)
  const allowed =
    kind === "frame"
      ? ["image/png", "image/webp"]
      : ["image/png", "image/webp", "image/jpeg"]
  if (!mime || !allowed.includes(mime)) {
    throw new UserError(
      kind === "frame"
        ? "Frames must be PNG or WebP images with a see-through photo area."
        : "Logos must be PNG, WebP or JPEG images."
    )
  }
  const id = randomUUID()
  await getStore().putMedia(id, { mime, bytes })
  return `/media/${id}`
}

export function mediaIdOf(src: string | null | undefined): string | null {
  const match = src?.match(/^\/media\/([a-z0-9-]{8,64})$/)
  return match ? match[1] : null
}

/** Remove uploaded images that are no longer referenced. */
export async function deleteMedia(srcs: Array<string | null | undefined>) {
  const ids = srcs.map(mediaIdOf).filter((id): id is string => !!id)
  if (ids.length) await getStore().deleteMedia(ids)
}
