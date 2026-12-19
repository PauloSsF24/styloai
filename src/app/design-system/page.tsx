import { Logo } from "@/components/brand/logo"
import { ThemeSwitcher } from "@/components/theme/theme-switcher"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export const metadata = {
  title: "Identidade visual",
  robots: { index: false, follow: false },
}

export default function DesignSystemPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-6">
        <Logo />
        <ThemeSwitcher />
      </header>
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Identidade visual</h1>
        <p className="text-muted-foreground">Alterne o tema para comparar a logo, os contrastes e os controles.</p>
      </section>
      <div className="grid gap-5 md:grid-cols-2">
        <section className="space-y-5 rounded-2xl border bg-card p-6 text-card-foreground shadow-sm">
          <h2 className="text-xl font-semibold">Cores da interface</h2>
          {[
            ["Ação principal", "bg-primary"],
            ["Destaque", "bg-accent"],
            ["Fundo", "bg-background"],
            ["Texto", "bg-foreground"],
            ["Ação destrutiva", "bg-destructive"],
          ].map(([label, color]) => (
            <div key={label} className="flex items-center gap-3">
              <span className={`size-9 rounded-lg border ${color}`} />
              {label}
            </div>
          ))}
        </section>
        <section className="space-y-5 rounded-2xl border bg-card p-6 text-card-foreground shadow-sm">
          <h2 className="text-xl font-semibold">Teste de formulário</h2>
          <form className="space-y-4">
            <button type="submit" hidden disabled aria-hidden="true" />
            <label className="block space-y-2">
              <span className="text-sm font-medium">Nome da peça</span>
              <Input name="item" placeholder="Camisa de linho" />
            </label>
            <p className="text-sm text-muted-foreground">O texto digitado fica apenas nesta tela.</p>
            <div className="flex flex-wrap gap-3">
              <Button type="reset">Limpar campo</Button>
              <Button type="button" variant="outline" disabled>Salvar</Button>
            </div>
          </form>
        </section>
      </div>
    </main>
  )
}
