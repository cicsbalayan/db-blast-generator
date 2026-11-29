"use client"

import * as React from "react"
import { RiSave3Line } from "@remixicon/react"

import { saveSite, setSiteLogo } from "@/app/admin/actions/site"
import { LogoField } from "@/components/admin/logo-field"
import { StatusNote } from "@/components/admin/status-note"
import { useAction } from "@/components/admin/use-action"
import { SiteLogo } from "@/components/site/logo"
import { Button } from "@/components/ui/button"
import { Field, TextInput } from "@/components/ui/field"
import { Sticker } from "@/components/ui/sticker"
import type { Site } from "@/lib/config/schema"

export function SiteForm({ initial }: { initial: Site }) {
  const [site, setSite] = React.useState(initial)
  const [saved, setSaved] = React.useState(initial)
  const { pending, status, run, clear } = useAction()
  const dirty = JSON.stringify(site) !== JSON.stringify(saved)

  const field = (key: keyof Omit<Site, "logo">) => ({
    value: site[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      clear()
      setSite((s) => ({ ...s, [key]: e.target.value }))
    },
  })

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault()
        run(() => saveSite(site), {
          success: "Saved. The site now shows these changes.",
          onSuccess: () => setSaved(site),
        })
      }}
    >
      <Sticker title="Name and logo">
        <div className="flex flex-col gap-4">
          <Field label="Site name" hint="Shown at the top of every page">
            <TextInput maxLength={80} required {...field("name")} />
          </Field>
          <Field
            label="Tagline"
            hint="Used as the description in search results and link previews"
          >
            <TextInput maxLength={160} {...field("tagline")} />
          </Field>
          <LogoField
            preview={<SiteLogo src={site.logo} className="size-14" />}
            hasLogo={!!site.logo}
            onUpload={(form) => setSiteLogo(form)}
            onRemove={() => setSiteLogo(null)}
            onChanged={(logo) => {
              setSite((s) => ({ ...s, logo }))
              setSaved((s) => ({ ...s, logo }))
            }}
          />
        </div>
      </Sticker>

      <Sticker
        title="Caption defaults"
        hint="Filled into {campus} and {event} unless a department sets its own."
      >
        <div className="flex flex-col gap-4">
          <Field label="Campus">
            <TextInput maxLength={160} {...field("campus")} />
          </Field>
          <Field label="Current event" hint="Also shown under the site name">
            <TextInput maxLength={200} {...field("event")} />
          </Field>
          <Field label="Footer note">
            <TextInput maxLength={200} {...field("footer")} />
          </Field>
        </div>
      </Sticker>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="ink" disabled={!dirty || pending}>
          <RiSave3Line />
          {pending ? "Saving" : "Save settings"}
        </Button>
        {status.kind === "idle" ? (
          dirty && (
            <p className="text-sm text-ink-soft">You have unsaved changes.</p>
          )
        ) : (
          <StatusNote status={status} />
        )}
      </div>
    </form>
  )
}
