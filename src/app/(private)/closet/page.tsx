import Link from "next/link"
import { Shirt } from "lucide-react"
import { account } from "../account"

export const metadata = { title: "Meu Closet" }

export default async function Page() {
  await account()
  return (
    <section className="rounded-3xl border bg-card p-7 sm:p-12">
      <Shirt size={32} className="mb-6 text-primary" />
      <p className="text-sm font-medium text-muted-foreground">Em desenvolvimento</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Meu Closet</h1>
      <p className="mt-3 text-muted-foreground">Suas peças serão organizadas por categoria.</p>
      <Link href="/dashboard" className="mt-8 inline-block font-medium text-primary hover:underline">Voltar ao início</Link>
    </section>
  )
}
