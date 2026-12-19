import { Logo } from "@/components/brand/logo"

export default function PreviewPage() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-6 bg-background px-6 text-center">
      <Logo />
      <h1 className="text-xl font-semibold">Entrar</h1>
      <p className="text-muted-foreground">Tela em desenvolvimento</p>
    </main>
  )
}
