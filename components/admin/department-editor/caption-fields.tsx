"use client"

import * as React from "react"

import { Field, TextArea, TextInput } from "@/components/ui/field"
import { PLACEHOLDERS } from "@/lib/caption"
import type { Caption } from "@/lib/config/schema"

/** Title, body (with placeholder buttons) and hashtags for one caption. */
export function CaptionFields({
  caption,
  onChange,
}: {
  caption: Caption
  onChange: (caption: Caption) => void
}) {
  const bodyRef = React.useRef<HTMLTextAreaElement>(null)
  const [tags, setTags] = React.useState(caption.hashtags.join(" "))

  function insert(token: string) {
    const area = bodyRef.current
    const start = area?.selectionStart ?? caption.body.length
    const end = area?.selectionEnd ?? start
    const body = caption.body.slice(0, start) + token + caption.body.slice(end)
    onChange({ ...caption, body })
    requestAnimationFrame(() => {
      area?.focus()
      area?.setSelectionRange(start + token.length, start + token.length)
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <Field label="Caption title" hint="Pasted in bold at the top">
        <TextInput
          value={caption.title}
          maxLength={160}
          onChange={(e) => onChange({ ...caption, title: e.target.value })}
        />
      </Field>
      <div>
        <Field label="Caption text">
          <TextArea
            ref={bodyRef}
            value={caption.body}
            maxLength={4000}
            className="min-h-48"
            onChange={(e) => onChange({ ...caption, body: e.target.value })}
          />
        </Field>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-ink-soft">
            Insert
          </span>
          {PLACEHOLDERS.map((p) => (
            <button
              key={p.token}
              type="button"
              onClick={() => insert(p.token)}
              className="rounded-full border-2 border-line bg-sun-soft px-2.5 py-0.5 text-xs font-semibold hover:border-ink"
              title={`Inserts ${p.token}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <Field
        label="Hashtags"
        hint="Separate with spaces or commas. # is added for you."
      >
        <TextInput
          value={tags}
          onChange={(e) => {
            setTags(e.target.value)
            onChange({
              ...caption,
              hashtags: e.target.value
                .split(/[\s,]+/)
                .map((t) => t.trim())
                .filter(Boolean)
                .slice(0, 30),
            })
          }}
        />
      </Field>
    </div>
  )
}
