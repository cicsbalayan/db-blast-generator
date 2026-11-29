import { cacheLife, cacheTag } from "next/cache"

import { DEFAULT_CONFIG } from "@/lib/config/defaults"
import { configSchema, type AppConfig } from "@/lib/config/schema"
import { allFrames } from "@/lib/dp/frames"
import { getStore } from "@/lib/storage"

export const CONFIG_TAG = "config"

/** Drop references to frames that no longer exist. */
export function tidyConfig(config: AppConfig): AppConfig {
  const known = new Set(allFrames(config).map((f) => f.id))
  return {
    ...config,
    departments: config.departments.map((d) => ({
      ...d,
      frameIds: [...new Set(d.frameIds)].filter((id) => known.has(id)),
    })),
  }
}

/** The saved config (uncached), or the defaults when nothing is saved yet. */
export async function readConfig(): Promise<{
  config: AppConfig
  version: number | null
}> {
  const record = await getStore().loadConfig()
  if (!record) return { config: structuredClone(DEFAULT_CONFIG), version: null }
  const parsed = configSchema.safeParse(record.data)
  if (!parsed.success) {
    console.error("Saved config is invalid; using defaults.", parsed.error)
    return { config: structuredClone(DEFAULT_CONFIG), version: record.version }
  }
  return { config: tidyConfig(parsed.data), version: record.version }
}

/**
 * The config for public pages. Cached until an admin saves, which calls
 * updateTag(CONFIG_TAG), so visitors don't wake the database. A failed read
 * throws instead of caching the defaults, so the last good copy keeps serving.
 */
export async function getPublicConfig(): Promise<AppConfig> {
  "use cache"
  cacheTag(CONFIG_TAG)
  cacheLife("max")
  return (await readConfig()).config
}

export class ConfigConflictError extends Error {
  constructor() {
    super("Someone else saved at the same moment. Please try again.")
  }
}

/**
 * Apply `change` to the latest config and save it, retrying if another
 * save lands in between. The result is validated before it is written.
 */
export async function mutateConfig(
  change: (config: AppConfig) => AppConfig
): Promise<AppConfig> {
  const store = getStore()
  for (let attempt = 0; attempt < 3; attempt++) {
    const { config, version } = await readConfig()
    const next = tidyConfig(configSchema.parse(change(config)))
    if (await store.saveConfig(next, version)) return next
  }
  throw new ConfigConflictError()
}
