import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request })
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(items, headers?: Record<string, string>) {
          for (const { name, value } of items) request.cookies.set(name, value)
          response = NextResponse.next({ request })
          for (const { name, value, options } of items) {
            response.cookies.set(name, value, options)
          }
          for (const [name, value] of Object.entries(headers ?? {})) {
            response.headers.set(name, value)
          }
        },
      },
    }
  )
  await supabase.auth.getClaims()
  response.headers.set("Cache-Control", "private, no-store")
  return response
}

export const config = { matcher: ["/dashboard/:path*", "/login", "/register", "/weather/:path*", "/closet/:path*", "/outfits/:path*", "/favorites/:path*", "/history/:path*", "/settings/:path*"] }
