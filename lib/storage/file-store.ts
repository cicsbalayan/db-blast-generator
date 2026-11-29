import { mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises"
import path from "node:path"

import type { ConfigRecord, MediaRecord, Store } from "@/lib/storage/types"

const EXT_BY_MIME: Record<string, string> = {
  "image/png": "png",
  "image/webp": "webp",
  "image/jpeg": "jpg",
}
const MIME_BY_EXT = Object.fromEntries(
  Object.entries(EXT_BY_MIME).map(([mime, ext]) => [ext, mime])
)

/** Local development storage: a JSON file and an image folder under `dir`. */
export function createFileStore(dir: string): Store {
  const configPath = path.join(dir, "config.json")
  const mediaDir = path.join(dir, "media")

  async function writeAtomic(file: string, data: string | Uint8Array) {
    await mkdir(path.dirname(file), { recursive: true })
    const tmp = `${file}.${process.pid}.${Date.now()}.tmp`
    await writeFile(tmp, data)
    await rename(tmp, file)
  }

  async function findMedia(id: string): Promise<string | null> {
    for (const ext of Object.values(EXT_BY_MIME)) {
      const file = path.join(mediaDir, `${id}.${ext}`)
      try {
        if ((await stat(file)).isFile()) return file
      } catch {
        // try the next extension
      }
    }
    return null
  }

  return {
    kind: "file",
    writable: true,

    async loadConfig(): Promise<ConfigRecord | null> {
      try {
        const raw = JSON.parse(await readFile(configPath, "utf8"))
        return { data: raw.data, version: Number(raw.version) || 1 }
      } catch {
        return null
      }
    },

    async saveConfig(data, expectedVersion) {
      const current = await this.loadConfig()
      if ((current?.version ?? null) !== expectedVersion) return false
      const version = (expectedVersion ?? 0) + 1
      await writeAtomic(configPath, JSON.stringify({ version, data }, null, 2))
      return true
    },

    async putMedia(id, media) {
      const ext = EXT_BY_MIME[media.mime]
      if (!ext) throw new Error(`Unsupported image type ${media.mime}`)
      await writeAtomic(path.join(mediaDir, `${id}.${ext}`), media.bytes)
    },

    async getMedia(id): Promise<MediaRecord | null> {
      const file = await findMedia(id)
      if (!file) return null
      const ext = path.extname(file).slice(1)
      return { mime: MIME_BY_EXT[ext], bytes: await readFile(file) }
    },

    async deleteMedia(ids) {
      for (const id of ids) {
        const file = await findMedia(id)
        if (file) await rm(file, { force: true })
      }
    },
  }
}
