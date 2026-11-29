"use client"

import { Chip } from "@/components/ui/field"
import { Sticker } from "@/components/ui/sticker"
import { Switch } from "@/components/ui/switch"
import { captionsUse } from "@/lib/caption"
import {
  YEAR_LABELS,
  YEARS,
  type Ask,
  type Department,
  type Year,
} from "@/lib/config/schema"

/** Which "About you" questions students answer, and which year levels exist. */
export function QuestionsSection({
  dept,
  update,
}: {
  dept: Department
  update: (patch: Partial<Department>) => void
}) {
  const ask = dept.ask
  const setAsk = (patch: Partial<Ask>) => update({ ask: { ...ask, ...patch } })

  const usesName = captionsUse(dept, ["{name}", "[Full Name]"])
  const usesYear =
    captionsUse(dept, ["{year}"]) || Object.keys(dept.yearly).length > 0
  const usesProgram =
    captionsUse(dept, ["{program}", "{abbr}"]) || dept.tagProgram

  const toggleYear = (year: Year) => {
    const on = dept.yearLevels.includes(year)
    if (on && dept.yearLevels.length === 1) return
    update({
      yearLevels: on
        ? dept.yearLevels.filter((y) => y !== year)
        : YEARS.filter((y) => y === year || dept.yearLevels.includes(y)),
    })
  }

  const note = (used: boolean, yes: string, no: string) =>
    used ? yes : <span className="text-[#9a6400]">{no}</span>

  return (
    <Sticker
      title="What students fill in"
      hint="Turn off what this department doesn't need. Hidden questions are left out of the caption."
    >
      <div className="flex flex-col gap-4">
        <Switch
          checked={ask.name}
          onChange={(name) => setAsk({ name })}
          label="Ask for their name"
          hint={note(
            usesName,
            "Your caption includes their name.",
            "Your captions don't use their name. It would only show under the preview."
          )}
        />
        <div>
          <Switch
            checked={ask.year}
            onChange={(year) => setAsk({ year })}
            label="Ask for their year level"
            hint={note(
              usesYear,
              "Used by your caption or year-level captions.",
              "Your captions don't mention the year level."
            )}
          />
          {ask.year && (
            <div className="mt-2.5 ml-15 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-ink-soft">
                Offer
              </span>
              {YEARS.map((y) => (
                <Chip
                  key={y}
                  selected={dept.yearLevels.includes(y)}
                  onClick={() => toggleYear(y)}
                  className="px-3 py-1 text-xs"
                >
                  {YEAR_LABELS[y]}
                </Chip>
              ))}
            </div>
          )}
        </div>
        <Switch
          checked={ask.program}
          onChange={(program) => setAsk({ program })}
          label="Ask for their program"
          hint={note(
            usesProgram,
            "Used by your caption or the program hashtag.",
            "Your captions don't use the program."
          )}
        />
      </div>
    </Sticker>
  )
}
