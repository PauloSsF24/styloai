import Link from "next/link"
import { CloudSun } from "lucide-react"
import { account } from "../account"

export const metadata = { title: "Clima" }

export default async function Page() {
  await account()
  return (
    <section className="rounded-3xl border bg-card p-7 sm:p-12">
      <CloudSun size={32} className="mb-6 text-primary" />
      <p className="text-sm font-medium text-muted-foreground">Em desenvolvimento</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Clima</h1>
      <p className="mt-3 text-muted-foreground">Aqui você poderá consultar a previsão do tempo para sua cidade.</p>
      <Link href="/dashboard" className="mt-8 inline-block font-medium text-primary hover:underline">Voltar ao início</Link>
    </section>
  )
}
