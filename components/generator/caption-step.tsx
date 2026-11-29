"use client"

import { RiCheckLine, RiFileCopyLine } from "@remixicon/react"

import { Button } from "@/components/ui/button"
import { Sticker } from "@/components/ui/sticker"
import type { GeneratedCaption } from "@/lib/caption"

export function CaptionStep({
  step,
  caption,
  copied,
  onCopy,
}: {
  step: number
  caption: GeneratedCaption
  copied: boolean
  onCopy: () => void
}) {
  return (
    <Sticker
      step={step}
      title="Your caption"
      hint="Paste it under your DP post."
      action={
        <Button
          size="sm"
          variant={copied ? "ink" : "paper"}
          onClick={onCopy}
          aria-live="polite"
        >
          {copied ? <RiCheckLine /> : <RiFileCopyLine />}
          {copied ? "Copied" : "Copy"}
        </Button>
      }
    >
      <div className="relative rounded-xl border-2 border-line ruled px-4 pt-3 pb-4 leading-7">
        <span
          aria-hidden
          className="absolute inset-y-0 left-3 w-px bg-bubblegum/50"
        />
        <div className="pl-3">
          {caption.title && (
            <p className="font-display text-lg leading-7 font-bold">
              {caption.title}
            </p>
          )}
          <p className="text-[0.95rem] leading-7 whitespace-pre-line text-ink">
            {caption.segments.map((segment, i) =>
              segment.filled ? (
                <strong
                  key={i}
                  className="rounded bg-dept-soft px-0.5 font-bold"
                >
                  {segment.text}
                </strong>
              ) : (
                <span key={i}>{segment.text}</span>
              )
            )}
          </p>
          {caption.hashtags.length > 0 && (
            <p className="mt-1 text-[0.95rem] leading-7 font-semibold break-words text-dept-deep">
              {caption.hashtags.join(" ")}
            </p>
          )}
        </div>
      </div>
    </Sticker>
  )
}
