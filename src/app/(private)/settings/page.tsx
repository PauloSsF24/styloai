import Link from "next/link"
import { Settings } from "lucide-react"
import { account } from "../account"

export const metadata = { title: "Configurações" }

export default async function Page() {
  await account()
  return (
    <section className="rounded-3xl border bg-card p-7 sm:p-12">
      <Settings size={32} className="mb-6 text-primary" />
      <p className="text-sm font-medium text-muted-foreground">Em desenvolvimento</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Configurações</h1>
      <p className="mt-3 text-muted-foreground">Aqui você poderá ajustar sua cidade e suas preferências de estilo.</p>
      <Link href="/dashboard" className="mt-8 inline-block font-medium text-primary hover:underline">Voltar ao início</Link>
    </section>
  )
}
