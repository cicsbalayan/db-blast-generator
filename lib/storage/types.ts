/** An uploaded image (frame, logo) as stored. */
export interface MediaRecord {
  mime: string
  bytes: Uint8Array
}

export interface ConfigRecord {
  /** Unvalidated JSON; parse it with configSchema before use. */
  data: unknown
  /** Bumped on every save, for optimistic locking. */
  version: number
}

/**
 * Where admin changes are kept. Postgres in production; a folder on disk for
 * local development; read-only when neither is available.
 */
export interface Store {
  readonly kind: "postgres" | "file" | "none"
  readonly writable: boolean
  loadConfig(): Promise<ConfigRecord | null>
  /**
   * Save if nobody else saved since `expectedVersion` was read (`null` means
   * no config existed yet). Returns false on a conflict.
   */
  saveConfig(data: unknown, expectedVersion: number | null): Promise<boolean>
  putMedia(id: string, media: MediaRecord): Promise<void>
  getMedia(id: string): Promise<MediaRecord | null>
  deleteMedia(ids: readonly string[]): Promise<void>
}

export class StorageNotConfiguredError extends Error {
  constructor() {
    super(
      "Saving is turned off because no database is configured. Set DATABASE_URL to enable the admin."
    )
  }
}
