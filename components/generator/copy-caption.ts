import type { GeneratedCaption } from "@/lib/caption"

/** Copy the caption with formatting where the browser allows it. */
export async function copyCaption(caption: GeneratedCaption): Promise<boolean> {
  try {
    if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/plain": new Blob([caption.text], { type: "text/plain" }),
          "text/html": new Blob([caption.html], { type: "text/html" }),
        }),
      ])
      return true
    }
  } catch {
    // Fall through to plain text.
  }
  try {
    await navigator.clipboard.writeText(caption.text)
    return true
  } catch {
    // Older browsers: copy through a hidden textarea.
  }
  const area = document.createElement("textarea")
  area.value = caption.text
  area.setAttribute("readonly", "")
  area.style.position = "fixed"
  area.style.opacity = "0"
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand("copy")
  area.remove()
  return ok
}
