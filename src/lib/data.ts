import { createClient } from "@/lib/supabase/server";
import type { Destination, Post, Profile, Testimonial, Tour } from "@/lib/types";

const TOUR_SELECT = "*, destination:destinations(name, slug, country)";

export type TourFilters = {
  q?: string;
  destination?: string;
  category?: string;
  maxPrice?: number;
  maxDays?: number;
  sort?: string;
};

export async function getTours(filters: TourFilters = {}, limit?: number): Promise<Tour[]> {
  const supabase = await createClient();
  if (!supabase) return [];

  let destinationId: string | undefined;
  if (filters.destination) {
    const { data } = await supabase.from("destinations").select("id").eq("slug", filters.destination).maybeSingle();
    if (!data) return [];
    destinationId = data.id;
  }

  let query = supabase.from("tours").select(TOUR_SELECT).eq("published", true);
  if (destinationId) query = query.eq("destination_id", destinationId);
  if (filters.category) query = query.eq("category", filters.category);
  if (filters.maxPrice) query = query.lte("price", filters.maxPrice);
  if (filters.maxDays) query = query.lte("duration_days", filters.maxDays);
  if (filters.q) {
    const term = filters.q.replace(/[%,()]/g, " ").trim();
    if (term) query = query.or(`title.ilike.%${term}%,summary.ilike.%${term}%`);
  }

  switch (filters.sort) {
    case "price-asc":
      query = query.order("price", { ascending: true });
      break;
    case "price-desc":
      query = query.order("price", { ascending: false });
      break;
    case "duration":
      query = query.order("duration_days", { ascending: true });
      break;
    case "rating":
      query = query.order("rating", { ascending: false });
      break;
    default:
      query = query.order("featured", { ascending: false }).order("rating", { ascending: false });
  }
  if (limit) query = query.limit(limit);

  const { data, error } = await query;
  if (error) {
    console.error("getTours", error.message);
    return [];
  }
  return (data ?? []) as Tour[];
}

export async function getFeaturedTours(limit = 6) {
  const supabase = await createClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from("tours")
    .select(TOUR_SELECT)
    .eq("published", true)
    .eq("featured", true)
    .order("rating", { ascending: false })
    .limit(limit);
  return (data ?? []) as Tour[];
}

export async function getTourBySlug(slug: string) {
  const supabase = await createClient();
  if (!supabase) return null;
  const { data } = await supabase.from("tours").select(TOUR_SELECT).eq("slug", slug).maybeSingle();
  return (data as Tour | null) ?? null;
}

export async function getDestinations(featuredOnly = false): Promise<(Destination & { tour_count: number })[]> {
  const supabase = await createClient();
  if (!supabase) return [];
  let query = supabase.from("destinations").select("*, tours(count)").order("featured", { ascending: false }).order("name");
  if (featuredOnly) query = query.eq("featured", true);
  const { data } = await query;
  return (data ?? []).map((d: Destination & { tours?: { count: number }[] }) => ({
    ...d,
    tour_count: d.tours?.[0]?.count ?? 0,
  }));
}

export async function getDestinationBySlug(slug: string) {
  const supabase = await createClient();
  if (!supabase) return null;
  const { data } = await supabase.from("destinations").select("*").eq("slug", slug).maybeSingle();
  return (data as Destination | null) ?? null;
}

export async function getTestimonials() {
  const supabase = await createClient();
  if (!supabase) return [];
  const { data } = await supabase.from("testimonials").select("*").order("created_at");
  return (data ?? []) as Testimonial[];
}

export async function getPosts(limit?: number) {
  const supabase = await createClient();
  if (!supabase) return [];
  let query = supabase.from("posts").select("*").order("published_at", { ascending: false });
  if (limit) query = query.limit(limit);
  const { data } = await query;
  return (data ?? []) as Post[];
}

export async function getPostBySlug(slug: string) {
  const supabase = await createClient();
  if (!supabase) return null;
  const { data } = await supabase.from("posts").select("*").eq("slug", slug).maybeSingle();
  return (data as Post | null) ?? null;
}

export async function getSession(): Promise<{ userId: string; email: string; profile: Profile | null } | null> {
  const supabase = await createClient();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
  return { userId: user.id, email: user.email ?? "", profile: (profile as Profile | null) ?? null };
}
