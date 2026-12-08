"use server";

import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { CONTENT_TAG } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";
import { lines, slugify } from "@/lib/format";
import type { FormState } from "./auth";

async function requireAdmin() {
  const supabase = await createClient();
  if (!supabase) throw new Error("Database not configured");
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (profile?.role !== "admin") throw new Error("Admins only");
  return supabase;
}

function parseItinerary(raw: FormDataEntryValue | null) {
  // One day per line: "Title | details"
  return lines(raw).map((line, i) => {
    const [title, ...rest] = line.split("|");
    return { day: i + 1, title: title.trim(), details: rest.join("|").trim() };
  });
}

export async function saveTour(_: FormState, formData: FormData): Promise<FormState> {
  let supabase;
  try {
    supabase = await requireAdmin();
  } catch (e) {
    return { error: (e as Error).message };
  }

  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return { error: "Title is required." };
  const price = Number(formData.get("price"));
  const duration = Number(formData.get("duration_days"));
  if (!Number.isFinite(price) || price < 0) return { error: "Enter a valid price." };
  if (!Number.isInteger(duration) || duration < 1) return { error: "Duration must be at least 1 day." };
  const oldPriceRaw = String(formData.get("old_price") ?? "").trim();

  const record = {
    title,
    slug: slugify(String(formData.get("slug") ?? "") || title),
    destination_id: String(formData.get("destination_id") ?? "") || null,
    category: String(formData.get("category") ?? "adventure"),
    summary: String(formData.get("summary") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim() || null,
    duration_days: duration,
    price,
    old_price: oldPriceRaw ? Number(oldPriceRaw) : null,
    group_size: Number(formData.get("group_size")) || null,
    difficulty: String(formData.get("difficulty") ?? "Easy"),
    image_url: String(formData.get("image_url") ?? "").trim() || null,
    gallery: lines(formData.get("gallery")),
    highlights: lines(formData.get("highlights")),
    includes: lines(formData.get("includes")),
    excludes: lines(formData.get("excludes")),
    itinerary: parseItinerary(formData.get("itinerary")),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };

  const { error } = id
    ? await supabase.from("tours").update(record).eq("id", id)
    : await supabase.from("tours").insert(record);
  if (error) {
    return { error: error.code === "23505" ? "Another tour already uses this slug." : error.message };
  }
  updateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
  redirect("/admin/tours");
}

export async function deleteTour(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("tours").delete().eq("id", String(formData.get("id")));
  updateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
  redirect("/admin/tours");
}

export async function setEnquiryStatus(formData: FormData) {
  const supabase = await requireAdmin();
  const status = String(formData.get("status"));
  if (!["new", "contacted", "closed"].includes(status)) return;
  await supabase.from("enquiries").update({ status }).eq("id", String(formData.get("id")));
  revalidatePath("/admin", "layout");
}

export async function setUserRole(formData: FormData) {
  const supabase = await requireAdmin();
  const role = String(formData.get("role"));
  if (!["customer", "admin"].includes(role)) return;
  await supabase.rpc("set_user_role", { target: String(formData.get("id")), new_role: role });
  revalidatePath("/admin/customers");
}
