import postgres from "postgres"

import type { ConfigRecord, MediaRecord, Store } from "@/lib/storage/types"

type Sql = ReturnType<typeof postgres>

/**
 * Config as one JSONB row with a version for optimistic locking, and
 * uploaded images as BYTEA. Tables are created on first use.
 */
export function createPostgresStore(url: string): Store {
  let sql: Sql | null = null
  let ready: Promise<void> | null = null

  function client(): Sql {
    sql ??= postgres(url, {
      // Neon's pooler runs PgBouncer in transaction mode.
      prepare: false,
      max: 3,
      idle_timeout: 20,
      connect_timeout: 10,
      onnotice: () => {},
    })
    return sql
  }

  function ensureSchema(): Promise<void> {
    ready ??= (async () => {
      const db = client()
      await db`
        create table if not exists dp_config (
          id smallint primary key default 1 check (id = 1),
          data jsonb not null,
          version integer not null default 1,
          updated_at timestamptz not null default now()
        )`
      await db`
        create table if not exists dp_media (
          id text primary key,
          mime text not null,
          data bytea not null,
          created_at timestamptz not null default now()
        )`
    })().catch((error) => {
      ready = null
      throw error
    })
    return ready
  }

  return {
    kind: "postgres",
    writable: true,

    async loadConfig(): Promise<ConfigRecord | null> {
      await ensureSchema()
      const rows = await client()<{ data: unknown; version: number }[]>`
        select data, version from dp_config where id = 1`
      return rows[0] ?? null
    },

    async saveConfig(data, expectedVersion) {
      await ensureSchema()
      const db = client()
      // The driver encodes it; pre-stringifying would store a JSON string.
      const json = db.json(data as postgres.JSONValue)
      const rows =
        expectedVersion === null
          ? await db`
              insert into dp_config (id, data, version)
              values (1, ${json}, 1)
              on conflict (id) do nothing
              returning version`
          : await db`
              update dp_config
              set data = ${json}, version = version + 1, updated_at = now()
              where id = 1 and version = ${expectedVersion}
              returning version`
      return rows.length === 1
    },

    async putMedia(id, media) {
      await ensureSchema()
      await client()`
        insert into dp_media (id, mime, data)
        values (${id}, ${media.mime}, ${Buffer.from(media.bytes)})`
    },

    async getMedia(id): Promise<MediaRecord | null> {
      await ensureSchema()
      const rows = await client()<{ mime: string; data: Uint8Array }[]>`
        select mime, data from dp_media where id = ${id}`
      const row = rows[0]
      return row ? { mime: row.mime, bytes: row.data } : null
    },

    async deleteMedia(ids) {
      if (ids.length === 0) return
      await ensureSchema()
      await client()`delete from dp_media where id = any(${ids as string[]}::text[])`
    },
  }
}
