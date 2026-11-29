/**
 * Slows down password guessing: after 5 wrong tries from one address, that
 * address waits 10 minutes. Kept in memory, so it is per server instance.
 */
const WINDOW_MS = 10 * 60 * 1000
const MAX_FAILURES = 5

const failures = new Map<string, { count: number; first: number }>()

export function lockedFor(key: string): number {
  const entry = failures.get(key)
  if (!entry) return 0
  const elapsed = Date.now() - entry.first
  if (elapsed > WINDOW_MS) {
    failures.delete(key)
    return 0
  }
  return entry.count >= MAX_FAILURES ? WINDOW_MS - elapsed : 0
}

export function recordFailure(key: string) {
  const entry = failures.get(key)
  if (!entry || Date.now() - entry.first > WINDOW_MS) {
    failures.set(key, { count: 1, first: Date.now() })
  } else {
    entry.count++
  }
  if (failures.size > 5000) failures.clear()
}

export function clearFailures(key: string) {
  failures.delete(key)
}
