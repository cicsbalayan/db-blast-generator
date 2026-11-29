"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  RiBuilding2Line,
  RiImage2Line,
  RiSettings3Line,
} from "@remixicon/react"

import { cn } from "@/lib/utils"

const LINKS = [
  { href: "/admin", label: "Departments", icon: RiBuilding2Line },
  { href: "/admin/frames", label: "Frames", icon: RiImage2Line },
  { href: "/admin/site", label: "Site", icon: RiSettings3Line },
]

export function AdminNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Admin" className="-mx-4 no-scrollbar overflow-x-auto px-4">
      <ul className="flex gap-2">
        {LINKS.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/admin"
              ? pathname === "/admin" ||
                pathname.startsWith("/admin/departments")
              : pathname.startsWith(href)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-1.5 rounded-t-2xl border-2 border-b-0 px-4 py-2 font-display font-semibold whitespace-nowrap transition-colors",
                  active
                    ? "border-ink bg-card text-ink"
                    : "border-transparent text-ink-soft hover:bg-card/60 hover:text-ink"
                )}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
