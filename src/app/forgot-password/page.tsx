import { AuthShell } from "@/components/auth/auth-shell"
import { AuthForm } from "@/components/auth/auth-form"

export const metadata = { title: "Recuperar senha", robots: { index: false, follow: false } }

export default function Page() {
  return <AuthShell><AuthForm mode="forgot" /></AuthShell>
}
