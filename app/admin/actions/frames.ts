"use server"

import { randomBytes } from "node:crypto"
import { updateTag } from "next/cache"
import { z } from "zod"

import { attempt, UserError, type ActionResult } from "@/lib/admin/result"
import { deleteMedia, storeUpload } from "@/lib/admin/uploads"
import { requireAdmin } from "@/lib/auth/session"
import { CONFIG_TAG, mutateConfig } from "@/lib/config/repository"
import { idSchema, photoAreaSchema } from "@/lib/config/schema"

const nameSchema = z.string().trim().min(1, "Give the frame a name").max(60)

function parseArea(raw: FormDataEntryValue | null) {
  try {
    return photoAreaSchema.parse(JSON.parse(String(raw)))
  } catch {
    throw new UserError("Set where the photo goes before uploading.")
  }
}

export async function uploadFrame(
  formData: FormData
): Promise<ActionResult<{ id: string }>> {
  return attempt(async () => {
    await requireAdmin()
    const name = nameSchema.parse(formData.get("name"))
    const area = parseArea(formData.get("area"))
    const attachTo = formData.get("department")
    const department = attachTo ? idSchema.parse(String(attachTo)) : null

    const src = await storeUpload(formData.get("file"), "frame")
    const id = `f-${randomBytes(4).toString("hex")}`
    try {
      await mutateConfig((config) => ({
        ...config,
        frames: [...config.frames, { id, name, src, area }],
        departments: config.departments.map((d) =>
          d.id === department ? { ...d, frameIds: [...d.frameIds, id] } : d
        ),
      }))
    } catch (error) {
      await deleteMedia([src])
      throw error
    }
    updateTag(CONFIG_TAG)
    return { id }
  })
}

const updateSchema = z.object({
  id: idSchema,
  name: nameSchema,
  area: photoAreaSchema,
})

export async function updateFrame(input: unknown): Promise<ActionResult> {
  return attempt(async () => {
    await requireAdmin()
    const { id, name, area } = updateSchema.parse(input)
    await mutateConfig((config) => {
      if (!config.frames.some((f) => f.id === id)) {
        throw new UserError("That frame no longer exists.")
      }
      return {
        ...config,
        frames: config.frames.map((f) =>
          f.id === id ? { ...f, name, area } : f
        ),
      }
    })
    updateTag(CONFIG_TAG)
  })
}

export async function deleteFrame(id: string): Promise<ActionResult> {
  return attempt(async () => {
    await requireAdmin()
    idSchema.parse(id)
    let src: string | null = null
    await mutateConfig((config) => {
      src = config.frames.find((f) => f.id === id)?.src ?? null
      return {
        ...config,
        frames: config.frames.filter((f) => f.id !== id),
        departments: config.departments.map((d) => ({
          ...d,
          frameIds: d.frameIds.filter((f) => f !== id),
        })),
      }
    })
    await deleteMedia([src])
    updateTag(CONFIG_TAG)
  })
}
