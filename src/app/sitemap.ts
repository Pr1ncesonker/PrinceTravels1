import type { MetadataRoute } from "next";
import { getDestinations, getPosts, getTours } from "@/lib/data";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tours, destinations, posts] = await Promise.all([getTours(), getDestinations(), getPosts()]);
  const fixed = ["", "/tours", "/taxi", "/destinations", "/services", "/about", "/gallery", "/blog", "/faq", "/contact", "/terms", "/cancellation-policy", "/privacy"];
  return [
    ...fixed.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...tours.map((t) => ({ url: `${SITE.url}/tours/${t.slug}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...destinations.map((d) => ({ url: `${SITE.url}/destinations/${d.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.published_at, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
