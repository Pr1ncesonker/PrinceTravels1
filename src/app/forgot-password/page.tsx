import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { ForgotPasswordForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Reset your password" text="Enter the email you signed up with and we'll send you a reset link.">
      <ForgotPasswordForm />
    </AuthShell>
  );
}
