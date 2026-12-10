import { unstable_cache } from "next/cache";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from "@/lib/supabase/config";
import type { Destination, Post, Profile, Testimonial, Tour } from "@/lib/types";

const TOUR_SELECT = "*, destination:destinations(name, slug, country, region)";

// Public content (tours, destinations, posts, testimonials) is the same for every
// visitor, so it is read without cookies and cached for 5 minutes. This keeps
// Supabase traffic low; admin edits clear the cache with the "content" tag.
export const CONTENT_TAG = "content";
const CACHE = { revalidate: 300, tags: [CONTENT_TAG] };

function publicClient() {
  if (!isSupabaseConfigured) return null;
  return createSupabaseClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export type TourFilters = {
  q?: string;
  destination?: string;
  category?: string;
  maxPrice?: number;
  maxDays?: number;
  sort?: string;
};

async function getToursUncached(filters: TourFilters = {}, limit?: number): Promise<Tour[]> {
  const supabase = publicClient();
  if (!supabase) return [];

  let destinationId: string | undefined;
  if (filters.destination) {
    const { data, error } = await supabase.from("destinations").select("id").eq("slug", filters.destination).maybeSingle();
  if (error) throw new Error(error.message);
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
  if (error) throw new Error(`getTours: ${error.message}`);
  return (data ?? []) as Tour[];
}

async function getFeaturedToursUncached(limit = 6) {
  const supabase = publicClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("tours")
    .select(TOUR_SELECT)
    .eq("published", true)
    .eq("featured", true)
    .order("rating", { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message);
  return (data ?? []) as Tour[];
}

async function getTourBySlugUncached(slug: string) {
  const supabase = publicClient();
  if (!supabase) return null;
  const { data, error } = await supabase.from("tours").select(TOUR_SELECT).eq("slug", slug).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as Tour | null) ?? null;
}

async function getDestinationsUncached(featuredOnly = false): Promise<(Destination & { tour_count: number })[]> {
  const supabase = publicClient();
  if (!supabase) return [];
  let query = supabase.from("destinations").select("*, tours(count)").order("featured", { ascending: false }).order("name");
  if (featuredOnly) query = query.eq("featured", true);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []).map((d: Destination & { tours?: { count: number }[] }) => ({
    ...d,
    tour_count: d.tours?.[0]?.count ?? 0,
  }));
}

async function getDestinationBySlugUncached(slug: string) {
  const supabase = publicClient();
  if (!supabase) return null;
  const { data, error } = await supabase.from("destinations").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as Destination | null) ?? null;
}

async function getTestimonialsUncached() {
  const supabase = publicClient();
  if (!supabase) return [];
  const { data, error } = await supabase.from("testimonials").select("*").eq("approved", true).order("created_at", { ascending: false }).limit(8);
  if (error) throw new Error(error.message);
  return (data ?? []) as Testimonial[];
}

async function getTourReviewsUncached(tourId: string) {
  const supabase = publicClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("approved", true)
    .eq("tour_id", tourId)
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) throw new Error(error.message);
  return (data ?? []) as Testimonial[];
}

async function getPostsUncached(limit?: number) {
  const supabase = publicClient();
  if (!supabase) return [];
  let query = supabase.from("posts").select("*").lte("published_at", new Date().toISOString()).order("published_at", { ascending: false });
  if (limit) query = query.limit(limit);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []) as Post[];
}

async function getPostBySlugUncached(slug: string) {
  const supabase = publicClient();
  if (!supabase) return null;
  const { data, error } = await supabase.from("posts").select("*").eq("slug", slug).lte("published_at", new Date().toISOString()).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as Post | null) ?? null;
}


// Errors are not cached by unstable_cache, so a brief Supabase outage does not
// leave empty pages cached; visitors see an empty state until it recovers.
function safe<A extends unknown[], R, F>(fn: (...args: A) => Promise<R>, fallback: F) {
  return async (...args: A): Promise<R | F> => {
    try {
      return await fn(...args);
    } catch (err) {
      console.error("content fetch failed", err instanceof Error ? err.message : err);
      return fallback;
    }
  };
}

export const getTours = safe(unstable_cache(getToursUncached, ["getTours"], CACHE), []);
export const getFeaturedTours = safe(unstable_cache(getFeaturedToursUncached, ["getFeaturedTours"], CACHE), []);
export const getTourBySlug = safe(unstable_cache(getTourBySlugUncached, ["getTourBySlug"], CACHE), null);
export const getDestinations = safe(unstable_cache(getDestinationsUncached, ["getDestinations"], CACHE), []);
export const getDestinationBySlug = safe(unstable_cache(getDestinationBySlugUncached, ["getDestinationBySlug"], CACHE), null);
export const getTestimonials = safe(unstable_cache(getTestimonialsUncached, ["getTestimonials"], CACHE), []);
export const getTourReviews = safe(unstable_cache(getTourReviewsUncached, ["getTourReviews"], CACHE), []);
export const getPosts = safe(unstable_cache(getPostsUncached, ["getPosts"], CACHE), []);
export const getPostBySlug = safe(unstable_cache(getPostBySlugUncached, ["getPostBySlug"], CACHE), null);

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
