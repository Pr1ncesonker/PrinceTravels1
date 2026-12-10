"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { SITE } from "@/lib/site";
import { safePath } from "@/lib/format";

export type FormState = { error?: string; success?: string } | undefined;

function safeNext(value: FormDataEntryValue | null) {
  return safePath(String(value ?? ""), "/account");
}

// Email links always point at the real site address. The request's Host header
// is only trusted on a developer's own machine, so a forged header can't send
// sign-up or reset links to someone else's website.
async function siteOrigin() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || SITE.url;
  if (process.env.NODE_ENV === "production") return configured;
  const host = (await headers()).get("host") ?? "";
  return /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) ? `http://${host}` : configured;
}

export async function signIn(_: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  if (!supabase) return { error: "The database is not connected yet." };
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  redirect(safeNext(formData.get("next")));
}

export async function signUp(_: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  if (!supabase) return { error: "The database is not connected yet." };
  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!fullName || !email) return { error: "Name and email are required." };
  if (password.length < 8) return { error: "Use a password of at least 8 characters." };

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${await siteOrigin()}/auth/callback?next=/account`,
    },
  });
  if (error) return { error: error.message };
  if (!data.session) {
    return { success: "Account created. Check your inbox to confirm your email, then sign in." };
  }
  revalidatePath("/", "layout");
  redirect("/account");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase?.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}

export async function requestPasswordReset(_: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  if (!supabase) return { error: "The database is not connected yet." };
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return { error: "Enter your email." };
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await siteOrigin()}/auth/callback?next=/reset-password`,
  });
  if (error && error.status === 429) return { error: "Too many requests. Please try again in a while." };
  // Same answer whether or not the email has an account, so accounts can't be guessed.
  return { success: "If an account exists for that email, a reset link is on its way. Check your inbox and spam folder." };
}

export async function updatePassword(_: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  if (!supabase) return { error: "The database is not connected yet." };
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (password.length < 8) return { error: "Use a password of at least 8 characters." };
  if (password !== confirm) return { error: "The two passwords don't match." };
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Your reset link has expired. Please request a new one." };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  redirect("/account");
}
