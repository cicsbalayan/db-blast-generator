import { cn } from "@/lib/utils"

/** The site's uploaded logo, or a little campus crest when there is none. */
export function SiteLogo({
  src,
  className,
}: {
  src: string | null
  className?: string
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        className={cn(
          "rounded-2xl border-2 border-ink bg-card object-cover",
          className
        )}
      />
    )
  }
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden
      className={cn("drop-shadow-[0_2px_0_rgb(34_48_77/0.18)]", className)}
    >
      <path
        d="M24 3 41 9v14c0 11-7.4 18.6-17 22C14.4 41.6 7 34 7 23V9z"
        fill="#ffd95a"
        stroke="#22304d"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 8.5 36 13v10c0 8-5.1 13.7-12 16.5C17.1 36.7 12 31 12 23V13z"
        fill="#ffffff"
        stroke="#22304d"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m24 15.5 9.5 4.5-9.5 4.5-9.5-4.5z"
        fill="#22304d"
        strokeLinejoin="round"
      />
      <path
        d="M18 22.5v4.3c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.3"
        fill="none"
        stroke="#22304d"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M33.5 20v5.5"
        stroke="#ff8db4"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="33.5" cy="27" r="1.8" fill="#ff8db4" />
    </svg>
  )
}
