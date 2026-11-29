"use client"

import { RiAddLine, RiCloseLine } from "@remixicon/react"

import { Button } from "@/components/ui/button"
import { Chip, TextInput } from "@/components/ui/field"
import { Sticker } from "@/components/ui/sticker"
import {
  YEAR_LABELS,
  YEARS,
  type Program,
  type Year,
} from "@/lib/config/schema"

export function ProgramsSection({
  programs,
  onChange,
}: {
  programs: Program[]
  onChange: (programs: Program[]) => void
}) {
  const edit = (i: number, patch: Partial<Program>) =>
    onChange(programs.map((p, j) => (j === i ? { ...p, ...patch } : p)))

  const toggleYear = (i: number, year: Year) => {
    const years = programs[i].years
    edit(i, {
      years: years.includes(year)
        ? years.filter((y) => y !== year)
        : YEARS.filter((y) => y === year || years.includes(y)),
    })
  }

  return (
    <Sticker
      title="Programs"
      hint="Students pick one. Turn off the year levels that don't offer it."
    >
      <ul className="flex flex-col gap-3">
        {programs.map((program, i) => (
          <li
            key={i}
            className="rounded-2xl border-2 border-line bg-paper/60 p-3"
          >
            <div className="flex items-start gap-2">
              <div className="grid flex-1 gap-2 sm:grid-cols-[8rem_1fr]">
                <TextInput
                  value={program.abbr}
                  onChange={(e) => edit(i, { abbr: e.target.value })}
                  placeholder="BSIT"
                  maxLength={16}
                  aria-label="Short name"
                  className="font-display font-bold"
                />
                <TextInput
                  value={program.name}
                  onChange={(e) => edit(i, { name: e.target.value })}
                  placeholder="BS in Information Technology"
                  maxLength={120}
                  aria-label="Full name"
                />
              </div>
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label={`Remove ${program.abbr || "program"}`}
                onClick={() => onChange(programs.filter((_, j) => j !== i))}
              >
                <RiCloseLine />
              </Button>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-ink-soft">
                Open to
              </span>
              {YEARS.map((y) => (
                <Chip
                  key={y}
                  selected={program.years.includes(y)}
                  onClick={() => toggleYear(i, y)}
                  className="px-3 py-1 text-xs"
                >
                  {YEAR_LABELS[y]}
                </Chip>
              ))}
            </div>
          </li>
        ))}
      </ul>
      {programs.length === 0 && (
        <p className="rounded-2xl bg-sun-soft px-4 py-3 text-sm">
          No programs yet. Captions will leave the program blank.
        </p>
      )}
      <Button
        className="mt-3"
        size="sm"
        disabled={programs.length >= 40}
        onClick={() =>
          onChange([...programs, { abbr: "", name: "", years: [...YEARS] }])
        }
      >
        <RiAddLine />
        Add program
      </Button>
    </Sticker>
  )
}
