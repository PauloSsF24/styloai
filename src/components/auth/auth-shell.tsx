import type { ReactNode } from "react"
import { Logo } from "@/components/brand/logo"
import { ThemeSwitcher } from "@/components/theme/theme-switcher"

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="grid min-h-dvh bg-background lg:grid-cols-[46%_54%]">
      <div aria-hidden="true" className="m-4 mr-0 hidden rounded-[2rem] bg-muted bg-cover bg-center lg:block"
        style={{ backgroundImage: "url(/vesteview-editorial.webp)" }} />
      <div className="flex flex-col px-5 py-7 sm:px-12 lg:px-10 lg:py-10">
        <header className="flex flex-wrap items-center justify-between gap-5">
          <Logo className="w-40" />
          <div className="hidden sm:block"><ThemeSwitcher /></div>
        </header>
        <section className="mx-auto my-auto w-full max-w-[400px] py-12">
          {children}
        </section>
        <div className="self-center sm:hidden"><ThemeSwitcher /></div>
      </div>
    </main>
  )
}
