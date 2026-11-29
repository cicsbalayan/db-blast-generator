"use client"

import * as React from "react"

import { CaptionFields } from "@/components/admin/department-editor/caption-fields"
import { Button } from "@/components/ui/button"
import { Chip, Field, TextInput } from "@/components/ui/field"
import { Sticker } from "@/components/ui/sticker"
import { buildCaption, programsForYear } from "@/lib/caption"
import {
  YEAR_LABELS,
  type Department,
  type Site,
  type Year,
} from "@/lib/config/schema"

type Tab = "all" | Year

export function CaptionSection({
  dept,
  site,
  update,
}: {
  dept: Department
  site: Site
  update: (patch: Partial<Department>) => void
}) {
  const [chosenTab, setTab] = React.useState<Tab>("all")
  const { ask, yearLevels } = dept
  // Year-level captions only apply when students pick an offered year.
  const tab: Tab =
    ask.year && (chosenTab === "all" || yearLevels.includes(chosenTab))
      ? chosenTab
      : "all"
  const custom = tab === "all" ? null : dept.yearly[tab]
  const editing = tab === "all" ? dept.caption : custom

  const previewYear: Year | null = ask.year
    ? tab === "all"
      ? yearLevels[0]
      : tab
    : null
  const preview = buildCaption({
    site,
    department: dept,
    name: ask.name ? "Juan Dela Cruz" : null,
    year: previewYear,
    program: ask.program ? programsForYear(dept, previewYear)[0] : undefined,
  })

  function setYearly(year: Year, caption: Department["caption"] | null) {
    const yearly = { ...dept.yearly }
    if (caption) yearly[year] = caption
    else delete yearly[year]
    update({ yearly })
  }

  return (
    <Sticker
      title="Caption"
      hint="Use a different caption for a year level when it should say something special."
    >
      {ask.year ? (
        <div className="-mx-1 mb-4 no-scrollbar flex gap-1.5 overflow-x-auto px-1 pb-1">
          <Chip selected={tab === "all"} onClick={() => setTab("all")}>
            Every year
          </Chip>
          {yearLevels.map((y) => (
            <Chip key={y} selected={tab === y} onClick={() => setTab(y)}>
              {YEAR_LABELS[y]}
              {dept.yearly[y] && " ★"}
            </Chip>
          ))}
        </div>
      ) : (
        <p className="mb-4 rounded-2xl bg-paper px-4 py-3 text-sm">
          Students aren&apos;t asked for a year level, so everyone gets this
          caption.
        </p>
      )}

      {editing ? (
        <>
          <CaptionFields
            key={tab}
            caption={editing}
            onChange={(caption) =>
              tab === "all" ? update({ caption }) : setYearly(tab, caption)
            }
          />
          {tab !== "all" && (
            <Button
              className="mt-3"
              size="sm"
              variant="ghost"
              onClick={() => setYearly(tab, null)}
            >
              Use the every-year caption for {YEAR_LABELS[tab]} year instead
            </Button>
          )}
        </>
      ) : (
        <div className="rounded-2xl bg-paper px-4 py-3">
          <p className="text-sm">
            {YEAR_LABELS[tab as Year]} year students get the every-year caption.
          </p>
          <Button
            className="mt-2"
            size="sm"
            onClick={() => setYearly(tab as Year, { ...dept.caption })}
          >
            Write a {YEAR_LABELS[tab as Year]} year caption
          </Button>
        </div>
      )}

      <h3 className="mt-6 mb-2 font-display text-base font-bold">
        {previewYear
          ? `Preview for a ${YEAR_LABELS[previewYear]} year student`
          : "Preview"}
      </h3>
      <div className="rounded-xl border-2 border-line ruled px-4 pt-3 pb-4 text-[0.95rem] leading-7 whitespace-pre-line">
        {preview.title && (
          <strong className="font-display">{preview.title}</strong>
        )}
        {preview.title && "\n"}
        {preview.segments.map((s, i) =>
          s.filled ? (
            <strong key={i} className="rounded bg-dept-soft px-0.5">
              {s.text}
            </strong>
          ) : (
            <span key={i}>{s.text}</span>
          )
        )}
        {preview.hashtags.length > 0 && (
          <span className="mt-1 block font-semibold text-dept-deep">
            {preview.hashtags.join(" ")}
          </span>
        )}
      </div>

      <h3 className="mt-6 mb-2 font-display text-base font-bold">
        Caption details
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Campus" hint={`Leave blank to use "${site.campus}"`}>
          <TextInput
            value={dept.campus}
            maxLength={160}
            onChange={(e) => update({ campus: e.target.value })}
          />
        </Field>
        <Field label="Event" hint={`Leave blank to use "${site.event}"`}>
          <TextInput
            value={dept.event}
            maxLength={200}
            onChange={(e) => update({ event: e.target.value })}
          />
        </Field>
      </div>
      <label className="mt-4 flex items-start gap-2.5">
        <input
          type="checkbox"
          checked={dept.tagProgram}
          onChange={(e) => update({ tagProgram: e.target.checked })}
          className="mt-1 size-4 accent-ink"
        />
        <span className="text-sm">
          Add a hashtag for the student&apos;s program, like{" "}
          <strong>#{dept.programs[0]?.abbr || "BSIT"}</strong>
        </span>
      </label>
    </Sticker>
  )
}
