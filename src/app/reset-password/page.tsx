import type { Metadata } from "next";
import Link from "next/link";
import { getSession } from "@/lib/data";
import { AuthShell } from "@/components/AuthShell";
import { ResetPasswordForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Choose a new password" };

export default async function ResetPasswordPage() {
  const session = await getSession();
  return (
    <AuthShell title="Choose a new password" text="Pick a new password for your account.">
      {session ? (
        <ResetPasswordForm />
      ) : (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          This reset link has expired or was already used. <Link href="/forgot-password" className="underline">Request a new one</Link>.
        </p>
      )}
    </AuthShell>
  );
}
