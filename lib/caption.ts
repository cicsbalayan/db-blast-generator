import {
  YEAR_LABELS,
  type Caption,
  type Department,
  type Program,
  type Site,
  type Year,
} from "@/lib/config/schema"

/** Placeholders admins can use in caption templates. */
export const PLACEHOLDERS = [
  { token: "{name}", label: "Full name" },
  { token: "{year}", label: "Year level" },
  { token: "{program}", label: "Program" },
  { token: "{abbr}", label: "Program short name" },
  { token: "{department}", label: "Department" },
  { token: "{campus}", label: "Campus" },
  { token: "{event}", label: "Event" },
] as const

const TOKEN_RE =
  /\{name\}|\[Full Name\]|\{year\}|\{program\}|\{abbr\}|\{department\}|\{campus\}|\{event\}/g

export type CaptionSegment = { text: string; filled: boolean }

export type GeneratedCaption = {
  title: string
  segments: CaptionSegment[]
  hashtags: string[]
  /** For pasting as plain text; filled-in values use Unicode bold. */
  text: string
  /** For pasting into rich editors. */
  html: string
}

export function programsForYear(dept: Department, year: Year): Program[] {
  return dept.programs.filter((p) => p.years.includes(year))
}

export function captionFor(dept: Department, year: Year): Caption {
  return dept.yearly[year] ?? dept.caption
}

export function normalizeHashtag(tag: string): string {
  const clean = tag.trim().replace(/\s+/g, "")
  if (!clean) return ""
  return clean.startsWith("#") ? clean : `#${clean}`
}

const BOLD = { upper: 0x1d5d4, lower: 0x1d5ee, digit: 0x1d7ec }

export function toUnicodeBold(value: string): string {
  return [...value]
    .map((ch) => {
      const code = ch.charCodeAt(0)
      if (code >= 0x41 && code <= 0x5a)
        return String.fromCodePoint(BOLD.upper + code - 0x41)
      if (code >= 0x61 && code <= 0x7a)
        return String.fromCodePoint(BOLD.lower + code - 0x61)
      if (code >= 0x30 && code <= 0x39)
        return String.fromCodePoint(BOLD.digit + code - 0x30)
      return ch
    })
    .join("")
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

/** Split a template into literal text and filled-in placeholder values. */
export function fillTemplate(
  template: string,
  values: Record<string, string>
): CaptionSegment[] {
  const segments: CaptionSegment[] = []
  let last = 0
  for (const match of template.matchAll(TOKEN_RE)) {
    const index = match.index ?? 0
    if (index > last)
      segments.push({ text: template.slice(last, index), filled: false })
    const value = values[match[0]]
    segments.push(
      value ? { text: value, filled: true } : { text: match[0], filled: false }
    )
    last = index + match[0].length
  }
  if (last < template.length)
    segments.push({ text: template.slice(last), filled: false })
  return segments
}

export function buildCaption(input: {
  site: Site
  department: Department
  name: string
  year: Year
  program: Program | undefined
}): GeneratedCaption {
  const { site, department: dept, year, program } = input
  const caption = captionFor(dept, year)
  const name = input.name.trim() || "[Full Name]"
  const values: Record<string, string> = {
    "{name}": name,
    "[Full Name]": name,
    "{year}": `${YEAR_LABELS[year]} Year`,
    "{program}": program?.name ?? "",
    "{abbr}": program?.abbr ?? "",
    "{department}": dept.name,
    "{campus}": dept.campus || site.campus,
    "{event}": dept.event || site.event,
  }
  const segments = fillTemplate(caption.body, values)
  const title = caption.title || dept.title

  const seen = new Set<string>()
  const hashtags = [
    ...caption.hashtags,
    ...(dept.tagProgram && program ? [program.abbr] : []),
  ]
    .map(normalizeHashtag)
    .filter((tag) => {
      const key = tag.toLowerCase()
      if (!tag || seen.has(key)) return false
      seen.add(key)
      return true
    })

  const bodyText = segments
    .map((s) => (s.filled ? toUnicodeBold(s.text) : s.text))
    .join("")
  const bodyHtml = segments
    .map((s) =>
      s.filled ? `<strong>${escapeHtml(s.text)}</strong>` : escapeHtml(s.text)
    )
    .join("")
    .replaceAll("\n", "<br>")
  const tags = hashtags.join(" ")

  const text = [title && toUnicodeBold(title), bodyText, tags]
    .filter(Boolean)
    .join("\n\n")
  const html = [
    title && `<strong>${escapeHtml(title)}</strong>`,
    bodyHtml,
    escapeHtml(tags),
  ]
    .filter(Boolean)
    .join("<br><br>")

  return { title, segments, hashtags, text, html }
}
