import { AuthShell } from "@/components/auth/auth-shell"
import { ConfirmForm } from "@/components/auth/confirm-form"

export const metadata = { title: "Confirmar acesso", robots: { index: false, follow: false } }

export default function Page() {
  return <AuthShell><ConfirmForm /></AuthShell>
}
