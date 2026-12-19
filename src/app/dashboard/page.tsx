import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";

export const metadata = {
  title: "Início",
  robots: {
    index: false,
  },
};

async function logout() {
  "use server";

  const supabase = await createClient();

  const { error } = await supabase.auth.signOut({
    scope: "local",
  });

  if (error) {
    throw new Error(
      "Não foi possível sair. Tente novamente."
    );
  }

  redirect("/login");
}

async function Account() {
  await connection();

  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    redirect("/login");
  }

  return (
    <section className="mx-auto w-full max-w-md space-y-5 rounded-2xl border bg-card p-7 text-card-foreground shadow-sm">
      <Logo />

      <h1 className="text-2xl font-semibold">
        Minha conta
      </h1>

      <p className="break-all text-muted-foreground">
        {data.user.email}
      </p>

      <ThemeSwitcher />

      <form action={logout}>
        <Button type="submit" variant="outline">
          Sair desta conta
        </Button>
      </form>
    </section>
  );
}

export default function Dashboard() {
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <Suspense fallback={<Logo />}>
        <Account />
      </Suspense>
    </main>
  );
}