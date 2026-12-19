"use client"

import Link from "next/link"
import { useSyncExternalStore } from "react"
import { AuthForm } from "./auth-form"

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}
const snapshot = () => window.location.hash
const serverSnapshot = () => null

export function ConfirmForm() {
  const hash = useSyncExternalStore<string | null>(subscribe, snapshot, serverSnapshot)
  if (hash === null) return <p role="status">Abrindo link…</p>
  const params = new URLSearchParams(hash.slice(1))
  const token = params.get("token_hash")
  const mode = params.get("type")
  if (!token || (mode !== "email" && mode !== "recovery")) {
    return <><h1 className="mb-4 text-2xl">Link incompleto</h1><Link className="underline" href="/login">Voltar para o login</Link></>
  }
  return <AuthForm key={hash} mode={mode} token={token} />
}
