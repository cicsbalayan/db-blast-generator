"use client"

import * as React from "react"

import { sampleAvatar } from "@/lib/admin/client-images"

/** The cartoon student used in admin previews (null until drawn). */
export function useSamplePhoto() {
  const [photo, setPhoto] = React.useState<HTMLImageElement | null>(null)
  React.useEffect(() => {
    let live = true
    sampleAvatar().then((image) => live && setPhoto(image))
    return () => {
      live = false
    }
  }, [])
  return photo
}
