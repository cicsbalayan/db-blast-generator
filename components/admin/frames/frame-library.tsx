"use client"

import * as React from "react"
import { RiPencilLine } from "@remixicon/react"

import { deleteFrame, updateFrame } from "@/app/admin/actions/frames"
import { ConfirmButton } from "@/components/admin/confirm-button"
import { AreaEditor } from "@/components/admin/frames/area-editor"
import { useSamplePhoto } from "@/components/admin/sample-photo"
import { StatusNote } from "@/components/admin/status-note"
import { useAction } from "@/components/admin/use-action"
import { FrameThumb } from "@/components/generator/frame-thumb"
import { Button } from "@/components/ui/button"
import { Field, TextInput } from "@/components/ui/field"
import { Sticker } from "@/components/ui/sticker"
import { useImage } from "@/hooks/use-image"
import type { ImageFrame } from "@/lib/config/schema"
import { BUILTIN_FRAMES } from "@/lib/dp/frames"

const PALETTE = {
  gradient: ["#9ad0ff", "#4b8cf5", "#5c4fd6"] as const,
  glow: "rgba(75, 140, 245, 0.5)",
}

type Usage = Record<string, string[]>

export function FrameLibrary({
  frames,
  usage,
}: {
  frames: ImageFrame[]
  usage: Usage
}) {
  const photo = useSamplePhoto()
  const [editing, setEditing] = React.useState<string | null>(null)
  const { pending, status, run } = useAction()

  return (
    <>
      <Sticker
        title="Your frames"
        hint="Uploaded frame images, shared by all departments."
      >
        <StatusNote status={status} className="mb-3" />
        {frames.length === 0 && (
          <p className="rounded-2xl bg-sun-soft px-4 py-3 text-sm">
            No frames uploaded yet.
          </p>
        )}
        <ul className="flex flex-col gap-3">
          {frames.map((frame) => (
            <li key={frame.id} className="rounded-2xl border-2 border-line p-3">
              {editing === frame.id ? (
                <FrameEditor frame={frame} onDone={() => setEditing(null)} />
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <FrameThumb
                    frame={{ kind: "image", ...frame }}
                    palette={PALETTE}
                    photo={photo}
                    className="size-20 shrink-0 rounded-xl border-2 border-ink sm:size-24"
                  />
                  <div className="min-w-0 flex-1 basis-40">
                    <p className="font-display text-lg leading-tight font-bold">
                      {frame.name}
                    </p>
                    <p className="text-sm text-ink-soft">
                      {usage[frame.id]?.length
                        ? `Used by ${usage[frame.id].join(", ")}`
                        : "Not used by any department yet"}
                    </p>
                  </div>
                  <div className="flex w-full justify-end gap-2 sm:w-auto">
                    <Button
                      size="sm"
                      onClick={() => setEditing(frame.id)}
                      disabled={pending}
                    >
                      <RiPencilLine />
                      Edit
                    </Button>
                    <ConfirmButton
                      label="Delete"
                      disabled={pending}
                      onConfirm={() =>
                        run(() => deleteFrame(frame.id), {
                          success: `${frame.name} was deleted`,
                        })
                      }
                    />
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </Sticker>

      <Sticker
        title="Built-in frames"
        hint="Drawn in each department's colors. Always available, nothing to upload."
      >
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {BUILTIN_FRAMES.map((frame) => (
            <li
              key={frame.id}
              className="rounded-2xl border-2 border-line p-1.5"
            >
              <FrameThumb
                frame={frame}
                palette={PALETTE}
                photo={photo}
                className="rounded-xl"
              />
              <p className="mt-1 px-1 font-display text-sm font-semibold">
                {frame.name}
              </p>
            </li>
          ))}
        </ul>
      </Sticker>
    </>
  )
}

function FrameEditor({
  frame,
  onDone,
}: {
  frame: ImageFrame
  onDone: () => void
}) {
  const image = useImage(frame.src)
  const [name, setName] = React.useState(frame.name)
  const [area, setArea] = React.useState(frame.area)
  const { pending, status, run } = useAction()

  return (
    <div className="flex flex-col gap-4">
      <AreaEditor frameImage={image} area={area} onChange={setArea} />
      <Field label="Frame name" className="max-w-sm">
        <TextInput
          value={name}
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
        />
      </Field>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="ink"
          disabled={pending || !name.trim()}
          onClick={() =>
            run(() => updateFrame({ id: frame.id, name, area }), {
              success: "Frame saved",
              onSuccess: onDone,
            })
          }
        >
          {pending ? "Saving" : "Save frame"}
        </Button>
        <Button variant="ghost" onClick={onDone} disabled={pending}>
          Cancel
        </Button>
        <StatusNote status={status} />
      </div>
    </div>
  )
}
