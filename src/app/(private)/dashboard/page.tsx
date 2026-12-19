import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CloudSun, Shirt, Sparkles } from "lucide-react"
import { account } from "../account"

export const metadata = { title: "Início" }

export default async function Dashboard() {
  const name = await account()
  return (
    <div className="space-y-8">
      <section className="grid overflow-hidden rounded-3xl border bg-card md:grid-cols-[1.2fr_1fr]">
        <div className="self-center p-7 sm:p-10">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">Meu espaço</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight wrap-anywhere sm:text-4xl">Olá, {name.split(/\s+/)[0]}!</h1>
          <p className="mt-3 text-muted-foreground">Que tal começar pelo seu guarda-roupa?</p>
          <Link href="/closet" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">Abrir meu closet <ArrowUpRight size={17} /></Link>
        </div>
        <div className="relative min-h-48">
          <Image src="/vesteview-editorial.webp" alt="" fill loading="eager" sizes="(max-width: 767px) 100vw, 40vw" className="object-cover" />
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-lg font-semibold">Acesso rápido</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {([
            ["/closet/new", "Cadastrar peça", Shirt],
            ["/weather", "Clima", CloudSun],
            ["/outfits", "Sugestões de looks", Sparkles],
          ] as const).map(([href, label, Icon]) => (
            <Link key={href} href={href} className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-5 font-medium transition-colors hover:border-primary">
              <Icon className="text-primary" size={22} />{label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
