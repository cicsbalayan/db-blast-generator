"use server"

import { updateTag } from "next/cache"

import { attempt, type ActionResult } from "@/lib/admin/result"
import { deleteMedia, storeUpload } from "@/lib/admin/uploads"
import { requireAdmin } from "@/lib/auth/session"
import { CONFIG_TAG, mutateConfig } from "@/lib/config/repository"
import { siteSchema } from "@/lib/config/schema"

export async function saveSite(input: unknown): Promise<ActionResult> {
  return attempt(async () => {
    await requireAdmin()
    const site = siteSchema.parse(input)
    await mutateConfig((config) => ({
      ...config,
      // The logo changes only through setSiteLogo.
      site: { ...site, logo: config.site.logo },
    }))
    updateTag(CONFIG_TAG)
  })
}

/** Upload a new site logo, or pass null to go back to the built-in crest. */
export async function setSiteLogo(
  formData: FormData | null
): Promise<ActionResult<{ logo: string | null }>> {
  return attempt(async () => {
    await requireAdmin()
    const logo = formData
      ? await storeUpload(formData.get("file"), "logo")
      : null
    let previous: string | null = null
    try {
      await mutateConfig((config) => {
        previous = config.site.logo
        return { ...config, site: { ...config.site, logo } }
      })
    } catch (error) {
      await deleteMedia([logo])
      throw error
    }
    await deleteMedia([previous])
    updateTag(CONFIG_TAG)
    return { logo }
  })
}
