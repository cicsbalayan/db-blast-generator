import type { Department } from "@/lib/config/schema"

type Colors = Department["colors"]

/** Friendly colour sets offered when creating or editing a department. */
export const COLOR_PRESETS: { name: string; colors: Colors }[] = [
  { name: "Bubblegum", colors: ["#ff9ec7", "#ff5c9a", "#c9418f"] },
  { name: "Mint", colors: ["#7ee0c3", "#21b58c", "#147a73"] },
  { name: "Sunset", colors: ["#ffd36e", "#ff9f43", "#e8603c"] },
  { name: "Sky", colors: ["#9ad0ff", "#4b8cf5", "#5c4fd6"] },
  { name: "Lilac", colors: ["#c3a6ff", "#8f6bf2", "#5b3cc4"] },
  { name: "Leaf", colors: ["#b5e48c", "#52b69a", "#1a759f"] },
]

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 36)
}

/** A starter department with built-in frames and a friendly caption. */
export function newDepartment(
  id: string,
  label: string,
  name: string,
  colors: Colors
): Department {
  return {
    id,
    visible: true,
    label,
    name,
    title: `Proud to be ${label}`,
    description: `Frame your photo with the official ${label} DP and post it with the caption below.`,
    colors,
    logo: null,
    frameIds: ["shape-rounded", "shape-circle"],
    campus: "",
    event: "",
    programs: [],
    yearLevels: ["1", "2", "3", "4"],
    ask: { name: true, year: true, program: true },
    caption: {
      title: `Proud to be ${label}`,
      body: "Hello, I am {name}, a {year} {program} student of the {department} at {campus}.\n\nExcited for {event}! Here's to a great year ahead.",
      hashtags: [`#${label.replace(/\s+/g, "")}`],
    },
    yearly: {},
    tagProgram: true,
  }
}
