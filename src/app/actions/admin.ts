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

function refreshContent() {
  updateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
}

const str = (formData: FormData, key: string) => String(formData.get(key) ?? "").trim();

// ---------- Destinations ----------
export async function saveDestination(_: FormState, formData: FormData): Promise<FormState> {
  let supabase;
  try {
    supabase = await requireAdmin();
  } catch (e) {
    return { error: (e as Error).message };
  }
  const id = str(formData, "id");
  const name = str(formData, "name");
  if (!name) return { error: "Name is required." };
  const record = {
    name,
    slug: slugify(str(formData, "slug") || name),
    country: str(formData, "country") || "India",
    region: str(formData, "region") || null,
    description: str(formData, "description") || null,
    image_url: str(formData, "image_url") || null,
    featured: formData.get("featured") === "on",
  };
  const { error } = id
    ? await supabase.from("destinations").update(record).eq("id", id)
    : await supabase.from("destinations").insert(record);
  if (error) return { error: error.code === "23505" ? "Another destination already uses this slug." : error.message };
  refreshContent();
  redirect("/admin/destinations");
}

export async function deleteDestination(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("destinations").delete().eq("id", str(formData, "id"));
  refreshContent();
  redirect("/admin/destinations");
}

// ---------- Blog posts ----------
export async function savePost(_: FormState, formData: FormData): Promise<FormState> {
  let supabase;
  try {
    supabase = await requireAdmin();
  } catch (e) {
    return { error: (e as Error).message };
  }
  const id = str(formData, "id");
  const title = str(formData, "title");
  if (!title) return { error: "Title is required." };
  const date = str(formData, "published_at");
  const record = {
    title,
    slug: slugify(str(formData, "slug") || title),
    excerpt: str(formData, "excerpt") || null,
    content: str(formData, "content") || null,
    cover_url: str(formData, "cover_url") || null,
    author: str(formData, "author") || "Shree Yatraa Team",
    published_at: date ? new Date(`${date}T09:00:00+05:30`).toISOString() : new Date().toISOString(),
  };
  const { error } = id
    ? await supabase.from("posts").update(record).eq("id", id)
    : await supabase.from("posts").insert(record);
  if (error) return { error: error.code === "23505" ? "Another post already uses this slug." : error.message };
  refreshContent();
  redirect("/admin/posts");
}

export async function deletePost(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("posts").delete().eq("id", str(formData, "id"));
  refreshContent();
  redirect("/admin/posts");
}

// ---------- Reviews ----------
export async function setReviewApproved(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("testimonials").update({ approved: formData.get("approved") === "true" }).eq("id", str(formData, "id"));
  refreshContent();
}

export async function deleteReview(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("testimonials").delete().eq("id", str(formData, "id"));
  refreshContent();
}

export async function addReview(_: FormState, formData: FormData): Promise<FormState> {
  let supabase;
  try {
    supabase = await requireAdmin();
  } catch (e) {
    return { error: (e as Error).message };
  }
  const name = str(formData, "name");
  const quote = str(formData, "quote");
  const rating = Math.floor(Number(formData.get("rating")));
  if (!name || !quote) return { error: "Name and review text are required." };
  if (!(rating >= 1 && rating <= 5)) return { error: "Rating must be 1 to 5." };
  const { error } = await supabase.from("testimonials").insert({
    name,
    quote,
    rating,
    location: str(formData, "location") || null,
    tour_id: str(formData, "tour_id") || null,
    approved: true,
  });
  if (error) return { error: error.message };
  refreshContent();
  return { success: "Review added." };
}

// ---------- Bookings ----------
const BOOKING_STATUSES = ["pending", "confirmed", "completed", "cancelled"];

export async function updateBooking(formData: FormData) {
  const supabase = await requireAdmin();
  const status = str(formData, "status");
  const amountRaw = str(formData, "quoted_amount");
  const amount = amountRaw ? Number(amountRaw) : null;
  if (!BOOKING_STATUSES.includes(status)) return;
  if (amount !== null && (!Number.isFinite(amount) || amount < 0)) return;
  await supabase
    .from("bookings")
    .update({ status, quoted_amount: amount, admin_note: str(formData, "admin_note").slice(0, 4000) || null })
    .eq("id", str(formData, "id"));
  revalidatePath("/admin", "layout");
}

export async function deleteBooking(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("bookings").delete().eq("id", str(formData, "id"));
  revalidatePath("/admin", "layout");
}

// ---------- Move pictures from other websites into our own storage ----------
export async function importExternalImages(_: FormState): Promise<FormState> {
  let supabase;
  try {
    supabase = await requireAdmin();
  } catch (e) {
    return { error: (e as Error).message };
  }
  const ownPrefix = "/storage/v1/object/public/media/";
  const moved = new Map<string, string>();
  let failed = 0;

  // Only fetch ordinary public websites, never this server or a private network.
  function isPublicUrl(raw: string) {
    try {
      const u = new URL(raw);
      if (u.protocol !== "https:" && u.protocol !== "http:") return false;
      const h = u.hostname.toLowerCase();
      if (h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || h.includes(":")) return false;
      if (/^(0|10|127)\./.test(h) || /^169\.254\./.test(h) || /^192\.168\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h)) return false;
      return true;
    } catch {
      return false;
    }
  }

  async function move(url: string | null): Promise<string | null> {
    if (!url || url.includes(ownPrefix) || !isPublicUrl(url)) return url;
    if (moved.has(url)) return moved.get(url)!;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000), redirect: "error" });
      const type = res.headers.get("content-type") ?? "";
      if (!res.ok || !type.startsWith("image/")) throw new Error(`HTTP ${res.status}`);
      const body = new Uint8Array(await res.arrayBuffer());
      if (body.byteLength > 5 * 1024 * 1024) throw new Error("too large");
      const name = (new URL(url).pathname.split("/").pop() || "image").replace(/[^a-zA-Z0-9._-]/g, "-");
      const path = `imported/${Date.now()}-${name}`;
      const { error } = await supabase!.storage.from("media").upload(path, body, { contentType: type, cacheControl: "31536000" });
      if (error) throw error;
      const publicUrl = supabase!.storage.from("media").getPublicUrl(path).data.publicUrl;
      moved.set(url, publicUrl);
      return publicUrl;
    } catch {
      failed++;
      return url;
    }
  }

  const [{ data: tours }, { data: destinations }, { data: posts }] = await Promise.all([
    supabase.from("tours").select("id, image_url, gallery"),
    supabase.from("destinations").select("id, image_url"),
    supabase.from("posts").select("id, cover_url"),
  ]);
  for (const t of tours ?? []) {
    const image_url = await move(t.image_url);
    const gallery = await Promise.all((t.gallery ?? []).map((g: string) => move(g)));
    if (image_url !== t.image_url || gallery.some((g, i) => g !== t.gallery[i])) {
      await supabase.from("tours").update({ image_url, gallery }).eq("id", t.id);
    }
  }
  for (const d of destinations ?? []) {
    const image_url = await move(d.image_url);
    if (image_url !== d.image_url) await supabase.from("destinations").update({ image_url }).eq("id", d.id);
  }
  for (const p of posts ?? []) {
    const cover_url = await move(p.cover_url);
    if (cover_url !== p.cover_url) await supabase.from("posts").update({ cover_url }).eq("id", p.id);
  }
  refreshContent();
  if (moved.size === 0 && failed === 0) return { success: "All pictures are already in the site's own storage." };
  return failed
    ? { error: `Moved ${moved.size} pictures. ${failed} could not be downloaded; try again later.` }
    : { success: `Moved ${moved.size} pictures into the site's own storage.` };
}
