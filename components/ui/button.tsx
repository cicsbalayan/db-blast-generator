import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-2 font-display font-semibold whitespace-nowrap transition-[transform,box-shadow,background-color] select-none active:translate-y-0.5 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.15em]",
  {
    variants: {
      variant: {
        dept: "border-ink dept-gradient text-dept-ink shadow-sticker hover:-translate-y-0.5 hover:shadow-lift active:shadow-none",
        ink: "border-ink bg-ink text-white shadow-sticker hover:-translate-y-0.5 hover:shadow-lift active:shadow-none",
        paper:
          "border-ink bg-card text-ink shadow-sticker hover:-translate-y-0.5 hover:bg-sun-soft hover:shadow-lift active:shadow-none",
        ghost:
          "border-transparent text-ink-soft hover:bg-ink/5 hover:text-ink active:bg-ink/10",
        danger:
          "border-danger bg-card text-danger hover:bg-danger-soft active:bg-danger-soft",
      },
      size: {
        sm: "h-9 px-3.5 text-sm",
        md: "h-11 px-5 text-base",
        lg: "h-13 px-6 text-lg",
        icon: "size-11 text-base",
        "icon-sm": "size-9 text-sm",
      },
    },
    defaultVariants: { variant: "paper", size: "md" },
  }
)

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
