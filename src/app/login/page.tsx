import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/data";
import { safePath } from "@/lib/format";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  if (await getSession()) redirect(safePath(next, "/account"));
  return (
    <AuthShell title="Welcome back" text="Sign in to see your bookings, enquiries and saved trips.">
      {error === "link" && (
        <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">That email link has expired or was already used. Please sign in or request a new link.</p>
      )}
      <LoginForm next={next} />
    </AuthShell>
  );
}
