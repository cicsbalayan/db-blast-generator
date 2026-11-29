import { getStore } from "@/lib/storage"

const ALLOWED = new Set(["image/png", "image/webp", "image/jpeg"])

/**
 * Uploaded frames and logos. Ids are random and never reused, so responses
 * can be cached forever by browsers and the CDN.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  if (!/^[a-z0-9-]{8,64}$/.test(id)) {
    return new Response("Not found", { status: 404 })
  }
  const media = await getStore().getMedia(id)
  if (!media || !ALLOWED.has(media.mime)) {
    return new Response("Not found", { status: 404 })
  }
  return new Response(new Uint8Array(media.bytes), {
    headers: {
      "Content-Type": media.mime,
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'",
    },
  })
}
