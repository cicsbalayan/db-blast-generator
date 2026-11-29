import { z } from "zod"

/**
 * Everything the admin can edit lives in one validated document: site
 * settings, the departments (with programs and captions) and the frame
 * library. Limits here double as input validation for admin actions.
 */

export const YEARS = ["1", "2", "3", "4"] as const
export const yearSchema = z.enum(YEARS)
export type Year = z.infer<typeof yearSchema>

export const YEAR_LABELS: Record<Year, string> = {
  "1": "1st",
  "2": "2nd",
  "3": "3rd",
  "4": "4th",
}

const text = (max: number) => z.string().trim().max(max)
const required = (max: number) => text(max).min(1, "Required")

export const idSchema = z
  .string()
  .regex(/^[a-z0-9][a-z0-9-]{0,39}$/, "Use lowercase letters, numbers and -")

export const hexColorSchema = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Use a color like #3366ff")
  .transform((c) => c.toLowerCase())

/** Images are only ever served from this site: uploads or files in /public. */
export const imageSrcSchema = z
  .string()
  .regex(
    /^\/(media\/[a-z0-9-]{8,64}|[A-Za-z0-9._-]+\.(png|webp|jpe?g))$/,
    "Invalid image"
  )

export const programSchema = z.object({
  abbr: required(16),
  name: required(120),
  /** Year levels that can pick this program. */
  years: z.array(yearSchema).max(4),
  /** Hidden programs stay saved but are not offered to students. */
  visible: z.boolean().default(true),
})
export type Program = z.infer<typeof programSchema>

export const captionSchema = z.object({
  title: text(160),
  body: text(4000),
  hashtags: z.array(required(60)).max(30),
})
export type Caption = z.infer<typeof captionSchema>

/** Which "About you" questions students answer. */
export const askSchema = z.object({
  name: z.boolean().default(true),
  year: z.boolean().default(true),
  program: z.boolean().default(true),
})
export type Ask = z.infer<typeof askSchema>

export const departmentSchema = z.object({
  id: idSchema,
  /** Hidden departments stay saved but get no tab on the site. */
  visible: z.boolean().default(true),
  /** Short name on tabs, e.g. "CICS". */
  label: required(16),
  name: required(120),
  /** Headline shown while this department is picked. */
  title: required(120),
  description: text(400),
  colors: z.tuple([hexColorSchema, hexColorSchema, hexColorSchema]),
  logo: imageSrcSchema.nullable(),
  frameIds: z.array(idSchema).max(12),
  /** Overrides the site campus/event in captions when set. */
  campus: text(160),
  event: text(200),
  programs: z.array(programSchema).max(40),
  /** Year levels students can pick. */
  yearLevels: z
    .array(yearSchema)
    .min(1, "Offer at least one year level")
    .max(4)
    .default([...YEARS]),
  ask: askSchema.default({ name: true, year: true, program: true }),
  caption: captionSchema,
  /** Per-year captions that replace the default one. */
  yearly: z.partialRecord(yearSchema, captionSchema),
  /** Add a #PROGRAM hashtag for the student's program. */
  tagProgram: z.boolean(),
})
export type Department = z.infer<typeof departmentSchema>

/** Where the photo shows through a frame, as fractions of the frame size. */
export const photoAreaSchema = z.object({
  x: z.number().min(-0.5).max(1),
  y: z.number().min(-0.5).max(1),
  w: z.number().min(0.05).max(2),
  h: z.number().min(0.05).max(2),
})
export type PhotoArea = z.infer<typeof photoAreaSchema>

export const imageFrameSchema = z.object({
  id: idSchema,
  name: required(60),
  src: imageSrcSchema,
  area: photoAreaSchema,
})
export type ImageFrame = z.infer<typeof imageFrameSchema>

export const siteSchema = z.object({
  name: required(80),
  tagline: text(160),
  campus: text(160),
  event: text(200),
  logo: imageSrcSchema.nullable(),
  footer: text(200),
})
export type Site = z.infer<typeof siteSchema>

export const configSchema = z.object({
  site: siteSchema,
  departments: z.array(departmentSchema).max(30),
  frames: z.array(imageFrameSchema).max(60),
})
export type AppConfig = z.infer<typeof configSchema>
