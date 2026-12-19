import { cache } from "react"
import { connection } from "next/server"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

export const account = cache(async () => {
  await connection()
  const client = await createClient()
  const { data, error } = await client.auth.getUser()
  if (error || !data.user) redirect("/login")
  const user = data.user
  const { data: profile } = await client.from("profiles").select("full_name").eq("id", user.id).maybeSingle()
  const candidates = [profile?.full_name, user.user_metadata?.full_name, user.email?.split("@")[0]]
  for (const value of candidates) {
    if (typeof value === "string" && value.trim()) return value.trim()
  }
  return "Visitante"
})
