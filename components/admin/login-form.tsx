"use client"

import * as React from "react"
import { RiLock2Line } from "@remixicon/react"

import { login, type LoginState } from "@/app/admin/actions/auth"
import { Button } from "@/components/ui/button"
import { Field, TextInput } from "@/components/ui/field"

export function LoginForm() {
  const [state, action, pending] = React.useActionState<LoginState, FormData>(
    login,
    { error: null }
  )
  return (
    <form action={action} className="flex flex-col gap-4">
      <Field label="Admin password" error={state.error ?? undefined}>
        <TextInput
          type="password"
          name="password"
          autoComplete="current-password"
          required
          autoFocus
        />
      </Field>
      <Button type="submit" variant="ink" size="lg" disabled={pending}>
        <RiLock2Line />
        {pending ? "Signing in" : "Sign in"}
      </Button>
    </form>
  )
}
