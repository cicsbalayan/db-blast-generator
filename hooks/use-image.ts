"use client"

import * as React from "react"

import { loadFrameImage } from "@/lib/dp/image"

/** Load an image by URL (cached across components); null while loading. */
export function useImage(src: string | null | undefined) {
  const [loaded, setLoaded] = React.useState<{
    src: string
    image: HTMLImageElement
  } | null>(null)

  React.useEffect(() => {
    if (!src) return
    let cancelled = false
    loadFrameImage(src)
      .then((image) => {
        if (!cancelled) setLoaded({ src, image })
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [src])

  return loaded && loaded.src === src ? loaded.image : null
}
