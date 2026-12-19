import { Suspense } from "react"
import Link from "next/link"
import { connection } from "next/server"
import { AuthShell } from "@/components/auth/auth-shell"
import { AuthForm } from "@/components/auth/auth-form"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Redefinir senha", robots: { index: false } }
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

async function Reset({ searchParams }: Props) {
  await connection()
  const { invalid } = await searchParams
  if (!invalid) {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.getUser()
    if (!error && data.user) {
      return <AuthForm mode="recovery" sessionUserId={data.user.id} />
    }
  }
  return (
    <>
      <h1 className="text-2xl font-semibold">Não foi possível validar o link</h1>
      <p className="my-4">Solicite um novo e-mail e abra o link no mesmo navegador e dispositivo em que fez o pedido.</p>
      <Link className="text-primary underline" href="/forgot-password">Pedir novo link</Link>
    </>
  )
}

export default function Page(props: Props) {
  return (
    <AuthShell>
      <Suspense fallback={<p role="status">Verificando seu acesso…</p>}>
        <Reset {...props} />
      </Suspense>
    </AuthShell>
  )
}
