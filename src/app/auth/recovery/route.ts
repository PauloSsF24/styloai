import { NextResponse, type NextRequest } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code")
  let verified = false
  if (code) {
    try {
      const supabase = await createClient()
      const { data, error } = await supabase.auth.exchangeCodeForSession(code)
      verified = !error && !!data.session && !!data.user
    } catch {
      verified = false
    }
  }
  const destination = verified ? "/reset-password" : "/reset-password?invalid=1"
  const response = NextResponse.redirect(new URL(destination, request.url), 303)
  response.headers.set("Cache-Control", "private, no-store")
  response.headers.set("Referrer-Policy", "no-referrer")
  return response
}
