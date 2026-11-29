"use client"

import * as React from "react"

import type { Department } from "@/lib/config/schema"

const CHANGE = "dpb:department"

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange)
  window.addEventListener(CHANGE, onChange)
  return () => {
    window.removeEventListener("popstate", onChange)
    window.removeEventListener(CHANGE, onChange)
  }
}

const readParam = () => new URLSearchParams(window.location.search).get("d")

/**
 * The picked department lives in `?d=`, so an org can share a link that
 * opens straight to its own frames. The server renders the first department.
 */
export function useDepartmentParam(departments: readonly Department[]) {
  const param = React.useSyncExternalStore(subscribe, readParam, () => null)
  const deptId =
    param && departments.some((d) => d.id === param)
      ? param
      : (departments[0]?.id ?? "")

  const change = React.useCallback((id: string) => {
    const url = new URL(window.location.href)
    url.searchParams.set("d", id)
    window.history.replaceState(null, "", url)
    window.dispatchEvent(new Event(CHANGE))
  }, [])

  return [deptId, change] as const
}
