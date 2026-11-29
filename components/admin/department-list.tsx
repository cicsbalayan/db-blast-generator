"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  RiAddLine,
  RiArrowDownLine,
  RiArrowUpLine,
  RiEyeLine,
  RiEyeOffLine,
  RiPencilLine,
} from "@remixicon/react"

import {
  createDepartment,
  deleteDepartment,
  moveDepartment,
  setDepartmentVisible,
} from "@/app/admin/actions/departments"
import { ConfirmButton } from "@/components/admin/confirm-button"
import { StatusNote } from "@/components/admin/status-note"
import { useAction } from "@/components/admin/use-action"
import { DeptBadge } from "@/components/generator/department-picker"
import { Button, buttonVariants } from "@/components/ui/button"
import { Field, TextInput } from "@/components/ui/field"
import { Sticker } from "@/components/ui/sticker"
import type { Department } from "@/lib/config/schema"
import { cn } from "@/lib/utils"

type Row = Pick<Department, "id" | "label" | "name" | "logo" | "colors"> & {
  frames: number
  programs: number
  visible: boolean
}

export function DepartmentList({ departments }: { departments: Row[] }) {
  const { pending, status, run } = useAction()

  return (
    <div className="mt-6 flex flex-col gap-4">
      <StatusNote status={status} />
      {departments.length === 0 && (
        <p className="rounded-2xl bg-sun-soft px-4 py-3">
          No departments yet. Add the first one below.
        </p>
      )}
      <ul className="flex flex-col gap-3">
        {departments.map((dept, i) => (
          <li
            key={dept.id}
            className={cn(
              "flex flex-wrap items-center gap-3 sticker p-3 sm:p-4",
              !dept.visible && "border-dashed bg-paper"
            )}
          >
            <DeptBadge
              dept={dept}
              className={cn(
                "size-12 shrink-0 text-xs",
                !dept.visible && "opacity-50 grayscale"
              )}
            />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 font-display text-lg leading-tight font-bold">
                {dept.label}
                {!dept.visible && (
                  <span className="rounded-full bg-ink px-2 py-0.5 text-xs text-white">
                    Hidden
                  </span>
                )}
              </p>
              <p className="truncate text-sm text-ink-soft">{dept.name}</p>
              <p className="mt-0.5 text-xs text-ink-faint">
                {dept.programs} program{dept.programs === 1 ? "" : "s"} shown,{" "}
                {dept.frames} frame{dept.frames === 1 ? "" : "s"}
              </p>
            </div>
            <div className="flex w-full items-center gap-1.5 sm:w-auto">
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label={`Move ${dept.label} up`}
                disabled={pending || i === 0}
                onClick={() =>
                  run(() => moveDepartment(dept.id, -1), {
                    success: "Order updated",
                  })
                }
              >
                <RiArrowUpLine />
              </Button>
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label={`Move ${dept.label} down`}
                disabled={pending || i === departments.length - 1}
                onClick={() =>
                  run(() => moveDepartment(dept.id, 1), {
                    success: "Order updated",
                  })
                }
              >
                <RiArrowDownLine />
              </Button>
              <span className="flex-1 sm:hidden" />
              <Button
                size="sm"
                variant="ghost"
                disabled={pending}
                aria-label={`${dept.visible ? "Hide" : "Show"} ${dept.label} on the site`}
                onClick={() =>
                  run(() => setDepartmentVisible(dept.id, !dept.visible), {
                    success: dept.visible
                      ? `${dept.label} is now hidden from the site`
                      : `${dept.label} is now shown on the site`,
                  })
                }
              >
                {dept.visible ? <RiEyeOffLine /> : <RiEyeLine />}
                {dept.visible ? "Hide" : "Show"}
              </Button>
              <ConfirmButton
                label="Delete"
                disabled={pending}
                onConfirm={() =>
                  run(() => deleteDepartment(dept.id), {
                    success: `${dept.label} was deleted`,
                  })
                }
              />
              <Link
                href={`/admin/departments/${dept.id}`}
                className={cn(buttonVariants({ variant: "ink", size: "sm" }))}
              >
                <RiPencilLine />
                Edit
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <NewDepartment />
    </div>
  )
}

function NewDepartment() {
  const router = useRouter()
  const { pending, status, run } = useAction()
  const [label, setLabel] = React.useState("")
  const [name, setName] = React.useState("")

  return (
    <Sticker title="Add a department" className="mt-2">
      <form
        className="grid gap-3 sm:grid-cols-[10rem_1fr_auto] sm:items-end"
        onSubmit={(event) => {
          event.preventDefault()
          run(() => createDepartment({ label, name }), {
            success: "Department added",
            onSuccess: (data) => {
              if (data?.id) router.push(`/admin/departments/${data.id}`)
            },
          })
        }}
      >
        <Field label="Short name" hint="Shown on its tab, e.g. CABE">
          <TextInput
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            maxLength={16}
            required
          />
        </Field>
        <Field label="Full name" hint="e.g. College of Arts and Sciences">
          <TextInput
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={120}
            required
          />
        </Field>
        <Button
          type="submit"
          variant="ink"
          disabled={pending}
          className="sm:mb-5"
        >
          <RiAddLine />
          Add
        </Button>
      </form>
      <StatusNote status={status} className="mt-2" />
    </Sticker>
  )
}
