import Link from "next/link"
import { Sparkles } from "lucide-react"
import { account } from "../account"

export const metadata = { title: "Sugestões de looks" }

export default async function Page() {
  await account()
  return (
    <section className="rounded-3xl border bg-card p-7 sm:p-12">
      <Sparkles size={32} className="mb-6 text-primary" />
      <p className="text-sm font-medium text-muted-foreground">Em desenvolvimento</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Sugestões de looks</h1>
      <p className="mt-3 text-muted-foreground">Você receberá combinações de peças para o clima do dia.</p>
      <Link href="/dashboard" className="mt-8 inline-block font-medium text-primary hover:underline">Voltar ao início</Link>
    </section>
  )
}
