"use client"

import {
  RiAddLine,
  RiCloseLine,
  RiEyeLine,
  RiEyeOffLine,
} from "@remixicon/react"

import { Button } from "@/components/ui/button"
import { Chip, TextInput } from "@/components/ui/field"
import { Sticker } from "@/components/ui/sticker"
import { cn } from "@/lib/utils"
import {
  YEAR_LABELS,
  YEARS,
  type Program,
  type Year,
} from "@/lib/config/schema"

export function ProgramsSection({
  programs,
  asked,
  onChange,
}: {
  programs: Program[]
  /** Whether students are asked for their program at all. */
  asked: boolean
  onChange: (programs: Program[]) => void
}) {
  const shown = programs.filter((p) => p.visible).length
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
      hint={`Students pick one. ${shown} of ${programs.length} shown. Hide a program to keep it without offering it.`}
    >
      {!asked && (
        <p className="mb-3 rounded-2xl bg-sun-soft px-4 py-3 text-sm">
          Students aren&apos;t asked for their program, so this list is not
          shown. Turn it on under <strong>What students fill in</strong>.
        </p>
      )}
      <ul className="flex flex-col gap-3">
        {programs.map((program, i) => (
          <li
            key={i}
            className={cn(
              "rounded-2xl border-2 border-line p-3 transition-opacity",
              program.visible
                ? "bg-paper/60"
                : "border-dashed bg-card opacity-60"
            )}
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
                aria-pressed={!program.visible}
                aria-label={`${program.visible ? "Hide" : "Show"} ${program.abbr || "program"}`}
                title={
                  program.visible ? "Shown to students" : "Hidden from students"
                }
                onClick={() => edit(i, { visible: !program.visible })}
              >
                {program.visible ? <RiEyeLine /> : <RiEyeOffLine />}
              </Button>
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
              {!program.visible && (
                <span className="mr-1 rounded-full bg-ink px-2 py-0.5 text-xs font-semibold text-white">
                  Hidden
                </span>
              )}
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
          onChange([
            ...programs,
            { abbr: "", name: "", years: [...YEARS], visible: true },
          ])
        }
      >
        <RiAddLine />
        Add program
      </Button>
    </Sticker>
  )
}
