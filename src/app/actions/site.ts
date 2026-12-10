"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { FormState } from "./auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitEnquiry(_: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  if (!supabase) return { error: "The database is not connected yet." };
  // Hidden field only bots fill in: pretend it worked and store nothing.
  if (String(formData.get("website") ?? "")) return { success: "Thanks! Our travel expert will contact you within 24 hours." };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim() || null;
  const message = String(formData.get("message") ?? "").trim() || null;
  const tourId = String(formData.get("tour_id") ?? "") || null;
  const travelDate = String(formData.get("travel_date") ?? "") || null;
  const travellersRaw = Number(formData.get("travellers") ?? 0);
  const travellers = Number.isFinite(travellersRaw) && travellersRaw > 0 ? Math.min(travellersRaw, 100) : null;

  if (!name || !EMAIL_RE.test(email)) return { error: "Please enter your name and a valid email." };
  if (message && message.length > 4000) return { error: "Message is too long." };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase.from("enquiries").insert({
    name,
    email,
    phone,
    message,
    tour_id: tourId,
    travel_date: travelDate,
    travellers,
    user_id: user?.id ?? null,
  });
  if (error) return { error: error.code === "P0001" ? error.message : "We couldn't send your enquiry. Please try again." };
  if (user) revalidatePath("/account");
  return { success: "Thanks! Our travel expert will contact you within 24 hours." };
}

export async function subscribe(_: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  if (!supabase) return { error: "The database is not connected yet." };
  if (String(formData.get("website") ?? "")) return { success: "You're subscribed. Watch your inbox for travel deals!" };
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return { error: "Enter a valid email." };
  const { error } = await supabase.from("newsletter_subscribers").insert({ email });
  if (error && error.code === "P0001") return { error: error.message };
  if (error && error.code !== "23505") return { error: "Something went wrong. Try again." };
  return { success: "You're subscribed. Watch your inbox for travel deals!" };
}

export async function toggleWishlist(tourId: string, path: string) {
  const supabase = await createClient();
  if (!supabase) return { error: "not-configured" };
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "login" };

  const { data: existing } = await supabase
    .from("wishlist")
    .select("tour_id")
    .eq("user_id", user.id)
    .eq("tour_id", tourId)
    .maybeSingle();

  if (existing) {
    await supabase.from("wishlist").delete().eq("user_id", user.id).eq("tour_id", tourId);
  } else {
    await supabase.from("wishlist").insert({ user_id: user.id, tour_id: tourId });
  }
  revalidatePath(path);
  revalidatePath("/account");
  return { saved: !existing };
}

export async function updateProfile(_: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  if (!supabase) return { error: "The database is not connected yet." };
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Please sign in again." };
  const full_name = String(formData.get("full_name") ?? "").trim().slice(0, 120);
  const phone = String(formData.get("phone") ?? "").trim().slice(0, 30) || null;
  const { error } = await supabase.from("profiles").update({ full_name, phone }).eq("id", user.id);
  if (error) return { error: error.message };
  revalidatePath("/account");
  return { success: "Profile saved." };
}
