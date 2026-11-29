/** Placeholder shown while an admin page loads its data. */
export function PageSkeleton() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading">
      <div className="h-9 w-56 rounded-2xl bg-card" />
      <div className="mt-2 h-5 w-80 max-w-full rounded-xl bg-card" />
      <div className="mt-6 h-40 rounded-3xl bg-card" />
      <div className="mt-4 h-40 rounded-3xl bg-card" />
    </div>
  )
}
