"use client"

import { deptStyle } from "@/lib/color"
import type { Department } from "@/lib/config/schema"
import { cn } from "@/lib/utils"

/** A department's logo, or its initials on its own colours. */
export function DeptBadge({
  dept,
  className,
}: {
  dept: Pick<Department, "label" | "logo" | "colors">
  className?: string
}) {
  if (dept.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={dept.logo}
        alt=""
        className={cn(
          "rounded-full border-2 border-ink bg-card object-cover",
          className
        )}
      />
    )
  }
  return (
    <span
      aria-hidden
      style={deptStyle(dept.colors)}
      className={cn(
        "grid place-items-center rounded-full border-2 border-ink dept-gradient font-display leading-none font-bold text-dept-ink",
        className
      )}
    >
      {dept.label.slice(0, 4)}
    </span>
  )
}

export function DepartmentPicker({
  departments,
  activeId,
  onChange,
}: {
  departments: readonly Department[]
  activeId: string
  onChange: (id: string) => void
}) {
  if (departments.length < 2) return null
  return (
    <nav aria-label="Departments" className="-mx-4 sm:mx-0">
      <ul className="no-scrollbar flex snap-x gap-2.5 overflow-x-auto px-4 pt-1 pb-3 sm:flex-wrap sm:px-0">
        {departments.map((dept) => {
          const active = dept.id === activeId
          return (
            <li key={dept.id} className="snap-start">
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onChange(dept.id)}
                style={deptStyle(dept.colors)}
                className={cn(
                  "flex items-center gap-2 rounded-full border-2 border-ink py-1 pr-4 pl-1 font-display text-base font-bold whitespace-nowrap transition-[transform,background-color,box-shadow]",
                  active
                    ? "-rotate-2 bg-dept-soft shadow-lift"
                    : "bg-card shadow-sticker hover:-translate-y-0.5 hover:bg-dept-soft"
                )}
              >
                <DeptBadge dept={dept} className="size-9 text-[0.7rem]" />
                {dept.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
