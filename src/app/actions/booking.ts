"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { FormState } from "./auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\d\s-]{6,30}$/;

export type BookingState = (FormState & { reference?: string }) | undefined;

function text(formData: FormData, key: string, max: number) {
  const value = String(formData.get(key) ?? "").trim();
  return value ? value.slice(0, max) : null;
}

function count(formData: FormData, key: string, min: number) {
  const n = Math.floor(Number(formData.get(key) ?? min));
  return Number.isFinite(n) ? Math.min(Math.max(n, min), 100) : min;
}

function newReference() {
  const d = new Date();
  const yymm = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}`;
  return `SY${yymm}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

export async function createBooking(_: BookingState, formData: FormData): Promise<BookingState> {
  const supabase = await createClient();
  if (!supabase) return { error: "The database is not connected yet." };

  // Hidden field only bots fill in: pretend it worked and store nothing.
  if (String(formData.get("website") ?? "")) {
    return { success: "Booking request received! We'll call or WhatsApp you within a few hours.", reference: newReference() };
  }

  const kind = formData.get("kind") === "taxi" ? "taxi" : "tour";
  const name = text(formData, "name", 120);
  const email = text(formData, "email", 200);
  const phone = text(formData, "phone", 30);
  const travelDate = text(formData, "travel_date", 10);
  const returnDate = text(formData, "return_date", 10);

  if (!name) return { error: "Please enter your name." };
  if (!email || !EMAIL_RE.test(email)) return { error: "Please enter a valid email." };
  if (!phone || !PHONE_RE.test(phone)) return { error: "Please enter a valid phone number." };
  if (!travelDate || !/^\d{4}-\d{2}-\d{2}$/.test(travelDate)) return { error: "Please choose your travel date." };
  if (travelDate < today()) return { error: "The travel date can't be in the past." };
  if (returnDate && returnDate < travelDate) return { error: "The return date must be after the travel date." };
  if (kind === "taxi" && !text(formData, "pickup", 200)) return { error: "Please tell us where to pick you up." };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // A clash on the random reference is very unlikely; try again once if it happens.
  for (let attempt = 0; attempt < 2; attempt++) {
    const reference = newReference();
    const { error } = await supabase.from("bookings").insert({
      reference,
      kind,
      tour_id: kind === "tour" ? text(formData, "tour_id", 40) : null,
      user_id: user?.id ?? null,
      name,
      email,
      phone,
      travel_date: travelDate,
      return_date: returnDate,
      adults: count(formData, "adults", 1),
      children: count(formData, "children", 0),
      vehicle: text(formData, "vehicle", 60),
      pickup: text(formData, "pickup", 200),
      drop_point: text(formData, "drop_point", 200),
      hotel_category: text(formData, "hotel_category", 40),
      message: text(formData, "message", 4000),
    });
    if (!error) {
      if (user) revalidatePath("/account");
      return {
        success: "Booking request received! We'll call or WhatsApp you within a few hours to confirm the details and price.",
        reference,
      };
    }
    if (error.code === "P0001") return { error: error.message };
    if (error.code !== "23505") return { error: "We couldn't save your request. Please try again or WhatsApp us." };
  }
  return { error: "We couldn't save your request. Please try again." };
}

export async function cancelBooking(formData: FormData) {
  const supabase = await createClient();
  if (!supabase) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await supabase.rpc("cancel_my_booking", { booking: id });
  revalidatePath("/account");
}

export async function submitReview(_: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  if (!supabase) return { error: "The database is not connected yet." };
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Please sign in to write a review." };

  const quote = text(formData, "quote", 1500);
  const rating = Math.floor(Number(formData.get("rating")));
  if (!quote || quote.length < 10) return { error: "Please write at least a sentence about your trip." };
  if (!(rating >= 1 && rating <= 5)) return { error: "Please choose a rating from 1 to 5 stars." };

  const { data: profile } = await supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle();
  const { error } = await supabase.from("testimonials").insert({
    name: text(formData, "name", 80) || profile?.full_name || "Traveller",
    location: text(formData, "location", 80),
    quote,
    rating,
    tour_id: text(formData, "tour_id", 40),
    user_id: user.id,
    approved: false,
  });
  if (error) return { error: error.code === "P0001" ? error.message : "We couldn't save your review. Please try again." };
  revalidatePath("/account");
  return { success: "Thank you! Your review will appear once our team has checked it." };
}
