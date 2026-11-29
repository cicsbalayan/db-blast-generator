import type { CSSProperties } from "react"

import type { FramePalette } from "@/lib/dp/types"

type Rgb = [number, number, number]

export function hexToRgb(hex: string): Rgb {
  const n = Number.parseInt(hex.replace("#", ""), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function mix(hex: string, other: string, amount: number): string {
  const a = hexToRgb(hex)
  const b = hexToRgb(other)
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * amount))
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const INK = "#22304d"

/** White or navy ink, whichever reads better on `hex`. */
export function readableOn(hex: string): string {
  const l = luminance(hex)
  const onWhite = 1.05 / (l + 0.05)
  const onInk = (l + 0.05) / (luminance(INK) + 0.05)
  return onWhite >= onInk ? "#ffffff" : INK
}

/** CSS variables that tint the UI with a department's colours. */
export function deptStyle(colors: readonly [string, string, string]) {
  return {
    "--dept-1": colors[0],
    "--dept-2": colors[1],
    "--dept-3": colors[2],
    "--dept-ink": readableOn(colors[1]),
    "--dept-soft": mix(colors[1], "#ffffff", 0.88),
  } as CSSProperties
}

export function framePalette(
  colors: readonly [string, string, string]
): FramePalette {
  return { gradient: colors, glow: rgba(colors[1], 0.55) }
}
