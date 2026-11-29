import path from "node:path"

import { createFileStore } from "@/lib/storage/file-store"
import { createPostgresStore } from "@/lib/storage/postgres-store"
import { StorageNotConfiguredError, type Store } from "@/lib/storage/types"

export { StorageNotConfiguredError } from "@/lib/storage/types"
export type { MediaRecord, Store } from "@/lib/storage/types"

/** Used on Vercel without DATABASE_URL: the site shows the defaults. */
const readOnlyStore: Store = {
  kind: "none",
  writable: false,
  loadConfig: async () => null,
  saveConfig: async () => {
    throw new StorageNotConfiguredError()
  },
  putMedia: async () => {
    throw new StorageNotConfiguredError()
  },
  getMedia: async () => null,
  deleteMedia: async () => {},
}

let store: Store | null = null

/**
 * Postgres when DATABASE_URL is set; otherwise a `.data/` folder for local
 * development. Serverless hosts have no writable disk, so there it falls back
 * to read-only defaults.
 */
export function getStore(): Store {
  if (store) return store
  const url = process.env.DATABASE_URL
  if (url) store = createPostgresStore(url)
  else if (process.env.VERCEL) store = readOnlyStore
  else store = createFileStore(path.join(process.cwd(), ".data"))
  return store
}
