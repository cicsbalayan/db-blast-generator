"use server"

import { updateTag } from "next/cache"

import { attempt, UserError, type ActionResult } from "@/lib/admin/result"
import { deleteMedia, storeUpload } from "@/lib/admin/uploads"
import { requireAdmin } from "@/lib/auth/session"
import { normalizeHashtag } from "@/lib/caption"
import { COLOR_PRESETS, newDepartment, slugify } from "@/lib/config/presets"
import { CONFIG_TAG, mutateConfig, readConfig } from "@/lib/config/repository"
import {
  departmentSchema,
  idSchema,
  type Caption,
  type Department,
} from "@/lib/config/schema"
import { z } from "zod"

const createSchema = z.object({
  label: z.string().trim().min(1, "Add a short name").max(16),
  name: z.string().trim().min(1, "Add the full name").max(120),
})

export async function createDepartment(
  input: unknown
): Promise<ActionResult<{ id: string }>> {
  return attempt(async () => {
    await requireAdmin()
    const { label, name } = createSchema.parse(input)
    let id = ""
    await mutateConfig((config) => {
      const base = slugify(label) || "dept"
      const taken = new Set(config.departments.map((d) => d.id))
      id = base
      for (let n = 2; taken.has(id); n++) id = `${base}-${n}`
      const colors =
        COLOR_PRESETS[config.departments.length % COLOR_PRESETS.length].colors
      return {
        ...config,
        departments: [
          ...config.departments,
          newDepartment(id, label, name, colors),
        ],
      }
    })
    updateTag(CONFIG_TAG)
    return { id }
  })
}

function cleanCaption(caption: Caption): Caption {
  return {
    ...caption,
    hashtags: caption.hashtags.map(normalizeHashtag).filter(Boolean),
  }
}

export async function saveDepartment(input: unknown): Promise<ActionResult> {
  return attempt(async () => {
    await requireAdmin()
    const dept = departmentSchema.parse(input)
    const abbrs = new Set<string>()
    for (const p of dept.programs) {
      const key = p.abbr.toLowerCase()
      if (abbrs.has(key))
        throw new UserError(`Two programs use the short name ${p.abbr}.`)
      abbrs.add(key)
    }
    await mutateConfig((config) => {
      const current = config.departments.find((d) => d.id === dept.id)
      if (!current) throw new UserError("That department no longer exists.")
      const next: Department = {
        ...dept,
        // Logos change only through the upload actions.
        logo: current.logo,
        caption: cleanCaption(dept.caption),
        yearly: Object.fromEntries(
          Object.entries(dept.yearly).map(([y, c]) => [y, cleanCaption(c)])
        ),
      }
      return {
        ...config,
        departments: config.departments.map((d) =>
          d.id === dept.id ? next : d
        ),
      }
    })
    updateTag(CONFIG_TAG)
  })
}

export async function deleteDepartment(id: string): Promise<ActionResult> {
  return attempt(async () => {
    await requireAdmin()
    idSchema.parse(id)
    let logo: string | null = null
    await mutateConfig((config) => {
      logo = config.departments.find((d) => d.id === id)?.logo ?? null
      return {
        ...config,
        departments: config.departments.filter((d) => d.id !== id),
      }
    })
    await deleteMedia([logo])
    updateTag(CONFIG_TAG)
  })
}

/** Show or hide a department's tab without changing anything else. */
export async function setDepartmentVisible(
  id: string,
  visible: boolean
): Promise<ActionResult> {
  return attempt(async () => {
    await requireAdmin()
    idSchema.parse(id)
    await mutateConfig((config) => ({
      ...config,
      departments: config.departments.map((d) =>
        d.id === id ? { ...d, visible: visible === true } : d
      ),
    }))
    updateTag(CONFIG_TAG)
  })
}

export async function moveDepartment(
  id: string,
  direction: number
): Promise<ActionResult> {
  return attempt(async () => {
    await requireAdmin()
    idSchema.parse(id)
    await mutateConfig((config) => {
      const list = [...config.departments]
      const from = list.findIndex((d) => d.id === id)
      const to = from + Math.sign(direction)
      if (from < 0 || to < 0 || to >= list.length) return config
      ;[list[from], list[to]] = [list[to], list[from]]
      return { ...config, departments: list }
    })
    updateTag(CONFIG_TAG)
  })
}

export async function setDepartmentLogo(
  id: string,
  formData: FormData | null
): Promise<ActionResult<{ logo: string | null }>> {
  return attempt(async () => {
    await requireAdmin()
    idSchema.parse(id)
    const { config } = await readConfig()
    if (!config.departments.some((d) => d.id === id)) {
      throw new UserError("That department no longer exists.")
    }
    const logo = formData
      ? await storeUpload(formData.get("file"), "logo")
      : null
    let previous: string | null = null
    try {
      await mutateConfig((c) => ({
        ...c,
        departments: c.departments.map((d) => {
          if (d.id !== id) return d
          previous = d.logo
          return { ...d, logo }
        }),
      }))
    } catch (error) {
      await deleteMedia([logo])
      throw error
    }
    await deleteMedia([previous])
    updateTag(CONFIG_TAG)
    return { logo }
  })
}
