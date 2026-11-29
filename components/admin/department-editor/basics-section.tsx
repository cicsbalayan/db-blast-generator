"use client"

import { setDepartmentLogo } from "@/app/admin/actions/departments"
import { LogoField } from "@/components/admin/logo-field"
import { DeptBadge } from "@/components/generator/department-picker"
import { Field, TextArea, TextInput } from "@/components/ui/field"
import { Sticker } from "@/components/ui/sticker"
import { COLOR_PRESETS } from "@/lib/config/presets"
import type { Department } from "@/lib/config/schema"
import { cn } from "@/lib/utils"

export function BasicsSection({
  dept,
  update,
  onLogo,
}: {
  dept: Department
  update: (patch: Partial<Department>) => void
  onLogo: (logo: string | null) => void
}) {
  const setColor = (i: number, value: string) => {
    const colors = [...dept.colors] as Department["colors"]
    colors[i] = value
    update({ colors })
  }

  return (
    <Sticker title="Look and details">
      <div className="grid gap-4 sm:grid-cols-[10rem_1fr]">
        <Field label="Short name" hint="Shown on its tab">
          <TextInput
            value={dept.label}
            maxLength={16}
            onChange={(e) => update({ label: e.target.value })}
          />
        </Field>
        <Field label="Full name">
          <TextInput
            value={dept.name}
            maxLength={120}
            onChange={(e) => update({ name: e.target.value })}
          />
        </Field>
      </div>
      <div className="mt-4 grid gap-4">
        <Field label="Headline" hint="The big title students see first">
          <TextInput
            value={dept.title}
            maxLength={120}
            onChange={(e) => update({ title: e.target.value })}
          />
        </Field>
        <Field label="Short description">
          <TextArea
            value={dept.description}
            maxLength={400}
            className="min-h-20"
            onChange={(e) => update({ description: e.target.value })}
          />
        </Field>

        <div>
          <span className="font-display text-sm font-semibold">Colors</span>
          <div className="mt-1.5 flex flex-wrap items-center gap-3">
            {dept.colors.map((color, i) => (
              <label
                key={i}
                className="flex items-center gap-2 rounded-full border-2 border-line bg-card py-1 pr-3 pl-1"
              >
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(i, e.target.value)}
                  className="size-8 cursor-pointer rounded-full border-0 bg-transparent p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-2 [&::-webkit-color-swatch]:border-ink [&::-webkit-color-swatch-wrapper]:p-0"
                  aria-label={`Color ${i + 1}`}
                />
                <span className="font-mono text-xs text-ink-soft">{color}</span>
              </label>
            ))}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {COLOR_PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => update({ colors: preset.colors })}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border-2 border-line bg-card py-1 pr-3 pl-1 text-sm font-semibold hover:border-ink-faint"
                )}
              >
                <span
                  className="size-6 rounded-full border-2 border-ink"
                  style={{
                    backgroundImage: `linear-gradient(120deg, ${preset.colors.join(", ")})`,
                  }}
                />
                {preset.name}
              </button>
            ))}
          </div>
        </div>

        <LogoField
          preview={<DeptBadge dept={dept} className="size-14 text-xs" />}
          hasLogo={!!dept.logo}
          onUpload={(form) => setDepartmentLogo(dept.id, form)}
          onRemove={() => setDepartmentLogo(dept.id, null)}
          onChanged={onLogo}
        />
      </div>
    </Sticker>
  )
}
