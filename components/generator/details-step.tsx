"use client"

import { Chip, Field, TextInput } from "@/components/ui/field"
import { Sticker } from "@/components/ui/sticker"
import {
  YEAR_LABELS,
  type Ask,
  type Program,
  type Year,
} from "@/lib/config/schema"
import { cn } from "@/lib/utils"

export function DetailsStep({
  step,
  ask,
  name,
  year,
  yearLevels,
  programs,
  programAbbr,
  onNameChange,
  onYearChange,
  onProgramChange,
}: {
  step: number
  ask: Ask
  name: string
  year: Year
  yearLevels: readonly Year[]
  programs: readonly Program[]
  programAbbr: string | undefined
  onNameChange: (value: string) => void
  onYearChange: (value: Year) => void
  onProgramChange: (abbr: string) => void
}) {
  return (
    <Sticker step={step} title="About you" hint="These fill in your caption.">
      <div className="flex flex-col gap-4">
        {ask.name && (
          <Field label="Full name">
            <TextInput
              value={name}
              onChange={(event) => onNameChange(event.target.value)}
              placeholder="Juan Dela Cruz"
              autoComplete="name"
              maxLength={80}
            />
          </Field>
        )}

        {ask.year && yearLevels.length > 1 && (
          <fieldset>
            <legend className="font-display text-sm font-semibold">
              Year level
            </legend>
            <div className="mt-1.5 grid grid-cols-4 gap-2">
              {yearLevels.map((y) => (
                <Chip
                  key={y}
                  selected={y === year}
                  onClick={() => onYearChange(y)}
                >
                  {YEAR_LABELS[y]}
                </Chip>
              ))}
            </div>
          </fieldset>
        )}

        {ask.program && (
          <fieldset>
            <legend className="font-display text-sm font-semibold">
              Program
            </legend>
            {programs.length === 0 ? (
              <p className="mt-1.5 rounded-2xl bg-sun-soft px-3.5 py-2.5 text-sm">
                No programs are listed for this year level.
              </p>
            ) : programs.length <= 4 ? (
              <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
                {programs.map((program) => {
                  const selected = program.abbr === programAbbr
                  return (
                    <button
                      key={program.abbr}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onProgramChange(program.abbr)}
                      className={cn(
                        "rounded-2xl border-2 px-3.5 py-2.5 text-left transition-[background-color,border-color,transform] active:translate-y-0.5",
                        selected
                          ? "border-ink bg-dept-soft shadow-sticker"
                          : "border-line bg-card hover:border-ink-faint"
                      )}
                    >
                      <span className="block font-display font-bold">
                        {program.abbr}
                      </span>
                      <span className="block text-sm leading-snug text-ink-soft">
                        {program.name}
                      </span>
                    </button>
                  )
                })}
              </div>
            ) : (
              // Many programs: compact chips, with the full name spelled out below.
              <>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {programs.map((program) => (
                    <Chip
                      key={program.abbr}
                      selected={program.abbr === programAbbr}
                      onClick={() => onProgramChange(program.abbr)}
                      title={program.name}
                    >
                      {program.abbr}
                    </Chip>
                  ))}
                </div>
                <p className="mt-2.5 rounded-2xl bg-dept-soft px-3.5 py-2 text-sm font-semibold">
                  {programs.find((p) => p.abbr === programAbbr)?.name}
                </p>
              </>
            )}
          </fieldset>
        )}
      </div>
    </Sticker>
  )
}
